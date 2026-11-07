/**
 * IKOSA — Batch 1: Global Foundation (Segments 01–05)
 * Comprehensive Type System & Interconnected Data Contracts
 * 
 * Strict Global Standards: ISO 3166-1, SI metrics, non-political biophysical basins,
 * 5-tier privacy governance, scientific reproducibility, and full water intelligence.
 */

import { IkosaPillar, CrossCuttingDimension, ReliabilityGrade } from './intelligence';

// ============================================================================
// SEGMENT 02: GLOBAL GEOGRAPHIC INTELLIGENCE TYPES
// ============================================================================

export type GeographicEntityType =
  | 'global'
  | 'continent'
  | 'country'
  | 'territory'
  | 'admin_level_1' // Province, State, Bundesland, County, Region, Prefecture
  | 'admin_level_2' // District, Landkreis, Municipality, Arrondissement, Regency
  | 'admin_level_3' // Sub-county, Ward, Commune, Township, Parish
  | 'settlement'    // City, Town, Village, Indigenous Settlement
  | 'site'          // Farm, Hospital, School, Reservoir, Treatment Facility
  | 'environmental_basin'     // River Basin, Hydrological Catchment
  | 'environmental_aquifer'   // Subsurface Aquifer System
  | 'environmental_wetland'   // Ramsar Wetland, Peatland
  | 'environmental_marine'    // Marine Ecoregion, Coral Reef, Upwelling Zone
  | 'environmental_biome'     // Forest, Savanna, Tundra, Steppe
  | 'agricultural_zone';      // Agro-Ecological Zone (AEZ)

export type SiteCategory =
  | 'farm'
  | 'hospital'
  | 'school'
  | 'reservoir'
  | 'water_treatment_facility'
  | 'desalination_plant'
  | 'energy_infrastructure'
  | 'research_facility'
  | 'conservation_site'
  | 'community_facility';

export interface GeoPoint {
  latitude: number;
  longitude: number;
  elevationMeters?: number;
}

export interface BoundingBox {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}

export interface GeographicEntity {
  id: string;
  officialName: string;
  alternativeNames: string[];
  localLanguageNames?: Record<string, string>; // e.g. {"pt": "Estado do Amazonas", "de": "Freistaat Bayern"}
  countryCode: string; // ISO 3166-1 alpha-3 (e.g. KEN, DEU, BRA, CAN, JPN, ZAF)
  parentEntityId?: string;
  entityType: GeographicEntityType;
  adminLevel: number; // 0 = Country, 1 = State/Province, 2 = District, 3 = Local/Ward
  coordinates: GeoPoint;
  boundingBox: BoundingBox;
  areaKm2: number;
  populationEstimate?: number;
  source: string;
  license: string;
  boundaryVersion: string;
  validationStatus: 'validated_boundary' | 'preliminary' | 'disputed' | 'under_review';
  
  // MANDATORY SEPARATION: Geographic Coverage ≠ Data Coverage ≠ Intelligence Coverage
  coverageAudit: {
    hasBoundaryGeometry: boolean;
    hasRelevantDatasets: boolean;
    isDatasetValidated: boolean;
    hasActiveIntelligence: boolean;
    isDataCurrent: boolean;
    hasInstitutionalParticipation: boolean;
    hasCommunityAccess: boolean;
    lastAuditTimestamp: string;
  };

  // Associated overlapping biophysical basins
  overlappingBasinIds: string[];
}

export interface SiteLocation {
  id: string;
  name: string;
  category: SiteCategory;
  countryCode: string;
  adminLevel1: string;
  adminLevel2: string;
  coordinates: GeoPoint;
  riverBasinId: string;
  aquiferId?: string;
  operationalStatus: 'active' | 'under_maintenance' | 'planned' | 'decommissioned';
  managingOrganization: string;
  linkedPillars: IkosaPillar[];
  capacityOrYieldDescription?: string;
}

export interface BiophysicalRegion {
  id: string;
  name: string;
  category: 'river_basin' | 'aquifer' | 'wetland' | 'marine_ecoregion' | 'biome' | 'agricultural_zone';
  riparianCountries: string[]; // ISO alpha-3
  areaKm2: number;
  centerCoordinates: GeoPoint;
  hydrologicalDischargeM3PerYear?: number;
  primaryEcoThreats: string[];
  protectedAreaCoveragePercent: number;
  description: string;
}

// ============================================================================
// SEGMENT 03: DATA QUALITY & SCIENTIFIC INTEGRITY TYPES
// ============================================================================

export type ScientificEvidenceClassification =
  | 'verified_observation'    // Direct calibrated sensor telemetry, ground truth
  | 'official_estimate'       // National statistical agency census / UN projection
  | 'research_dataset'        // Peer-reviewed published scientific data
  | 'community_submitted'     // Audited citizen science observation
  | 'model_prediction'        // Climatological / hydrological predictive simulation
  | 'simulated_scenario'      // Scenario stress test (strictly isolated)
  | 'unverified';             // Inbound raw telemetry awaiting gatekeeper audit

export type ValidationWorkflowStage =
  | 'DATA_RECEIVED'
  | 'SOURCE_IDENTIFICATION'
  | 'SCHEMA_VALIDATION'
  | 'QUALITY_ASSESSMENT'
  | 'GEOGRAPHIC_VALIDATION'
  | 'TEMPORAL_VALIDATION'
  | 'EVIDENCE_CLASSIFICATION'
  | 'VALIDATION_DECISION'
  | 'APPROVED_ANALYTICAL_USE';

export type ValidationDecision =
  | 'approved'
  | 'approved_with_limitations'
  | 'quarantined'
  | 'rejected'
  | 'requires_human_scientific_review';

export interface ScientificValidationStep {
  stage: ValidationWorkflowStage;
  timestamp: string;
  passed: boolean;
  score: number; // 0 - 100
  notes: string;
  evaluatedBy: string;
}

export interface UncertaintyModel {
  measurementUncertaintyPercent: number;
  samplingUncertaintyPercent: number;
  missingDataPenalty: number;
  modelConfidenceInterval95: [number, number]; // [lowerBound, upperBound]
  methodologyDescription: string;
  statisticallySignificant: boolean;
  pValOrStandardError?: string;
}

export interface ScientificReproducibilityRecord {
  experimentId: string;
  datasetId: string;
  datasetVersion: string;
  sourceVersion: string;
  analysisConfiguration: Record<string, string | number | boolean>;
  transformationStepsCount: number;
  executionTimestamp: string;
  geographicScopeId: string;
  temporalScope: string;
  reproducibilityHash: string;
  limitationsAndAssumptions: string[];
  reproducibleByExternalResearcher: boolean;
}

// ============================================================================
// SEGMENT 04: PRIVACY & DATA GOVERNANCE TYPES
// ============================================================================

export type DataSensitivityClassification =
  | 'public'                  // Tier 1: Open environmental & satellite telemetry
  | 'internal_operational'    // Tier 2: System telemetry, aggregation metrics
  | 'restricted_institutional'// Tier 3: Sovereign water agency telemetry, embargoed research
  | 'sensitive_personal'      // Tier 4: Community surveyor contacts, indigenous territory markers
  | 'highly_restricted';      // Tier 5: Critical water infrastructure vulnerabilities, security tokens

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

export interface AccessControlRule {
  resource: string;
  classificationRequired: DataSensitivityClassification;
  allowedRoles: UserRole[];
  purposeLimitation: string;
  federatedCustodianOnly: boolean;
}

export interface PrivacyImpactAssessment {
  id: string;
  initiativeName: string;
  purpose: string;
  dataSensitivity: DataSensitivityClassification;
  necessityScore: number; // 1 to 5
  proportionalityScore: number; // 1 to 5
  riskMitigations: string[];
  dataMinimisationEnforced: boolean;
  humanReviewApproved: boolean;
  reviewerNotes: string;
  reviewDate: string;
  status: 'approved' | 'conditional_approval' | 'rejected' | 'pending_review';
}

export interface DataRightsRequest {
  id: string;
  requestType: 'access' | 'correction' | 'erasure' | 'portability' | 'consent_withdrawal';
  subjectIdentifier: string; // Pseudonymised subject hash
  jurisdiction: string;      // e.g. GDPR, Kenya Data Protection Act, LGPD Brazil, PIPEDA Canada
  submittedAt: string;
  status: 'received' | 'under_review' | 'fulfilled' | 'lawfully_exempt';
  completionTimestamp?: string;
  auditLogId: string;
}

export interface GovernanceAuditLog {
  id: string;
  timestamp: string;
  actorRole: UserRole;
  actorHash: string;
  action: 'READ' | 'WRITE' | 'EXPORT' | 'ERASE' | 'FEDERATED_QUERY';
  resourceId: string;
  classification: DataSensitivityClassification;
  purposeDeclared: string;
  allowed: boolean;
  reason?: string;
}

// ============================================================================
// SEGMENT 05: WATER INTELLIGENCE TYPES
// ============================================================================

export interface WaterAvailabilityRecord {
  basinId: string;
  basinName: string;
  countryCode: string;
  timestamp: string;
  surfaceWaterVolumeM3: number;
  groundwaterDepthMeters: number;
  reservoirStoragePercent: number;
  riverDischargeM3PerSec: number;
  waterStressIndexPercent: number; // Falkenmark / SDG 6.4.2 ratio
  seasonalVariabilityStatus: 'normal' | 'moderate_deficit' | 'severe_drought' | 'excess_flood';
  renewableResourcesPerCapitaM3: number;
}

export interface DrinkingWaterAccessRecord {
  geographicEntityId: string;
  entityName: string;
  countryCode: string;
  ruralOrUrban: 'rural' | 'urban' | 'national_composite';
  basicWaterAccessPercent: number;
  safelyManagedWaterPercent: number; // WHO/UNICEF JMP standard
  serviceContinuityHoursPerDay: number;
  arsenicOrFluorideRisk: 'low' | 'moderate' | 'high' | 'critical';
  infrastructureCoveragePercent: number;
  affordabilityIndex: number; // % of monthly household expenditure
}

export interface WaterQualityParameterRecord {
  stationId: string;
  stationName: string;
  waterBodyName: string;
  coordinates: GeoPoint;
  timestamp: string;
  microbialColiformCFUPer100ml: number; // < 1 CFU for potable
  dissolvedOxygenMgPerL: number;        // Healthy > 5.0 mg/L
  pH: number;                           // 6.5 - 8.5
  turbidityNTU: number;                 // < 5 NTU
  nitratesMgPerL: number;               // < 50 mg/L
  leadPpb: number;                      // < 10 ppb
  salinityPpm: number;
  overallQualityGrade: 'Grade_A_Excellent' | 'Grade_B_Good' | 'Grade_C_Moderate' | 'Grade_D_Impaired' | 'Grade_E_Severe_Hazard';
  samplingMethodology: string;
  sourceAttribution: string;
}

export interface GroundwaterAquiferRecord {
  aquiferId: string;
  aquiferName: string;
  riparianCountries: string[];
  gravimetricAnomalyCmWater: number; // NASA GRACE-FO monthly equivalent thickness anomaly
  rechargeRateMmPerYear: number;
  extractionRateMmPerYear: number;
  salinityIntrusionDistanceKm?: number;
  depletionTrendPercentPerDecade: number;
  vulnerabilityStatus: 'sustainable' | 'stressed' | 'over_extracted' | 'critically_depleted';
}

export interface WaterInfrastructureFacility {
  id: string;
  name: string;
  facilityType: 'reservoir_dam' | 'potable_treatment_plant' | 'wastewater_recycling_plant' | 'desalination_facility' | 'irrigation_barrage';
  countryCode: string;
  adminRegion: string;
  coordinates: GeoPoint;
  designCapacityM3PerDay: number;
  currentThroughputM3PerDay: number;
  technologyType: string; // e.g. "Reverse Osmosis", "Rapid Sand Filtration", "Membrane Bioreactor"
  conditionGrade: 'excellent' | 'adequate' | 'requires_rehabilitation' | 'critical';
  commissionYear: number;
  servicedPopulation: number;
}

export interface WaterRiskAssessment {
  regionId: string;
  regionName: string;
  countryCode: string;
  droughtExposureScore: number;       // 0 to 100
  floodDisruptionScore: number;       // 0 to 100
  chemicalContaminationScore: number; // 0 to 100
  groundwaterDepletionScore: number;  // 0 to 100
  ecosystemDegradationScore: number;  // 0 to 100
  compositeVulnerabilityIndex: number;// 0 to 100
  riskCategory: 'low' | 'moderate' | 'elevated' | 'severe' | 'existential';
  alertObservations: string[];
}

export interface WaterCrossPillarLinkage {
  targetPillar: IkosaPillar | 'animal_life' | 'earth_regeneration';
  linkageType: string;
  metricName: string;
  measuredCorrelationOrImpact: string;
  dataPointSummary: string;
  interventionSynergy: string;
}
