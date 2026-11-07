/**
 * IKOSA — Global Data Ingestion Engine
 * 
 * Configurable multi-format pipeline (REST, CSV, JSON, GeoJSON).
 * Handles parsing, schema validation, SI conversion, outlier checks,
 * cryptographic provenance sealing, and comprehensive failure logging.
 */

import { IngestionJob, StandardisedObservation, IkosaPillar, ObservationClassification } from '../types/intelligence';
import { standardiseValue, resolveAdministrativeStructure } from './standardisationEngine';
import { validateObservation } from './validationEngine';
import { buildProvenanceRecord } from './provenanceEngine';

export interface IngestionInputRecord {
  datasetId: string;
  sourceId: string;
  sourceName: string;
  pillar: IkosaPillar;
  dimension: string;
  countryCode: string;
  admin1?: string;
  admin2?: string;
  ecologicalType?: 'watershed' | 'river_basin' | 'marine_ecoregion' | 'biome' | 'agro_ecological_zone';
  ecologicalName?: string;
  latitude?: number;
  longitude?: number;
  timestamp: string;
  value: number | string;
  unit: string;
  classification?: ObservationClassification;
  license?: string;
  attribution?: string;
}

export interface IngestionPipelineResult {
  job: IngestionJob;
  standardisedObservations: StandardisedObservation[];
  failedRecords: {
    record: IngestionInputRecord;
    reason: string;
    stage: 'PARSING' | 'SCHEMA_VALIDATION' | 'GEOGRAPHIC_CHECK' | 'SI_CONVERSION';
  }[];
}

/**
 * Parses raw CSV text into structured records.
 * Supports flexible headers.
 */
export function parseCsvPayload(csvText: string): IngestionInputRecord[] {
  const lines = csvText.trim().split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase().replace(/["']/g, ''));
  const records: IngestionInputRecord[] = [];

  for (let i = 1; i < lines.length; i++) {
    const rawCols = lines[i].split(',').map((c) => c.trim().replace(/^["']|["']$/g, ''));
    if (rawCols.length < 2) continue;

    const row: Record<string, string> = {};
    headers.forEach((h, idx) => {
      row[h] = rawCols[idx] || '';
    });

    records.push({
      datasetId: row['dataset_id'] || row['datasetid'] || 'ds_custom_inbound',
      sourceId: row['source_id'] || row['sourceid'] || 'src_custom_inbound',
      sourceName: row['source_name'] || row['sourcename'] || 'Institutional Provider',
      pillar: (row['pillar'] as IkosaPillar) || 'water',
      dimension: row['dimension'] || row['metric_name'] || 'Inbound Metric',
      countryCode: row['country'] || row['country_code'] || row['iso3'] || 'GLB',
      admin1: row['admin1'] || row['province'] || row['state'] || undefined,
      admin2: row['admin2'] || row['district'] || row['county'] || undefined,
      ecologicalType: (row['ecological_type'] as any) || undefined,
      ecologicalName: row['ecological_name'] || undefined,
      latitude: row['latitude'] || row['lat'] ? parseFloat(row['latitude'] || row['lat']) : undefined,
      longitude: row['longitude'] || row['lon'] ? parseFloat(row['longitude'] || row['lon']) : undefined,
      timestamp: row['timestamp'] || row['date'] || new Date().toISOString(),
      value: row['value'] || row['val'] || row['measurement'] || '0',
      unit: row['unit'] || row['units'] || 'count',
      classification: (row['classification'] as ObservationClassification) || 'verified_observation',
      license: row['license'] || 'Open Data',
      attribution: row['attribution'] || 'Global Inbound Source'
    });
  }

  return records;
}

/**
 * Runs the full end-to-end ingestion pipeline over raw inbound records.
 */
export function executeIngestionPipeline(
  jobId: string,
  records: IngestionInputRecord[],
  existingObservations: StandardisedObservation[]
): IngestionPipelineResult {
  const startTime = new Date().toISOString();
  const logs: { timestamp: string; level: 'info' | 'warn' | 'error'; message: string }[] = [];
  const existingHashes = new Set(
    existingObservations.map(
      (o) => `${o.datasetId}_${o.timestamp}_${o.geographicHierarchy.countryCode || 'GLB'}_${o.standardisedValue}`
    )
  );

  logs.push({
    timestamp: startTime,
    level: 'info',
    message: `Initialized ingestion run ${jobId} with ${records.length} inbound records.`
  });

  const standardisedObservations: StandardisedObservation[] = [];
  const failedRecords: IngestionPipelineResult['failedRecords'] = [];
  let anomaliesCount = 0;

  for (let idx = 0; idx < records.length; idx++) {
    const r = records[idx];

    // 1. Schema & Required Field Check
    if (r.value === undefined || r.value === null || r.value === '') {
      failedRecords.push({
        record: r,
        reason: `Record #${idx + 1}: Missing numeric measurement value.`,
        stage: 'SCHEMA_VALIDATION'
      });
      logs.push({
        timestamp: new Date().toISOString(),
        level: 'warn',
        message: `Record #${idx + 1} rejected: Missing value.`
      });
      continue;
    }

    // 2. Geographic Structure Resolution
    const geoAdmin = resolveAdministrativeStructure(r.countryCode || 'GLB');
    const geoHierarchy = {
      scopeType: (r.countryCode && r.countryCode !== 'GLB' ? 'country' : 'global') as any,
      continent: geoAdmin.continent as any,
      countryCode: geoAdmin.iso3,
      countryName: geoAdmin.name,
      adminLevel1Name: geoAdmin.adminLevel1Type,
      adminLevel1Value: r.admin1,
      adminLevel2Name: geoAdmin.adminLevel2Type,
      adminLevel2Value: r.admin2,
      ecologicalType: r.ecologicalType,
      ecologicalName: r.ecologicalName || geoAdmin.majorEcologicalBasin,
      coordinates:
        r.latitude !== undefined && r.longitude !== undefined
          ? { latitude: r.latitude, longitude: r.longitude }
          : undefined
    };

    // 3. SI Unit Standardisation
    const conversion = standardiseValue(r.value, r.unit);

    // 4. Validation Engine Check
    const obsPartial: Partial<StandardisedObservation> = {
      datasetId: r.datasetId,
      timestamp: r.timestamp,
      standardisedValue: conversion.standardisedValue,
      geographicHierarchy: geoHierarchy,
      classification: r.classification || 'verified_observation'
    };

    const valResult = validateObservation(obsPartial, existingHashes);

    if (!valResult.isValid) {
      failedRecords.push({
        record: r,
        reason: `Record #${idx + 1} failed validation: ${valResult.issues.map((i) => i.message).join('; ')}`,
        stage: 'SCHEMA_VALIDATION'
      });
      logs.push({
        timestamp: new Date().toISOString(),
        level: 'error',
        message: `Validation failure on record #${idx + 1}: ${valResult.issues[0]?.message}`
      });
      continue;
    }

    if (valResult.isOutlier) {
      anomaliesCount++;
      logs.push({
        timestamp: new Date().toISOString(),
        level: 'warn',
        message: `Statistical anomaly on record #${idx + 1} (${r.value} ${r.unit}): Flagged for verification.`
      });
    }

    // 5. Cryptographic Provenance Sealing
    const obsId = `obs_${Date.now()}_${idx}`;
    const provenance = buildProvenanceRecord({
      observationId: obsId,
      sourceId: r.sourceId,
      sourceName: r.sourceName,
      datasetId: r.datasetId,
      observationTimestamp: r.timestamp,
      originalValue: r.value,
      originalUnit: r.unit,
      standardisedValue: conversion.standardisedValue,
      standardisedUnit: conversion.standardisedUnit,
      formula: conversion.formula,
      appliedFactor: conversion.appliedFactor,
      offset: conversion.offset,
      classification: r.classification || 'verified_observation',
      license: r.license || 'Open Data License',
      attribution: r.attribution || r.sourceName,
      qualityConfidence: valResult.qualityScore / 100,
      validationFlags: valResult.issues.length ? valResult.issues.map((i) => i.type.toUpperCase()) : ['NOMINAL_VERIFIED'],
      geoIdentifier: geoHierarchy.countryCode
    });

    const standardObs: StandardisedObservation = {
      id: obsId,
      datasetId: r.datasetId,
      sourceId: r.sourceId,
      pillar: r.pillar,
      dimension: r.dimension,
      geographicHierarchy: geoHierarchy,
      timestamp: r.timestamp,
      originalValue: r.value,
      originalUnit: r.unit,
      standardisedValue: conversion.standardisedValue,
      standardisedUnit: conversion.standardisedUnit,
      classification: r.classification || 'verified_observation',
      provenance,
      qualityStatus: valResult.isOutlier ? 'outlier' : 'passed'
    };

    standardisedObservations.push(standardObs);
    existingHashes.add(`${r.datasetId}_${r.timestamp}_${geoHierarchy.countryCode}_${conversion.standardisedValue}`);
  }

  const endTime = new Date().toISOString();
  logs.push({
    timestamp: endTime,
    level: 'info',
    message: `Ingestion job completed. Processed: ${records.length}, Standardised: ${standardisedObservations.length}, Failed: ${failedRecords.length}, Anomalies: ${anomaliesCount}.`
  });

  const job: IngestionJob = {
    id: jobId,
    sourceId: records[0]?.sourceId || 'src_inbound',
    sourceName: records[0]?.sourceName || 'Global Source Registry',
    datasetId: records[0]?.datasetId || 'ds_inbound',
    pillar: records[0]?.pillar || 'water',
    startTime,
    endTime,
    status: failedRecords.length === records.length && records.length > 0 ? 'failed' : 'completed',
    recordsProcessed: records.length,
    recordsStandardised: standardisedObservations.length,
    recordsFailed: failedRecords.length,
    anomaliesDetected: anomaliesCount,
    executionLogs: logs,
    retryCount: 0
  };

  return {
    job,
    standardisedObservations,
    failedRecords
  };
}
