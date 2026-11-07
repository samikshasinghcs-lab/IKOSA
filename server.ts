/**
 * IKOSA — Full-Stack Server Entry Point
 * 
 * Runs Express backend with comprehensive Segment 01 REST API endpoints
 * and mounts Vite dev middleware for React frontend on port 3000.
 */

import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { createHash, randomUUID } from 'crypto';
import { fileURLToPath } from 'url';
import { INITIAL_DATA_SOURCES, INITIAL_DATASETS, INITIAL_INGESTION_JOBS } from './src/data/registryData';
import { executeIngestionPipeline, parseCsvPayload } from './src/services/ingestionEngine';
import { computeQualitySummary } from './src/services/validationEngine';
import { GLOBAL_COUNTRY_REGISTRY } from './src/services/standardisationEngine';
import { IkosaPillar, DataSource, Dataset, IngestionJob } from './src/types/intelligence';
import {
  BENCHMARK_GEOGRAPHIC_ENTITIES,
  BENCHMARK_SITE_LOCATIONS,
  BENCHMARK_BIOPHYSICAL_REGIONS,
  BENCHMARK_VALIDATION_WORKFLOW,
  BENCHMARK_REPRODUCIBILITY_RECORDS,
  BENCHMARK_UNCERTAINTY_MODELS,
  BENCHMARK_PRIVACY_IMPACT_ASSESSMENTS,
  BENCHMARK_DATA_RIGHTS_REQUESTS,
  BENCHMARK_GOVERNANCE_LOGS,
  BENCHMARK_WATER_AVAILABILITY,
  BENCHMARK_DRINKING_WATER_ACCESS,
  BENCHMARK_WATER_QUALITY,
  BENCHMARK_GROUNDWATER_AQUIFERS,
  BENCHMARK_WATER_INFRASTRUCTURE,
  BENCHMARK_WATER_RISKS,
  BENCHMARK_WATER_CROSS_PILLAR_LINKAGES
} from './src/data/batch1Data';
import {
  BENCHMARK_FOOD_SECURITY,
  BENCHMARK_AGRICULTURAL_PRODUCTION,
  BENCHMARK_COLD_CHAIN,
  BENCHMARK_LIVESTOCK_WELFARE,
  BENCHMARK_FISHERIES,
  BENCHMARK_ALTERNATIVE_PROTEINS,
  BENCHMARK_ENERGY_ACCESS,
  BENCHMARK_GENERATION_FACILITIES,
  BENCHMARK_GRID_STORAGE,
  BENCHMARK_GRID_INFRASTRUCTURE,
  BENCHMARK_EMERGING_ENERGY,
  BENCHMARK_HEALTHCARE_ACCESS,
  BENCHMARK_PUBLIC_HEALTH_INDICATORS,
  BENCHMARK_DISEASE_SURVEILLANCE,
  BENCHMARK_ENVIRONMENTAL_HEALTH,
  BENCHMARK_VETERINARY_ZOONOTIC,
  BENCHMARK_CLIMATE_OBSERVATIONS,
  BENCHMARK_EXTREME_WEATHER,
  BENCHMARK_SECTORAL_EMISSIONS,
  BENCHMARK_ADAPTATION_PROJECTS,
  BENCHMARK_SETTLEMENT_HOUSING,
  BENCHMARK_URBAN_INFRASTRUCTURE,
  BENCHMARK_NATURAL_HABITATS,
  BENCHMARK_WILDLIFE_CORRIDORS,
  BENCHMARK_ECOLOGICAL_RESTORATION,
  BENCHMARK_BATCH2_SYNERGIES
} from './src/data/batch2Data';
import {
  BENCHMARK_MATERIAL_FLOWS,
  BENCHMARK_WASTE_STREAMS,
  BENCHMARK_PLASTIC_POLLUTION,
  BENCHMARK_ELECTRONIC_WASTE,
  BENCHMARK_INDUSTRIAL_SYMBIOSIS,
  BENCHMARK_ORGANIC_RECOVERY,
  BENCHMARK_CIRCULAR_INNOVATIONS,
  BENCHMARK_POLLUTION_ECOSYSTEM,
  BENCHMARK_LABOUR_MARKETS,
  BENCHMARK_SKILLS_INTELLIGENCE,
  BENCHMARK_SKILLS_MATCHING_SCENARIOS,
  BENCHMARK_WORKFORCE_FORECASTS,
  BENCHMARK_GREEN_JOBS,
  BENCHMARK_FAIR_EMPLOYMENT,
  BENCHMARK_EDUCATIONAL_ACCESS,
  BENCHMARK_EDUCATION_INFRASTRUCTURE,
  BENCHMARK_LEARNING_ASSESSMENTS,
  BENCHMARK_ACCESSIBLE_LEARNING_PATHS,
  BENCHMARK_VERIFIED_CREDENTIALS,
  BENCHMARK_EDUCATION_TO_EMPLOYMENT,
  BENCHMARK_GRAPH_NODES,
  BENCHMARK_GRAPH_EDGES,
  BENCHMARK_PREDICTIVE_MODELS,
  BENCHMARK_HISTORICAL_TIME_SERIES,
  BENCHMARK_BATCH3_CROSS_PILLAR_SYNERGIES
} from './src/data/batch3Data';
import {
  BENCHMARK_SCENARIOS,
  BENCHMARK_INTERVENTIONS,
  BENCHMARK_MULTI_OBJECTIVE_PARETO,
  BENCHMARK_ANIMAL_POPULATIONS,
  BENCHMARK_ANIMAL_WELFARE_ASSESSMENTS,
  BENCHMARK_REGENERATION_PROJECTS,
  BENCHMARK_COMMUNITY_REPORTS,
  BENCHMARK_FINANCIAL_CHAINS,
  BENCHMARK_FIVE_DIMENSIONAL_IMPACTS,
  BENCHMARK_FAILED_INTERVENTIONS,
  BENCHMARK_BATCH4_SYNERGIES
} from './src/data/batch4Data';
import { globalKnowledgeGraph } from './src/services/knowledgeGraphEngine';
import { globalPredictiveEngine } from './src/services/predictiveEngine';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// In-memory data store for live session persistence
let sources: DataSource[] = [...INITIAL_DATA_SOURCES];
let datasets: Dataset[] = [...INITIAL_DATASETS];
let jobs: IngestionJob[] = [...INITIAL_INGESTION_JOBS];
let liveInterventions = [...BENCHMARK_INTERVENTIONS];
// Community reports start empty: benchmark fixtures are never presented as real submissions.
let liveCommunityReports: any[] = [];
let liveWelfareAudits = [...BENCHMARK_ANIMAL_WELFARE_ASSESSMENTS];
let liveScenarios = [...BENCHMARK_SCENARIOS];

// Serve public directory
const publicDir = path.join(__dirname, 'public');
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));
}

// ==================== PYTHON INTELLIGENCE SIDECAR ====================
// The Python service owns evidence-bounded LLM execution. This proxy forwards the
// caller's bearer token and never invents a local fallback if the sidecar is down.
const pythonApiBase = process.env.IKOSA_PYTHON_API_URL || 'http://127.0.0.1:8000';

app.get('/api/v1/ai/capabilities', async (_req: Request, res: Response) => {
  try {
    const upstream = await fetch(`${pythonApiBase}/v1/capabilities`, { signal: AbortSignal.timeout(5000) });
    const body = await upstream.json();
    res.status(upstream.status).json(body);
  } catch {
    res.status(503).json({ success: false, error: 'Python intelligence service unavailable; no fallback response was generated.' });
  }
});

app.post('/api/v1/ai/grounded-answer', async (req: Request, res: Response) => {
  try {
    const authorization = req.header('authorization');
    const upstream = await fetch(`${pythonApiBase}/v1/ai/grounded-answer`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...(authorization ? { authorization } : {}) },
      body: JSON.stringify(req.body),
      signal: AbortSignal.timeout(50000)
    });
    const body = await upstream.json();
    res.status(upstream.status).json(body);
  } catch {
    res.status(503).json({ success: false, error: 'Python intelligence service unavailable; no LLM answer was generated.' });
  }
});

// ==================== REST API ENDPOINTS (/api/v1) ====================

// 1. Source Registry
app.get('/api/v1/sources', (req: Request, res: Response) => {
  const { pillar, category, status } = req.query;
  let results = [...sources];

  if (pillar) {
    results = results.filter((s) => s.supportedPillars.includes(pillar as IkosaPillar));
  }
  if (category) {
    results = results.filter((s) => s.category === category);
  }
  if (status) {
    results = results.filter((s) => s.integrationStatus === status);
  }

  res.json({
    success: true,
    count: results.length,
    data: results
  });
});

app.post('/api/v1/sources', (req: Request, res: Response) => {
  const newSource = req.body;
  if (!newSource.name || !newSource.organization || !newSource.acronym) {
    return res.status(400).json({ success: false, error: 'Missing required source attributes.' });
  }

  newSource.id = newSource.id || `src_custom_${Date.now()}`;
  newSource.integrationStatus = newSource.integrationStatus || 'configured';
  newSource.validationStatus = newSource.validationStatus || 'pending';
  sources.unshift(newSource);

  res.status(201).json({ success: true, data: newSource });
});

app.get('/api/v1/sources/:id', (req: Request, res: Response) => {
  const source = sources.find((s) => s.id === req.params.id);
  if (!source) {
    return res.status(404).json({ success: false, error: 'Source not found.' });
  }
  res.json({ success: true, data: source });
});

app.post('/api/v1/sources/:id/test-connection', (req: Request, res: Response) => {
  const source = sources.find((item) => item.id === req.params.id);
  if (!source) {
    return res.status(404).json({ success: false, error: 'Source not found.' });
  }

  // A metadata record is not a connector. Never fabricate a successful ping,
  // latency measurement, authentication result, or last-success timestamp.
  return res.status(501).json({
    success: false,
    status: 'not_implemented',
    sourceId: source.id,
    message: 'No source-specific authorised connector is registered for this source. No connection test was performed.'
  });
});

// 2. Dataset Catalogue
app.get('/api/v1/datasets', (req: Request, res: Response) => {
  const { pillar } = req.query;
  let results = [...datasets];

  if (pillar) {
    results = results.filter((d) => d.pillar === pillar);
  }

  res.json({
    success: true,
    count: results.length,
    data: results
  });
});

app.get('/api/v1/datasets/:id', (req: Request, res: Response) => {
  const dataset = datasets.find((d) => d.id === req.params.id);
  if (!dataset) {
    return res.status(404).json({ success: false, error: 'Dataset not found.' });
  }
  res.json({ success: true, data: dataset });
});

app.get('/api/v1/datasets/:id/metadata', (req: Request, res: Response) => {
  const dataset = datasets.find((d) => d.id === req.params.id);
  if (!dataset) {
    return res.status(404).json({ success: false, error: 'Dataset not found.' });
  }

  res.json({
    success: true,
    metadata: {
      id: dataset.id,
      title: dataset.title,
      pillar: dataset.pillar,
      siUnit: dataset.siUnit,
      standardUnitDescription: dataset.standardUnitDescription,
      license: dataset.license,
      version: dataset.version,
      geographicScope: dataset.geographicScope,
      temporalCoverage: dataset.temporalCoverage,
      totalObservations: dataset.totalObservations,
      validationRate: dataset.validationRate
    }
  });
});

app.get('/api/v1/datasets/:id/versions', (req: Request, res: Response) => {
  const dataset = datasets.find((d) => d.id === req.params.id);
  if (!dataset) {
    return res.status(404).json({ success: false, error: 'Dataset not found.' });
  }

  res.json({
    success: true,
    datasetId: dataset.id,
    currentVersion: dataset.version,
    history: [
      { version: dataset.version, releasedAt: '2026-11-01', changeSummary: 'Segment 01 SI standardisation release' },
      { version: 'v1.0.0', releasedAt: '2026-08-15', changeSummary: 'Initial baseline ingestion schema' }
    ]
  });
});

// 3. Ingestion Jobs
app.get('/api/v1/ingestion/jobs', (req: Request, res: Response) => {
  res.json({
    success: true,
    count: jobs.length,
    data: jobs
  });
});

app.post('/api/v1/ingestion/jobs', (req: Request, res: Response) => {
  const { format, payload } = req.body;
  if (!payload) {
    return res.status(400).json({ success: false, error: 'Missing payload for ingestion job.' });
  }

  let records: any[] = [];
  if (format === 'csv' || typeof payload === 'string') {
    records = parseCsvPayload(payload);
  } else if (Array.isArray(payload)) {
    records = payload;
  }

  if (records.length === 0) {
    return res.status(400).json({ success: false, error: 'Could not parse records from payload.' });
  }

  const jobId = `job_ing_${Date.now().toString().slice(-4)}`;
  const allExistingObs = datasets.flatMap((d) => d.sampleObservations);

  const result = executeIngestionPipeline(jobId, records, allExistingObs);
  jobs.unshift(result.job);

  if (result.standardisedObservations.length > 0) {
    datasets = datasets.map((ds) => {
      const matchingObs = result.standardisedObservations.filter(
        (o) => o.datasetId === ds.id || o.pillar === ds.pillar
      );
      if (matchingObs.length > 0) {
        return {
          ...ds,
          totalObservations: ds.totalObservations + matchingObs.length,
          sampleObservations: [...matchingObs, ...ds.sampleObservations],
          freshnessDays: 0
        };
      }
      return ds;
    });
  }

  res.status(201).json({
    success: true,
    job: result.job,
    standardisedObservations: result.standardisedObservations,
    failedRecords: result.failedRecords
  });
});

app.get('/api/v1/ingestion/status', (req: Request, res: Response) => {
  const completedJobs = jobs.filter((j) => j.status === 'completed').length;
  const totalProcessed = jobs.reduce((acc, j) => acc + j.recordsProcessed, 0);

  res.json({
    success: true,
    engine: 'IKOSA Global Ingestion Pipeline v1.4',
    status: 'operational',
    totalJobs: jobs.length,
    completedJobs,
    totalRecordsProcessed: totalProcessed,
    supportedFormats: ['REST_API', 'CSV', 'JSON', 'GeoJSON', 'NetCDF']
  });
});

// 4. Data Quality & Audits
app.get('/api/v1/quality/reports', (req: Request, res: Response) => {
  const allObs = datasets.flatMap((d) => d.sampleObservations);
  const pillars: IkosaPillar[] = [
    'water',
    'food',
    'energy',
    'health',
    'climate',
    'habitat',
    'circular',
    'employment',
    'education'
  ];

  const reports = pillars.map((p) => computeQualitySummary(p, allObs));
  res.json({
    success: true,
    reports
  });
});

// 5. Geographic Coverage
app.get('/api/v1/geography/coverage', (req: Request, res: Response) => {
  res.json({
    success: true,
    administrativeCountries: Object.values(GLOBAL_COUNTRY_REGISTRY),
    biophysicalBasins: [
      { id: 'basin_amazon', name: 'Amazon River Basin & Rainforest Biome', area: '6,300,000 km²' },
      { id: 'basin_rhine', name: 'Rhine River Basin & Alpine Headwaters', area: '185,000 km²' },
      { id: 'basin_lake_victoria', name: 'Lake Victoria Basin & Upper Nile Headwaters', area: '184,000 km²' },
      { id: 'basin_coral_triangle', name: 'Coral Triangle Marine Ecoregion', area: '6,000,000 km²' },
      { id: 'basin_murray_darling', name: 'Murray-Darling Hydrographic Basin', area: '1,061,000 km²' },
      { id: 'basin_mackenzie', name: 'Mackenzie River Basin & Boreal Shield', area: '1,805,000 km²' }
    ]
  });
});

// 6. Cryptographic Provenance
app.get('/api/v1/provenance/:id', (req: Request, res: Response) => {
  const allObs = datasets.flatMap((d) => d.sampleObservations);
  const obs = allObs.find((o) => o.id === req.params.id || o.provenance.lineageHash === req.params.id);

  if (!obs) {
    return res.status(404).json({ success: false, error: 'Observation or lineage hash not found.' });
  }

  res.json({
    success: true,
    data: obs.provenance
  });
});

// 7. Authorised Data Retrieval
app.post('/api/v1/data/retrieve', (req: Request, res: Response) => {
  const { pillar, countryCode, role, purpose } = req.body;
  let obs = datasets.flatMap((d) => d.sampleObservations);

  if (pillar) {
    obs = obs.filter((o) => o.pillar === pillar);
  }
  if (countryCode) {
    obs = obs.filter((o) => o.geographicHierarchy.countryCode === countryCode);
  }

  res.json({
    success: true,
    queryAudit: {
      role: role || 'public_observer',
      purpose: purpose || 'General research and planetary observation',
      timestamp: new Date().toISOString()
    },
    count: obs.length,
    observations: obs
  });
});

// ==================== SEGMENT 02: GEOGRAPHY ENDPOINTS ====================
app.get('/api/v1/geography/entities', (req: Request, res: Response) => {
  const { country, level } = req.query;
  let results = [...BENCHMARK_GEOGRAPHIC_ENTITIES];
  if (country) {
    results = results.filter((e) => e.countryCode === country);
  }
  if (level !== undefined) {
    results = results.filter((e) => e.adminLevel === Number(level));
  }
  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/v1/geography/basins', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_BIOPHYSICAL_REGIONS.length, data: BENCHMARK_BIOPHYSICAL_REGIONS });
});

app.get('/api/v1/geography/sites', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_SITE_LOCATIONS.length, data: BENCHMARK_SITE_LOCATIONS });
});

app.post('/api/v1/geography/spatial-query', (req: Request, res: Response) => {
  const { latitude, longitude } = req.body;
  if (latitude === undefined || longitude === undefined) {
    return res.status(400).json({ success: false, error: 'latitude and longitude are required' });
  }

  const lat = Number(latitude);
  const lng = Number(longitude);

  const matchedEntities = BENCHMARK_GEOGRAPHIC_ENTITIES.filter((e) => {
    return (
      lat >= e.boundingBox.minLat &&
      lat <= e.boundingBox.maxLat &&
      lng >= e.boundingBox.minLng &&
      lng <= e.boundingBox.maxLng
    );
  });

  const matchedBasins = BENCHMARK_BIOPHYSICAL_REGIONS.filter((b) => {
    const dLat = b.centerCoordinates.latitude - lat;
    const dLng = b.centerCoordinates.longitude - lng;
    const dist = Math.sqrt(dLat * dLat + dLng * dLng) * 111;
    return dist < 1200;
  });

  res.json({
    success: true,
    queryCoordinates: { latitude: lat, longitude: lng },
    matchedEntities,
    matchedBasins
  });
});

// ==================== SEGMENT 03: QUALITY & INTEGRITY ENDPOINTS ====================
app.get('/api/v1/quality/workflow', (req: Request, res: Response) => {
  res.json({ success: true, stagesCount: BENCHMARK_VALIDATION_WORKFLOW.length, stages: BENCHMARK_VALIDATION_WORKFLOW });
});

app.get('/api/v1/quality/reproducibility', (req: Request, res: Response) => {
  res.json({ success: true, recordsCount: BENCHMARK_REPRODUCIBILITY_RECORDS.length, records: BENCHMARK_REPRODUCIBILITY_RECORDS });
});

app.get('/api/v1/quality/uncertainty', (req: Request, res: Response) => {
  res.json({ success: true, models: BENCHMARK_UNCERTAINTY_MODELS });
});

// ==================== SEGMENT 04: GOVERNANCE & PRIVACY ENDPOINTS ====================
app.get('/api/v1/governance/pias', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_PRIVACY_IMPACT_ASSESSMENTS.length, data: BENCHMARK_PRIVACY_IMPACT_ASSESSMENTS });
});

app.get('/api/v1/governance/data-rights', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_DATA_RIGHTS_REQUESTS.length, data: BENCHMARK_DATA_RIGHTS_REQUESTS });
});

app.get('/api/v1/governance/audit-logs', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_GOVERNANCE_LOGS.length, logs: BENCHMARK_GOVERNANCE_LOGS });
});

app.post('/api/v1/governance/simulate-access', (req: Request, res: Response) => {
  const { role, resourceTier } = req.body;
  const allowed = !(
    (role === 'public_observer' || role === 'community_participant') &&
    (resourceTier === 'Tier 4: Sensitive Personal Information' || resourceTier === 'Tier 5: Highly Restricted Operational Infrastructure')
  );

  res.json({
    success: true,
    simulationResult: {
      role,
      resourceTier,
      accessGranted: allowed,
      enforcedPolicy: 'IKOSA Anti-Surveillance & Least-Privilege RBAC Standard',
      timestamp: new Date().toISOString()
    }
  });
});

// ==================== SEGMENT 05: WATER INTELLIGENCE ENDPOINTS ====================
app.get('/api/v1/water/availability', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_WATER_AVAILABILITY.length, data: BENCHMARK_WATER_AVAILABILITY });
});

app.get('/api/v1/water/access', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_DRINKING_WATER_ACCESS.length, data: BENCHMARK_DRINKING_WATER_ACCESS });
});

app.get('/api/v1/water/quality', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_WATER_QUALITY.length, data: BENCHMARK_WATER_QUALITY });
});

app.get('/api/v1/water/aquifers', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_GROUNDWATER_AQUIFERS.length, data: BENCHMARK_GROUNDWATER_AQUIFERS });
});

app.get('/api/v1/water/infrastructure', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_WATER_INFRASTRUCTURE.length, data: BENCHMARK_WATER_INFRASTRUCTURE });
});

app.get('/api/v1/water/risks', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_WATER_RISKS.length, data: BENCHMARK_WATER_RISKS });
});

app.get('/api/v1/water/cross-pillar-linkages', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_WATER_CROSS_PILLAR_LINKAGES.length, data: BENCHMARK_WATER_CROSS_PILLAR_LINKAGES });
});

// ==================== SEGMENT 06: FOOD INTELLIGENCE ENDPOINTS ====================
app.get('/api/v1/food/security', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_FOOD_SECURITY.length, data: BENCHMARK_FOOD_SECURITY });
});

app.get('/api/v1/food/crops', (req: Request, res: Response) => {
  const { country } = req.query;
  let results = [...BENCHMARK_AGRICULTURAL_PRODUCTION];
  if (country) results = results.filter((c) => c.countryCode === country);
  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/v1/food/cold-chain', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_COLD_CHAIN.length, data: BENCHMARK_COLD_CHAIN });
});

app.get('/api/v1/food/livestock', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_LIVESTOCK_WELFARE.length, data: BENCHMARK_LIVESTOCK_WELFARE });
});

app.get('/api/v1/food/fisheries', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_FISHERIES.length, data: BENCHMARK_FISHERIES });
});

app.get('/api/v1/food/alternative-proteins', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_ALTERNATIVE_PROTEINS.length, data: BENCHMARK_ALTERNATIVE_PROTEINS });
});

// ==================== SEGMENT 07: ENERGY INTELLIGENCE ENDPOINTS ====================
app.get('/api/v1/energy/access', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_ENERGY_ACCESS.length, data: BENCHMARK_ENERGY_ACCESS });
});

app.get('/api/v1/energy/generation', (req: Request, res: Response) => {
  const { source } = req.query;
  let results = [...BENCHMARK_GENERATION_FACILITIES];
  if (source) results = results.filter((g) => g.energySource === source);
  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/v1/energy/storage', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_GRID_STORAGE.length, data: BENCHMARK_GRID_STORAGE });
});

app.get('/api/v1/energy/grid', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_GRID_INFRASTRUCTURE.length, data: BENCHMARK_GRID_INFRASTRUCTURE });
});

app.get('/api/v1/energy/emerging', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_EMERGING_ENERGY.length, data: BENCHMARK_EMERGING_ENERGY });
});

// ==================== SEGMENT 08: HEALTH INTELLIGENCE ENDPOINTS ====================
app.get('/api/v1/health/access', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_HEALTHCARE_ACCESS.length, data: BENCHMARK_HEALTHCARE_ACCESS });
});

app.get('/api/v1/health/indicators', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_PUBLIC_HEALTH_INDICATORS.length, data: BENCHMARK_PUBLIC_HEALTH_INDICATORS });
});

app.get('/api/v1/health/surveillance', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_DISEASE_SURVEILLANCE.length, data: BENCHMARK_DISEASE_SURVEILLANCE });
});

app.get('/api/v1/health/environmental', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_ENVIRONMENTAL_HEALTH.length, data: BENCHMARK_ENVIRONMENTAL_HEALTH });
});

app.get('/api/v1/health/zoonotic', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_VETERINARY_ZOONOTIC.length, data: BENCHMARK_VETERINARY_ZOONOTIC });
});

// ==================== SEGMENT 09: CLIMATE INTELLIGENCE ENDPOINTS ====================
app.get('/api/v1/climate/observations', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_CLIMATE_OBSERVATIONS.length, data: BENCHMARK_CLIMATE_OBSERVATIONS });
});

app.get('/api/v1/climate/extremes', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_EXTREME_WEATHER.length, data: BENCHMARK_EXTREME_WEATHER });
});

app.get('/api/v1/climate/emissions', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_SECTORAL_EMISSIONS.length, data: BENCHMARK_SECTORAL_EMISSIONS });
});

app.get('/api/v1/climate/adaptation', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_ADAPTATION_PROJECTS.length, data: BENCHMARK_ADAPTATION_PROJECTS });
});

// ==================== SEGMENT 10: HABITAT INTELLIGENCE ENDPOINTS ====================
app.get('/api/v1/habitat/settlements', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_SETTLEMENT_HOUSING.length, data: BENCHMARK_SETTLEMENT_HOUSING });
});

app.get('/api/v1/habitat/infrastructure', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_URBAN_INFRASTRUCTURE.length, data: BENCHMARK_URBAN_INFRASTRUCTURE });
});

app.get('/api/v1/habitat/biomes', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_NATURAL_HABITATS.length, data: BENCHMARK_NATURAL_HABITATS });
});

app.get('/api/v1/habitat/corridors', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_WILDLIFE_CORRIDORS.length, data: BENCHMARK_WILDLIFE_CORRIDORS });
});

app.get('/api/v1/habitat/restoration', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_ECOLOGICAL_RESTORATION.length, data: BENCHMARK_ECOLOGICAL_RESTORATION });
});

// ==================== BATCH 2 CROSS-PILLAR SYNERGIES ====================
app.get('/api/v1/batch2/synergies', (req: Request, res: Response) => {
  const { segment } = req.query;
  let results = [...BENCHMARK_BATCH2_SYNERGIES];
  if (segment) results = results.filter((s) => s.sourceSegment === segment);
  res.json({ success: true, count: results.length, data: results });
});

// ==================== SEGMENT 11: CIRCULAR INTELLIGENCE ENDPOINTS ====================
app.get('/api/v1/circular/material-flows', (req: Request, res: Response) => {
  const { category, country } = req.query;
  let results = [...BENCHMARK_MATERIAL_FLOWS];
  if (category) results = results.filter((m) => m.materialCategory === category);
  if (country) results = results.filter((m) => m.countryCode === country);
  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/v1/circular/waste-streams', (req: Request, res: Response) => {
  const { type, country } = req.query;
  let results = [...BENCHMARK_WASTE_STREAMS];
  if (type) results = results.filter((w) => w.streamType === type);
  if (country) results = results.filter((w) => w.countryCode === country);
  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/v1/circular/plastic-pollution', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_PLASTIC_POLLUTION.length, data: BENCHMARK_PLASTIC_POLLUTION });
});

app.get('/api/v1/circular/ewaste', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_ELECTRONIC_WASTE.length, data: BENCHMARK_ELECTRONIC_WASTE });
});

app.get('/api/v1/circular/symbiosis', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_INDUSTRIAL_SYMBIOSIS.length, data: BENCHMARK_INDUSTRIAL_SYMBIOSIS });
});

app.get('/api/v1/circular/organic-recovery', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_ORGANIC_RECOVERY.length, data: BENCHMARK_ORGANIC_RECOVERY });
});

app.get('/api/v1/circular/innovations', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_CIRCULAR_INNOVATIONS.length, data: BENCHMARK_CIRCULAR_INNOVATIONS });
});

app.get('/api/v1/circular/pollution-impacts', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_POLLUTION_ECOSYSTEM.length, data: BENCHMARK_POLLUTION_ECOSYSTEM });
});

// ==================== SEGMENT 12: EMPLOYMENT INTELLIGENCE ENDPOINTS ====================
app.get('/api/v1/employment/labour-markets', (req: Request, res: Response) => {
  const { country } = req.query;
  let results = [...BENCHMARK_LABOUR_MARKETS];
  if (country) results = results.filter((l) => l.countryCode === country);
  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/v1/employment/skills', (req: Request, res: Response) => {
  const { sector, skillType } = req.query;
  let results = [...BENCHMARK_SKILLS_INTELLIGENCE];
  if (sector) results = results.filter((s) => s.sectorName === sector);
  if (skillType) results = results.filter((s) => s.skillType === skillType);
  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/v1/employment/matches', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_SKILLS_MATCHING_SCENARIOS.length, data: BENCHMARK_SKILLS_MATCHING_SCENARIOS });
});

app.get('/api/v1/employment/forecasts', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_WORKFORCE_FORECASTS.length, data: BENCHMARK_WORKFORCE_FORECASTS });
});

app.get('/api/v1/employment/green-jobs', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_GREEN_JOBS.length, data: BENCHMARK_GREEN_JOBS });
});

app.get('/api/v1/employment/fair-standards', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_FAIR_EMPLOYMENT.length, data: BENCHMARK_FAIR_EMPLOYMENT });
});

// ==================== SEGMENT 13: EDUCATION INTELLIGENCE ENDPOINTS ====================
app.get('/api/v1/education/access', (req: Request, res: Response) => {
  const { country } = req.query;
  let results = [...BENCHMARK_EDUCATIONAL_ACCESS];
  if (country) results = results.filter((e) => e.countryCode === country);
  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/v1/education/infrastructure', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_EDUCATION_INFRASTRUCTURE.length, data: BENCHMARK_EDUCATION_INFRASTRUCTURE });
});

app.get('/api/v1/education/assessments', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_LEARNING_ASSESSMENTS.length, data: BENCHMARK_LEARNING_ASSESSMENTS });
});

app.get('/api/v1/education/accessible-paths', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_ACCESSIBLE_LEARNING_PATHS.length, data: BENCHMARK_ACCESSIBLE_LEARNING_PATHS });
});

app.get('/api/v1/education/credentials', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_VERIFIED_CREDENTIALS.length, data: BENCHMARK_VERIFIED_CREDENTIALS });
});

app.get('/api/v1/education/pathways', (req: Request, res: Response) => {
  res.json({ success: true, count: BENCHMARK_EDUCATION_TO_EMPLOYMENT.length, data: BENCHMARK_EDUCATION_TO_EMPLOYMENT });
});

// ==================== SEGMENT 14: KNOWLEDGE GRAPH ENDPOINTS ====================
app.get('/api/v1/graph/nodes', (req: Request, res: Response) => {
  const { pillar, nodeType, country } = req.query;
  let results = globalKnowledgeGraph.getAllNodes();
  if (pillar) results = results.filter((n) => n.pillar === pillar || n.pillar === 'cross_pillar');
  if (nodeType) results = results.filter((n) => n.nodeType === nodeType);
  if (country) results = results.filter((n) => n.countryCodes.includes(country as string));
  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/v1/graph/edges', (req: Request, res: Response) => {
  const { evidence, relationshipType } = req.query;
  let results = globalKnowledgeGraph.getAllEdges();
  if (evidence) results = results.filter((e) => e.evidenceClassification === evidence);
  if (relationshipType) results = results.filter((e) => e.relationshipType === relationshipType);
  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/v1/graph/traverse/:nodeId', (req: Request, res: Response) => {
  const { hops, evidence } = req.query;
  const maxHops = hops ? Number(hops) : 3;
  const result = globalKnowledgeGraph.traverseMultiHop(
    req.params.nodeId,
    maxHops,
    evidence ? (evidence as any) : undefined
  );
  res.json({ success: true, data: result });
});

app.get('/api/v1/graph/impact-chain/:nodeId', (req: Request, res: Response) => {
  const result = globalKnowledgeGraph.simulateImpactChain(req.params.nodeId);
  if (!result) {
    return res.status(404).json({ success: false, error: 'Start node not found in graph index.' });
  }
  res.json({ success: true, data: result });
});

app.get('/api/v1/graph/summary', (req: Request, res: Response) => {
  res.json({ success: true, data: globalKnowledgeGraph.getGraphSummary() });
});

// ==================== SEGMENT 15: PREDICTIVE INTELLIGENCE ENDPOINTS ====================
app.get('/api/v1/predictive/models', (req: Request, res: Response) => {
  const models = globalPredictiveEngine.getAllModels();
  res.json({ success: true, count: models.length, data: models });
});

app.get('/api/v1/predictive/models/:modelId', (req: Request, res: Response) => {
  const model = globalPredictiveEngine.getModel(req.params.modelId);
  if (!model) {
    return res.status(404).json({ success: false, error: 'Model not found in predictive registry.' });
  }
  res.json({ success: true, data: model });
});

app.post('/api/v1/predictive/forecast', (req: Request, res: Response) => {
  const { modelId, timeSeriesData, forecastHorizonSteps, seasonalityPeriod } = req.body;
  if (!modelId || !timeSeriesData || !Array.isArray(timeSeriesData)) {
    return res.status(400).json({ success: false, error: 'modelId and timeSeriesData array are required.' });
  }

  try {
    const result = globalPredictiveEngine.generateForecast({
      modelId,
      timeSeriesData,
      forecastHorizonSteps: forecastHorizonSteps || 5,
      seasonalityPeriod: seasonalityPeriod || 4
    });
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==================== BATCH 3 CROSS-PILLAR SYNERGIES ====================
app.get('/api/v1/batch3/synergies', (req: Request, res: Response) => {
  const { segment } = req.query;
  let results = [...BENCHMARK_BATCH3_CROSS_PILLAR_SYNERGIES];
  if (segment) results = results.filter((s) => s.sourceSegment === segment);
  res.json({ success: true, count: results.length, data: results });
});

// ==================== SEGMENT 16: SCENARIO INTELLIGENCE ENDPOINTS ====================
app.get('/api/v1/scenario/catalog', (req: Request, res: Response) => {
  const { category, severity, country } = req.query;
  let results = [...liveScenarios];

  if (category) results = results.filter((s) => s.category === category);
  if (severity) results = results.filter((s) => s.severityLevel === severity);
  if (country) results = results.filter((s) => s.countryCodes.includes(country as string));

  res.json({ success: true, count: results.length, dataClassification: 'illustrative_scenario_catalogue_not_live_events', data: results });
});

app.get('/api/v1/scenario/simulate/:scenarioId', (req: Request, res: Response) => {
  const scenario = liveScenarios.find((s) => s.scenarioId === req.params.scenarioId);
  if (!scenario) return res.status(404).json({ success: false, error: 'Scenario not found in catalogue.' });

  // A catalogue entry is a scenario definition, not evidence sufficient to execute a model.
  // Never return pre-authored numeric outcomes as if they were computed for this request.
  return res.status(422).json({
    success: false,
    status: 'rejected_insufficient_data',
    scenarioId: scenario.scenarioId,
    message: 'Simulation not executed: no validated, region-matched observation bundle and executable model configuration were supplied.',
    requiredInputs: ['validated baseline observations', 'geographic boundary identifier', 'temporal coverage', 'model identifier and version', 'documented assumptions', 'uncertainty method'],
    catalogueRecordClassification: 'illustrative_scenario_definition',
    disclaimer: 'No outcome has been calculated. Scenario definitions are not forecasts.'
  });
});

app.post('/api/v1/scenario/compare', (req: Request, res: Response) => {
  const { scenarioAId, scenarioBId } = req.body;
  if (!scenarioAId || !scenarioBId) {
    return res.status(400).json({ success: false, error: 'scenarioAId and scenarioBId are required.' });
  }

  const scenA = liveScenarios.find((s) => s.scenarioId === scenarioAId);
  const scenB = liveScenarios.find((s) => s.scenarioId === scenarioBId);

  if (!scenA || !scenB) {
    return res.status(404).json({ success: false, error: 'One or both scenarios not found.' });
  }

  const comparison = {
    scenarioA: scenA,
    scenarioB: scenB,
    populationDelta: scenA.affectedPopulationEstimate - scenB.affectedPopulationEstimate,
    categoryComparison: `${scenA.category} vs ${scenB.category}`,
    severityContrast: `${scenA.severityLevel} vs ${scenB.severityLevel}`,
    analyticalSummary: `Illustrative catalogue comparison only: the stored scenario definitions list ${scenA.affectedPopulationEstimate.toLocaleString()} and ${scenB.affectedPopulationEstimate.toLocaleString()} as affected-population estimates. These are not recalculated outputs or verified observations.`,
    dataClassification: 'illustrative_catalogue_comparison_not_simulation'
  };

  res.json({ success: true, data: comparison });
});

// ==================== SEGMENT 17: INTERVENTION & OPTIMISATION ENDPOINTS ====================
app.get('/api/v1/intervention/registry', (req: Request, res: Response) => {
  const { domain, humanApprovalStatus, targetCountry } = req.query;
  let results = [...liveInterventions];

  if (domain) results = results.filter((i) => i.domain === domain);
  if (humanApprovalStatus) results = results.filter((i) => i.humanApprovalStatus === humanApprovalStatus);
  if (targetCountry) results = results.filter((i) => i.targetCountryCodes.includes(targetCountry as string));

  res.json({ success: true, count: results.length, dataClassification: 'illustrative_benchmark_fixtures_not_live_operational_records', data: results });
});

app.get('/api/v1/intervention/pareto', (req: Request, res: Response) => {
  res.json({ success: true, dataClassification: 'illustrative_benchmark_fixtures_not_computed_from_live_evidence', data: BENCHMARK_MULTI_OBJECTIVE_PARETO });
});

app.post('/api/v1/intervention/approve/:id', (_req: Request, res: Response) => {
  return res.status(503).json({
    success: false,
    error: 'Human approval workflow is unavailable until an authenticated institutional identity provider and reviewer authorisation policy are configured.',
    invariant: 'A reviewer name or role supplied in an HTTP body is not proof of authority. No approval or funding action was recorded.'
  });
});

// ==================== SEGMENT 18: ANIMAL LIFE INTELLIGENCE ENDPOINTS ====================
app.get('/api/v1/animals/populations', (req: Request, res: Response) => {
  const { category, endangeredOnly } = req.query;
  let results = [...BENCHMARK_ANIMAL_POPULATIONS];

  if (category) results = results.filter((p) => p.category === category);
  if (endangeredOnly === 'true') {
    results = results.filter((p) => ['endangered', 'critically_endangered', 'vulnerable'].includes(p.iucnRedListStatus));
  }

  // No authenticated principal/permission middleware exists yet; never trust a caller-supplied role query.
  // Therefore sensitive habitat locations remain obfuscated for every request.
  {
    results = results.map((pop) => {
      if (pop.sensitiveLocationProtected) {
        return {
          ...pop,
          geographicHabitatRegion: `${pop.geographicHabitatRegion} (Coordinates Obfuscated for Conservation Protection)`,
          obfuscationNotice: 'Precise GPS coordinates obfuscated to protect endangered species from poaching and disturbance.'
        };
      }
      return pop;
    });
  }

  res.json({ success: true, count: results.length, data: results });
});

app.get('/api/v1/animals/welfare', (req: Request, res: Response) => {
  const { category, countryCode } = req.query;
  let results = [...liveWelfareAudits];

  if (category) results = results.filter((w) => w.category === category);
  if (countryCode) results = results.filter((w) => w.countryCode === countryCode);

  res.json({ success: true, count: results.length, dataClassification: 'illustrative_benchmark_fixtures_not_live_assessments', data: results });
});

app.post('/api/v1/animals/welfare/audit', (req: Request, res: Response) => {
  const body = req.body || {};
  const scoreFields = ['nutritionScore', 'hydrationScore', 'shelterLivingConditionsScore', 'injuryDiseasePrevalenceScore', 'behaviouralFreedomScore'];
  if (!body.category || !body.subjectDescription || !body.countryCode || scoreFields.some((key) => !Number.isFinite(body[key]) || body[key] < 0 || body[key] > 100)) {
    return res.status(400).json({ success: false, error: 'category, subjectDescription, countryCode and all five numeric welfare indicators (0–100) are required.' });
  }
  const newAudit = {
    ...body,
    assessmentId: `audit_${randomUUID()}`,
    recordedAt: new Date().toISOString(),
    recordClassification: 'user_submitted_unverified_observation'
  };
  liveWelfareAudits.unshift(newAudit);
  res.status(201).json({ success: true, data: newAudit, notice: 'Submitted assessment is unverified and is not an independent welfare audit.' });
});

// ==================== SEGMENT 19: EARTH REGENERATION ENDPOINTS ====================
app.get('/api/v1/regeneration/projects', (req: Request, res: Response) => {
  const { ecosystemType, countryCode, minSurvivalRate } = req.query;
  let results = [...BENCHMARK_REGENERATION_PROJECTS];

  if (ecosystemType) results = results.filter((p) => p.ecosystemType.toLowerCase().includes((ecosystemType as string).toLowerCase()));
  if (countryCode) results = results.filter((p) => p.countryCode === countryCode);
  if (minSurvivalRate) {
    const rate = parseFloat(minSurvivalRate as string);
    results = results.filter((p) => p.nativeSpeciesSurvivalRatePercent >= rate);
  }

  res.json({
    success: true,
    framework: '3-Dimensional Regeneration: 1. Damage Prevented, 2. Damage Repaired, 3. Ecological Improvement',
    count: results.length,
    dataClassification: 'illustrative_benchmark_fixtures_not_verified_project_records',
    data: results
  });
});

app.get('/api/v1/regeneration/projects/:id', (req: Request, res: Response) => {
  const project = BENCHMARK_REGENERATION_PROJECTS.find((p) => p.projectId === req.params.id);
  if (!project) {
    return res.status(404).json({ success: false, error: 'Regeneration project not found.' });
  }
  res.json({ success: true, data: project });
});

// ==================== SEGMENT 20: ACCOUNTABILITY & IMPACT ENDPOINTS ====================
app.get('/api/v1/accountability/reports', (req: Request, res: Response) => {
  const { countryCode, issueCategory } = req.query;
  let results = [...liveCommunityReports];

  if (countryCode) results = results.filter((r) => r.countryCode === countryCode);
  if (issueCategory) results = results.filter((r) => r.issueCategory === issueCategory);

  const publicRecords = results.map((r: any) => ({
    reportId: r.reportId,
    countryCode: r.countryCode,
    issueCategory: r.issueCategory,
    submittedTimestamp: r.submittedTimestamp,
    verificationStatus: r.verificationStatus,
    // Locality and evidence may identify a reporter or expose sensitive allegations.
    confidentiality: 'restricted_pending_authenticated_access'
  }));
  res.json({ success: true, count: publicRecords.length, dataClassification: 'redacted_summary', data: publicRecords });
});

app.post('/api/v1/accountability/reports', (req: Request, res: Response) => {
  const { issueCategory, districtOrLocality, countryCode, evidenceDetails, reporterConfidentialityGuaranteed } = req.body;

  const allowedCategories = ['water_leakage_or_pollution', 'illegal_deforestation', 'animal_cruelty_or_strays', 'public_facility_failure', 'procurement_anomaly'];
  if (!allowedCategories.includes(issueCategory) || typeof districtOrLocality !== 'string' || typeof evidenceDetails !== 'string' || !districtOrLocality.trim() || !evidenceDetails.trim()) {
    return res.status(400).json({ success: false, error: 'A supported issueCategory, non-empty districtOrLocality and evidenceDetails are required.' });
  }
  if (districtOrLocality.length > 300 || evidenceDetails.length > 10000 || (countryCode && !/^[A-Z]{3}$/.test(countryCode))) {
    return res.status(413).json({ success: false, error: 'Input exceeds limits or countryCode is not ISO alpha-3.' });
  }

  const reportId = `crpt_${randomUUID()}`;
  const submittedTimestamp = new Date().toISOString();
  const receiptPayload = JSON.stringify({ reportId, issueCategory, countryCode: countryCode || null, submittedTimestamp, evidenceDigest: createHash('sha256').update(String(evidenceDetails)).digest('hex') });
  const cryptoHash = createHash('sha256').update(receiptPayload).digest('hex');

  const newReport = {
    reportId,
    submissionChannel: req.body.submissionChannel || 'web',
    countryCode: countryCode || 'GLOBAL',
    districtOrLocality,
    issueCategory,
    evidenceDetails,
    reporterConfidentialityGuaranteed: reporterConfidentialityGuaranteed !== false,
    submittedTimestamp,
    verificationStatus: 'received',
    assignedAuthority: req.body.assignedAuthority || 'Public Oversight Ombudsman',
    communityFeedbackRating: null,
    cryptographicReceiptHash: cryptoHash
  };

  liveCommunityReports.unshift(newReport as any);

  res.status(201).json({
    success: true,
    message: 'Community report received. A cryptographic receipt was generated; confidentiality protections depend on deployment access controls and are not represented as independently verified.',
    receipt: {
      reportId: newReport.reportId,
      receiptHash: cryptoHash,
      timestamp: newReport.submittedTimestamp,
      reporterConfidentialityGuaranteed: newReport.reporterConfidentialityGuaranteed
    },
    data: newReport
  });
});

app.get('/api/v1/accountability/financial-chains', (req: Request, res: Response) => {
  res.json({
    success: true,
    disclaimer: 'Anomaly != Corruption. Anomaly flags require technical human review without autonomous accusation or blacklisting.',
    count: BENCHMARK_FINANCIAL_CHAINS.length,
    dataClassification: 'illustrative_benchmark_fixtures_not_live_financial_records',
    data: BENCHMARK_FINANCIAL_CHAINS
  });
});

app.get('/api/v1/accountability/five-dimensional-impacts', (req: Request, res: Response) => {
  res.json({
    success: true,
    framework: '5-Dimensional Impact: Human, Animal, Planetary, Financial Integrity, Rights & Accountability',
    count: BENCHMARK_FIVE_DIMENSIONAL_IMPACTS.length,
    dataClassification: 'illustrative_benchmark_fixtures_not_verified_impact_evaluations',
    data: BENCHMARK_FIVE_DIMENSIONAL_IMPACTS
  });
});

app.get('/api/v1/accountability/failed-interventions', (req: Request, res: Response) => {
  res.json({
    success: true,
    count: BENCHMARK_FAILED_INTERVENTIONS.length,
    dataClassification: 'illustrative_benchmark_fixtures_not_verified_case_records',
    data: BENCHMARK_FAILED_INTERVENTIONS
  });
});

// ==================== BATCH 4 CROSS-PILLAR SYNERGIES ====================
app.get('/api/v1/batch4/synergies', (req: Request, res: Response) => {
  const { segment } = req.query;
  let results = [...BENCHMARK_BATCH4_SYNERGIES];
  if (segment) results = results.filter((s) => s.sourceSegment === segment);
  res.json({ success: true, count: results.length, data: results });
});



// ==================== VITE MIDDLEWARE / PRODUCTION STATIC ====================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, () => {
    console.log(`IKOSA Platform Server running on port ${PORT}`);
  });
}

startServer();
