/**
 * IKOSA — Batch 3: Circular Systems, Human Development & Computational Intelligence
 * Type System & Data Contracts for Segments 11, 12, 13, 14, and 15.
 * 
 * Strict Global Invariants:
 * - Truly international: ISO 3166-1, multi-continent, no single-country administrative bias
 * - Mass-balance integrity: never claim material closure on partial data
 * - Human-in-the-loop: no automated blind job rejection based on AI scores
 * - Epistemological honesty: strict separation of observed facts, established causal laws,
 *   statistical correlations, hypotheses, and model projections
 * - Uncertainty preservation: no single deterministic point forecasts without error intervals
 */

import { IkosaPillar } from './intelligence';
import { GeoPoint } from './batch1';

// ============================================================================
// SEGMENT 11: CIRCULAR INTELLIGENCE TYPES
// ============================================================================

export interface MaterialFlowRecord {
  flowId: string;
  materialCategory: 'biomass' | 'fossil_fuels' | 'metal_ores' | 'non_metallic_minerals' | 'polymers' | 'critical_raw_materials';
  substanceName: string;
  countryCode: string; // ISO 3166-1 alpha-3
  reportingYear: number;
  rawExtractionTonnes: number;
  directMaterialInputTonnes: number;
  domesticMaterialConsumptionTonnes: number;
  secondaryRecoveredInputTonnes: number; // Recycled content input
  circularMaterialUseRatePercent: number; // e.g. 11.5% in EU average
  resourceProductivityUsdPerKg: number; // GDP per kg material consumed
  massBalanceClosurePercent: number | null; // null if unmeasured/incomplete
  dataCompleteness: 'measured_comprehensive' | 'partially_sampled' | 'high_uncertainty_estimate';
  attribution: string;
}

export interface WasteStreamRecord {
  streamId: string;
  streamType: 'municipal_solid' | 'industrial' | 'agricultural_residue' | 'construction_demolition' | 'hazardous' | 'marine_litter';
  countryCode: string;
  adminRegion: string;
  reportingYear: number;
  annualGenerationTonnes: number;
  formalCollectionRatePercent: number;
  recycledTonnes: number;
  compostedOrDigestedTonnes: number;
  energyRecoveryTonnes: number; // Incineration with energy capture
  sanitaryLandfillTonnes: number;
  openDumpsiteOrMismanagedTonnes: number;
  perCapitaGenerationKgPerYear: number;
  dataQualityGrade: 'Tier1_Measured' | 'Tier2_StatisticalEstimate' | 'Tier3_ModelledProjection';
}

export interface PlasticPollutionRecord {
  recordId: string;
  countryCode: string;
  basinOrCoastlineId: string;
  primaryProductionTonnes: number;
  packagingFractionPercent: number;
  collectionCoveragePercent: number;
  actualMechanicalRecyclingPercent: number; // Distinct from collection
  chemicalRecyclingPercent: number;
  mismanagedWasteTonnes: number;
  riverineLeakageExportTonnesYear: number;
  microplasticSurfaceConcentrationParticlesPerM3: number;
  dominantPolymerTypes: string[]; // PE, PP, PET, PVC, PS
  surveyMethodology: string;
}

export interface ElectronicWasteRecord {
  recordId: string;
  countryCode: string;
  reportingYear: number;
  totalGeneratedKilotonnes: number;
  perCapitaEwasteKg: number;
  formallyDocumentedRecycledKgTonnes: number;
  informalProcessingFractionPercent: number; // Critical risk indicator
  hazardousContentToxicityRisk: 'low' | 'moderate' | 'high' | 'critical';
  preciousMetalRecoveryValueUsdMillions: number; // Gold, copper, cobalt, palladium
  extendedProducerResponsibilityActive: boolean;
  leadInstitutions: string[];
}

export interface IndustrialSymbiosisRecord {
  parkId: string;
  parkName: string;
  countryCode: string;
  primaryIndustries: string[];
  exchangedByproducts: {
    donorIndustry: string;
    recipientIndustry: string;
    materialOrStream: string; // e.g. Blast furnace slag -> Cement; Steam -> District heating
    annualVolumeTonnesOrMWh: number;
    unit: string;
    annualCostSavingsUsd: number;
    avoidedCo2EmissionsTonnes: number;
  }[];
  waterRecirculationEfficiencyPercent: number;
  wasteHeatRecoveryCapacityMW: number;
  operationalStatus: 'active' | 'in_development' | 'proposed';
}

export interface OrganicRecoveryRecord {
  facilityId: string;
  facilityName: string;
  countryCode: string;
  treatmentTechnology: 'industrial_aerobic_composting' | 'anaerobic_digestion_biogas' | 'vermicomposting' | 'black_soldier_fly_bioconversion';
  feedstockInputTonnesYear: number;
  biogasEnergyProducedMWhYear: number;
  digestateBiofertiliserYieldTonnesYear: number;
  nutrientRecoveryN_KgYear: number;
  nutrientRecoveryP_KgYear: number;
  nutrientRecoveryK_KgYear: number;
  soilAmendmentCertification: boolean;
}

export interface CircularInnovationRecord {
  projectId: string;
  title: string;
  domain: 'durable_product_design' | 'bio_based_polymers' | 'battery_black_mass_refining' | 'textile_fibre_recycling' | 'refurbishment_infrastructure';
  technologyReadinessLevel: number; // TRL 1 to 9
  commercialDeployment: boolean;
  lifecycleImpactReductionPercent: number;
  developerOrganization: string;
  headquartersCountry: string;
  openSourceStandard: boolean;
}

export interface PollutionEcosystemImpactRecord {
  siteId: string;
  siteName: string;
  countryCode: string;
  pollutantType: 'heavy_metals' | 'persistent_organic_pollutants' | 'plastic_debris' | 'leachate' | 'dioxins';
  environmentalCompartment: 'soil' | 'groundwater' | 'marine_sediment' | 'ambient_air' | 'wildlife_tissue';
  measuredConcentration: number;
  regulatoryStandardLimit: number;
  unit: string;
  wildlifeExposureLevel: 'undetected' | 'chronic_low' | 'acute_toxic' | 'lethal_threshold';
  monitoredBiotaSpecies: string[];
  monitoringAuthority: string;
}

// ============================================================================
// SEGMENT 12: EMPLOYMENT INTELLIGENCE TYPES
// ============================================================================

export interface LabourMarketRecord {
  regionId: string;
  countryCode: string;
  regionName: string;
  reportingQuarter: string; // e.g. "2026-Q1"
  labourForceParticipationRatePercent: number;
  headlineUnemploymentRatePercent: number; // ILO definition
  extendedUnderemploymentRatePercent: number; // Involuntary part-time + discouraged
  youthUnemploymentRatePercent: number; // 15-24 age group
  informalEmploymentSharePercent: number; // Critical for developing nations
  vulnerableEmploymentSharePercent: number; // Own-account & contributing family
  realWageGrowthAnnualPercent: number;
  statisticalDefinitionStandard: 'ILO_Strict_Search' | 'National_Broad_Inclusion' | 'Household_Labour_Force_Survey';
  sourceInstitution: string;
}

export interface SkillsIntelligenceRecord {
  occupationCode: string; // ISCO-08 code
  occupationTitle: string;
  sectorName: string;
  skillType: 'digital_ai' | 'green_ecological' | 'technical_engineering' | 'vocational_craft' | 'care_healthcare' | 'foundational_stem';
  marketDemandIndex: number; // 0 to 100
  marketSupplyIndex: number; // 0 to 100
  shortageSeverity: 'surplus' | 'balanced' | 'moderate_shortage' | 'critical_scarcity';
  automationExposureScore: number; // 0 to 100
  greenTransitionRelevanceScore: number; // 0 to 100
  topKeyCompetencies: string[];
  medianTrainingMonthsRequired: number;
}

export interface SkillsMatchCandidate {
  candidateRefId: string; // Anonymous ID, zero PII
  verifiedSkills: string[];
  credentialBadges: string[];
  preferredSectors: string[];
  locationCountry: string;
  mobilityWillingness: 'local_only' | 'regional' | 'remote_flexible';
}

export interface SkillsMatchingResult {
  matchId: string;
  targetRoleTitle: string;
  requiredSkills: string[];
  competencyMatchScore: number; // 0 to 100
  matchedSkillsList: string[];
  missingCompetencyGaps: string[];
  recommendedBridgeTraining: string[];
  accessibilityScore: number; // Takes commute/bandwidth into account
  humanReviewRequired: boolean; // INVARIANT: True whenever borderline or automated score used
  fairnessAuditStatus: 'passed_equal_opportunity' | 'requires_bias_audit';
  explanationDetails: string;
}

export interface WorkforceForecastRecord {
  forecastId: string;
  sector: string;
  targetHorizonYear: number;
  baselineYear: number;
  netEmploymentDeltaThousands: number;
  growthRateAnnualPercent: number;
  emergingRoles: string[];
  decliningRoles: string[];
  driverOfChange: 'green_transition' | 'technological_automation' | 'demographic_aging' | 'supply_chain_reshoring';
  confidenceIntervalPercent: [number, number]; // e.g. [-1.2%, +4.8%]
  methodologyDescription: string;
}

export interface GreenJobRecord {
  subsector: 'renewable_energy_deployment' | 'ecosystem_restoration' | 'circular_materials' | 'energy_efficiency_retrofit' | 'sustainable_agriculture' | 'wildlife_conservation';
  countryCode: string;
  currentWorkforceCount: number;
  projectedWorkforceCount2030: number;
  medianAnnualWageUsdEquivalent: number;
  genderInclusionRatioPercent: number; // Share of women in technical roles
  unionOrLabourStandardsProtectionPercent: number;
  accreditedCertifications: string[];
}

export interface FairEmploymentRecord {
  countryCode: string;
  sectorName: string;
  collectiveBargainingCoveragePercent: number;
  occupationalFatalInjuriesPer100kWorkers: number;
  genderWageGapPercent: number;
  statutoryMinimumWageUsdMonthly: number;
  livingWageBenchmarkUsdMonthly: number;
  livingWageCoverageRatio: number; // Minimum / Living wage
  socialSecurityEnrolmentRatePercent: number;
  regulatoryEnforcementCapacity: 'robust_inspections' | 'moderate' | 'underfunded_weak';
}

// ============================================================================
// SEGMENT 13: EDUCATION INTELLIGENCE TYPES
// ============================================================================

export interface EducationalAccessRecord {
  countryCode: string;
  regionName: string;
  reportingYear: number;
  primaryNetEnrolmentRatePercent: number;
  lowerSecondaryNetEnrolmentPercent: number;
  upperSecondaryGrossEnrolmentPercent: number;
  tertiaryGrossEnrolmentPercent: number;
  vocationalTrainingSharePercent: number;
  outOfSchoolChildrenThousands: number;
  ruralToUrbanEnrolmentRatio: number; // 1.0 = parity
  genderParityIndexEnrolment: number; // 1.0 = equal access
  householdEducationCostShareOfIncomePercent: number;
  publicSpendingShareOfGdpPercent: number;
  dataAttribution: string;
}

export interface EducationInfrastructureRecord {
  institutionId: string;
  institutionName: string;
  institutionType: 'primary_school' | 'secondary_school' | 'vocational_technical_college' | 'university' | 'community_learning_hub';
  countryCode: string;
  location: GeoPoint;
  pupilToQualifiedTeacherRatio: number;
  electricityAccess: boolean;
  cleanDrinkingWaterAvailable: boolean;
  accessibleToPersonsWithDisabilities: boolean;
  highSpeedInternetConnectivity: boolean;
  computerLaboratoryAvailable: boolean;
  disasterResilientStructure: boolean;
  sanitationFacilitiesSexSegregated: boolean;
}

export interface LearningAssessmentRecord {
  assessmentCode: string; // e.g. "PISA_READING", "TIMSS_MATH", "EGRA_LITERACY"
  standardName: string;
  countryCode: string;
  administrationYear: number;
  targetGradeOrAgeCohort: string;
  meanScaleScore: number;
  benchmarkLowPerformanceThreshold: number;
  studentsBelowBasicProficiencyPercent: number; // Critical learning poverty metric
  socioeconomicScoreGradientSlope: number; // Equity indicator
  testingMethodologyPreserved: string;
  independentAuditAgency: string;
}

export interface AccessibleLearningPathRecord {
  pathwayId: string;
  curriculumTitle: string;
  subjectDomain: 'ecological_literacy' | 'data_science_ai' | 'renewable_energy_installation' | 'regenerative_agriculture' | 'community_health_worker';
  pedagogicalModality: 'offline_capable_interactive' | 'multilingual_audio_first' | 'low_bandwidth_text' | 'screen_reader_optimised' | 'hands_on_practical';
  availableLanguages: string[];
  bandwidthRequirementKbps: number; // E.g. < 50 kbps for rural edge delivery
  estimatedStudyHours: number;
  openEducationalResourceLicense: string;
  zeroStudentSurveillanceGuaranteed: boolean; // Privacy compliance
}

export interface VerifiedCredentialRecord {
  credentialSchemaId: string;
  qualificationTitle: string;
  issuingAuthority: string;
  countryCode: string;
  frameworkLevel: 'EQF_Level_4' | 'EQF_Level_6' | 'National_Vocational_Cert' | 'Global_Professional_Charter';
  competencyStandardAligned: string;
  practicalFieldAssessmentIncluded: boolean; // Invariant: credentials alone != current practical skills
  expirationOrRenewalCadenceYears: number;
  cryptographicSignatureAlgorithm: string;
}

export interface EducationToEmploymentPathway {
  pathwayId: string;
  educationalTrack: string;
  targetISCOOccupationCode: string;
  targetJobTitle: string;
  graduatePlacementRatePercent: number; // Within 6 months of completion
  medianStartingSalaryUsd: number;
  curriculumIndustryReviewFrequencyMonths: number;
  workBasedApprenticeshipIntegrated: boolean;
  greenSkillsModuleIntegrated: boolean;
}

// ============================================================================
// SEGMENT 14: INTERDEPENDENCY & KNOWLEDGE GRAPH TYPES
// ============================================================================

export type GraphNodeType =
  | 'geographic_entity'
  | 'water_resource'
  | 'food_system'
  | 'energy_infrastructure'
  | 'healthcare_system'
  | 'climate_hazard'
  | 'habitat_ecosystem'
  | 'material_stream'
  | 'waste_stream'
  | 'employment_sector'
  | 'educational_institution'
  | 'animal_species'
  | 'institution_governance'
  | 'indicator_metric'
  | 'intervention_project'
  | 'risk_driver';

export type GraphRelationshipType =
  | 'spatial_containment'
  | 'resource_dependency'
  | 'environmental_interaction'
  | 'infrastructure_dependency'
  | 'economic_input_output'
  | 'ecological_trophic_web'
  | 'statistical_association'
  | 'established_causal_mechanism'
  | 'hypothesised_dependency'
  | 'model_generated_projection'
  | 'institutional_mandate'
  | 'intervention_mitigation_target';

export type EvidenceClassification =
  | 'ESTABLISHED_CAUSAL_LAW'       // Proven via rigorous scientific peer review, experimental verification
  | 'EMPIRICAL_STATISTICAL_CORRELATION' // Strong r/p-value but unproven causal mechanism
  | 'OBSERVED_DIRECT_MEASUREMENT' // Directly instrumented physical flow
  | 'HYPOTHESISED_DEPENDENCY'     // Expert domain hypothesis requiring validation
  | 'MODEL_SIMULATED_PROJECTION'; // Computational projection under scenario assumptions

export interface KnowledgeGraphNode {
  id: string;
  label: string;
  nodeType: GraphNodeType;
  pillar: IkosaPillar | 'governance' | 'cross_pillar';
  countryCodes: string[];
  properties: Record<string, string | number | boolean>;
  confidenceScore: number; // 0 to 1.0
  validationStatus: 'verified' | 'provisional' | 'under_review';
  lastUpdated: string;
  provenanceHash: string;
}

export interface KnowledgeGraphEdge {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  relationshipType: GraphRelationshipType;
  evidenceClassification: EvidenceClassification;
  weight: number; // 0 to 1.0 representing strength or coupling intensity
  isDirectional: boolean;
  datasetReferenceId: string;
  sourceAttribution: string;
  uncertaintyMargin: number; // e.g. 0.05
  geographicScope: string;
  temporalValidity: string;
  createdAt: string;
  peerReviewedLiteratureDoi?: string;
}

export interface GraphQueryFilter {
  pillar?: IkosaPillar;
  nodeType?: GraphNodeType;
  relationshipType?: GraphRelationshipType;
  evidenceClassification?: EvidenceClassification;
  countryCode?: string;
  maxHops?: number; // 1 to 4
  minConfidence?: number;
  limit?: number;
}

export interface GraphTraversalPath {
  startNode: KnowledgeGraphNode;
  endNode: KnowledgeGraphNode;
  nodes: KnowledgeGraphNode[];
  edges: KnowledgeGraphEdge[];
  cumulativeConfidence: number;
  weakestLinkEvidence: EvidenceClassification;
  totalHops: number;
}

export interface ImpactChainSimulation {
  triggerEvent: string;
  initialNodeId: string;
  simulatedSteps: {
    hopNumber: number;
    affectedNode: KnowledgeGraphNode;
    mechanismEdge: KnowledgeGraphEdge;
    propagatedImpactSummary: string;
    certaintyClassification: EvidenceClassification;
    crossPillarTransition: string; // e.g. "climate -> water -> agriculture -> employment"
  }[];
  mitigationInterventionIds: string[];
}

// ============================================================================
// SEGMENT 15: PREDICTIVE INTELLIGENCE TYPES
// ============================================================================

export type AnalyticalTaskType =
  | 'time_series_forecasting'
  | 'regression'
  | 'classification'
  | 'anomaly_detection'
  | 'risk_estimation'
  | 'change_point_detection';

export type ModelAlgorithmType =
  | 'naive_persistence'
  | 'seasonal_naive'
  | 'linear_drift'
  | 'ols_multivariate_regression'
  | 'arima_exponential_smoothing'
  | 'gradient_boosted_surrogate'
  | 'markov_regime_switching';

export interface PredictiveModelMetadata {
  modelId: string;
  modelName: string;
  algorithmType: ModelAlgorithmType;
  version: string;
  supportedTask: AnalyticalTaskType;
  pillar: IkosaPillar;
  targetVariable: string;
  targetUnit: string;
  minimumObservationsRequired: number; // INVARIANT: Refuse forecast if n < min
  inputFeatureSchema: { featureName: string; dataType: 'number' | 'string' | 'boolean'; description: string }[];
  trainingDataReferences: string[];
  validationStatus: 'scientifically_validated' | 'provisional_experimental' | 'retired';
  knownLimitationsAndAssumptions: string[];
  biasFairnessAuditSummary: string;
  lastRetrainedTimestamp: string;
}

export interface ModelEvaluationMetrics {
  meanAbsoluteError?: number;      // MAE
  rootMeanSquaredError?: number;    // RMSE
  meanAbsolutePercentageError?: number; // MAPE (only when denom != 0)
  meanAbsoluteScaledError?: number; // MASE vs naive baseline
  rSquared?: number;                // R²
  classificationPrecision?: number;
  classificationRecall?: number;
  classificationF1?: number;
  rocAuc?: number;
  validationMethodology: 'rolling_origin_cross_validation' | 'temporal_holdout_split' | 'stratified_k_fold';
  testSetSampleSize: number;
}

export interface HistoricalObservationPoint {
  timestamp: string; // ISO 8601 or Year-Period
  value: number;
  isInterpolated?: boolean;
}

export interface ForecastRequest {
  modelId: string;
  timeSeriesData: HistoricalObservationPoint[];
  forecastHorizonSteps: number; // e.g. 5 steps
  seasonalityPeriod?: number;   // e.g. 4 for quarterly, 12 for monthly
  scenarioConditions?: Record<string, number>; // e.g. { warming_celsius: 1.5 }
}

export interface ForecastDataPoint {
  stepIndex: number;
  projectedPeriod: string;
  pointEstimate: number;
  lowerConfidenceBound80: number; // 80% interval
  upperConfidenceBound80: number;
  lowerPredictionBound95: number; // 95% interval
  upperPredictionBound95: number;
  uncertaintyBandWidth: number;
}

export interface ForecastResult {
  executionId: string;
  modelId: string;
  modelVersion: string;
  status: 'completed_valid' | 'rejected_insufficient_sample' | 'rejected_data_leakage_risk' | 'warning_high_variance';
  rejectionReason?: string;
  baselineComparison: {
    baselineAlgorithm: 'naive_persistence';
    modelMseImprovementPercent: number; // E.g. +24.5% better than naive
  };
  forecastSeries: ForecastDataPoint[];
  evaluationMetrics: ModelEvaluationMetrics;
  dataDriftDetected: boolean;
  driftPValue?: number;
  provenanceHash: string;
  caveatNotes: string;
}

// ============================================================================
// BATCH 3 CROSS-PILLAR COMPREHENSIVE INTEGRATION
// ============================================================================

export interface Batch3CrossPillarSynergy {
  id: string;
  title: string;
  sourceSegment: 'segment11' | 'segment12' | 'segment13' | 'segment14' | 'segment15';
  interconnectedPillars: IkosaPillar[];
  couplingMechanism: string;
  quantifiedLeverageRatio: string;
  policyOrInterventionRecommendation: string;
  scientificAttribution: string;
  realWorldValidationLocation: string;
}
