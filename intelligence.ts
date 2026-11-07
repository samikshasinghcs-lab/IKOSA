/**
 * IKOSA — Global Data Intelligence (Segment 01)
 * Core Type Definitions
 * 
 * Strict global standards: SI units, ISO-3166 codes, flexible administrative hierarchies,
 * ecological boundaries, and cryptographic provenance.
 */

export type IkosaPillar =
  | 'water'
  | 'food'
  | 'energy'
  | 'health'
  | 'climate'
  | 'habitat'
  | 'circular'
  | 'employment'
  | 'education';

export type CrossCuttingDimension =
  | 'animal_welfare'
  | 'biodiversity'
  | 'ecosystem_health'
  | 'financial_integrity'
  | 'community_wellbeing';

export type SourceCategory =
  | 'international_organization' // UN, World Bank, WHO, FAO, etc.
  | 'scientific_institution'     // NASA, NOAA, GBIF, IEA, IRENA, etc.
  | 'national_statistical_office'// Stats Can, Destatis, IBGE, Stats SA, etc.
  | 'environmental_authority'    // EEA, EPA, IBAMA, etc.
  | 'health_ministry'            // CDC Africa, ECDC, MoH
  | 'research_university'        // Earth Institute, Max Planck, Oxford
  | 'accredited_sensor_network'  // WMO surface grid, Argo floats, PurpleAir
  | 'authorized_citizen_science';// Audited community observations

export type IntegrationStatus =
  | 'connected_test'  // Verified live test integration
  | 'configured'      // Credentials & pipeline ready, scheduled
  | 'staged'          // Configured schema, awaiting initial sync
  | 'disconnected'    // Inactive or maintenance
  | 'rate_limited';   // Paused due to quota limits

export type ValidationStatus =
  | 'validated'       // Passed all automated structural & statistical checks
  | 'pending'         // In validation queue
  | 'flagged_issues'  // Found anomalies or outlier thresholds
  | 'rejected';       // Failed schema or integrity checks

export type ReliabilityGrade = 'A' | 'B' | 'C' | 'D' | 'E';
// A: Tier-1 Intergovernmental/National Statistical (World Bank, NASA, Destatis)
// B: Verified Scientific / Peer-reviewed (GBIF, Copernicus)
// C: Accredited NGO / Regulatory Body
// D: Calibrated Sensor Networks
// E: Audited Community Reporting

export type GeographicScopeType =
  | 'global'
  | 'continental'
  | 'country'
  | 'subnational'
  | 'ecological';

export interface GeographicHierarchy {
  scopeType: GeographicScopeType;
  continent?: 'Africa' | 'Asia' | 'Europe' | 'North America' | 'South America' | 'Oceania' | 'Antarctica';
  countryCode?: string;       // ISO 3166-1 alpha-3 (e.g. KEN, BRA, DEU, JPN, CAN)
  countryName?: string;
  adminLevel1Name?: string;   // Flexible name: State, Province, Prefecture, Department, Canton, County
  adminLevel1Value?: string;
  adminLevel2Name?: string;   // Flexible name: District, Arrondissement, Municipality, Regency
  adminLevel2Value?: string;
  // Non-political environmental regions:
  ecologicalType?: 'watershed' | 'river_basin' | 'marine_ecoregion' | 'biome' | 'agro_ecological_zone';
  ecologicalName?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
    elevationMeters?: number;
  };
  boundingPolygonName?: string;
}

export type DataFormat = 'REST_API' | 'CSV' | 'JSON' | 'GeoJSON' | 'NetCDF' | 'XML';

export type AuthRequirement = 'none' | 'api_key' | 'bearer_token' | 'oauth2' | 'institutional_m2m';

export interface DataSource {
  id: string;
  name: string;
  organization: string;
  acronym: string;
  category: SourceCategory;
  geographicCoverage: {
    description: string;
    scopeType: GeographicScopeType;
    isoCountries: string[];
    ecologicalZones?: string[];
  };
  supportedPillars: IkosaPillar[];
  crossCuttingDimensions: CrossCuttingDimension[];
  endpoint: string;
  authType: AuthRequirement;
  dataFormat: DataFormat;
  updateFrequency: 'continuous' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annual';
  license: string;
  attribution: string;
  geographicResolution: string; // e.g., "0.05° grid (~5km)", "Admin-1 level", "Hydrological Basin level"
  temporalResolution: string;   // e.g., "Hourly", "Daily average", "Annual census"
  lastSuccessfulRetrieval: string | null;
  reliabilityGrade: ReliabilityGrade;
  integrationStatus: IntegrationStatus;
  validationStatus: ValidationStatus;
  errorHistoryCount: number;
  activeDatasetCount: number;
  notes?: string;
}

export type ObservationClassification =
  | 'verified_observation'    // Ground truth sensor or official direct census
  | 'official_estimate'       // National statistical bureau projection
  | 'research_dataset'        // Peer-reviewed scientific dataset
  | 'community_submitted'     // Audited citizen science observation
  | 'model_prediction'        // Atmospheric or biophysical model output
  | 'simulated_scenario'      // Policy simulation (clearly marked)
  | 'unverified';             // Raw inbound, awaiting classification

export interface TransformationStep {
  step: string;
  timestamp: string;
  description: string;
  inputUnit?: string;
  outputUnit?: string;
  formula?: string;
  appliedBy: string;
}

export interface DataProvenance {
  observationId: string;
  sourceId: string;
  sourceName: string;
  datasetId: string;
  retrievalTimestamp: string;
  observationTimestamp: string;
  lineageHash: string; // SHA-256 style fingerprint
  originalValue: number | string;
  originalUnit: string;
  standardisedValue: number;
  standardisedUnit: string;
  currencyMetadata?: {
    originalCurrency: string;
    rateToBaseUSD: number;
    exchangeRateDate: string;
    conversionSource: string;
  };
  transformations: TransformationStep[];
  classification: ObservationClassification;
  license: string;
  attributionRequirement: string;
  qualityConfidence: number; // 0.0 to 1.0
  validationFlags: string[];
}

export interface StandardisedObservation {
  id: string;
  datasetId: string;
  sourceId: string;
  pillar: IkosaPillar;
  dimension: string;
  geographicHierarchy: GeographicHierarchy;
  timestamp: string;
  
  // Dual Value Model (Preserves original, provides SI standard)
  originalValue: number | string;
  originalUnit: string;
  standardisedValue: number;
  standardisedUnit: string; // Guaranteed SI or standard international unit
  
  classification: ObservationClassification;
  provenance: DataProvenance;
  qualityStatus: 'passed' | 'warning' | 'outlier' | 'quarantined';
}

export interface Dataset {
  id: string;
  sourceId: string;
  title: string;
  pillar: IkosaPillar;
  description: string;
  primaryMetric: string;
  siUnit: string;
  standardUnitDescription: string;
  geographicScope: string;
  temporalCoverage: string;
  totalObservations: number;
  validationRate: number; // e.g. 99.4%
  freshnessDays: number;
  license: string;
  version: string;
  status: 'active' | 'archived' | 'validating' | 'quarantined';
  sampleObservations: StandardisedObservation[];
}

export interface IngestionJob {
  id: string;
  sourceId: string;
  sourceName: string;
  datasetId: string;
  pillar: IkosaPillar;
  startTime: string;
  endTime?: string;
  status: 'running' | 'completed' | 'failed' | 'retrying';
  recordsProcessed: number;
  recordsStandardised: number;
  recordsFailed: number;
  anomaliesDetected: number;
  executionLogs: {
    timestamp: string;
    level: 'info' | 'warn' | 'error';
    message: string;
  }[];
  errorMessage?: string;
  retryCount: number;
}

export interface QualityMetricSummary {
  pillar: IkosaPillar;
  totalRecords: number;
  completenessScore: number; // 0 - 100
  duplicateCount: number;
  outlierCount: number;
  missingValuesHandled: number;
  unclassifiedRecords: number;
  schemaConformityRate: number; // 0 - 100
}

export type UserRole =
  | 'public_observer'
  | 'community_participant'
  | 'scientific_researcher'
  | 'institutional_custodian'
  | 'national_custodian'
  | 'government_auditor'
  | 'data_protection_officer'
  | 'platform_auditor'
  | 'platform_administrator'
  | 'system_admin';

