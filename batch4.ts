/**
 * IKOSA — Batch 4: Final Architectural Batch (Segments 16–20)
 * Global Scenario Intelligence, Intervention Optimisation, Animal Life,
 * Earth Regeneration, and Accountability Infrastructure.
 * 
 * Strict Global Invariants:
 * - Truly international: ISO 3166-1, multi-continent, non-political biophysical basins.
 * - Anti-authoritarian & ethical: zero autonomous allocation of public funds or accusations of fraud.
 * - Epistemological honesty: scenarios are illustrative decision-support projections, NOT certain predictions.
 * - Animal life recognition: animals are sentient living beings with independent welfare requirements.
 * - Three-dimensional regeneration: damage prevented, damage repaired, and ecological improvement are tracked separately.
 * - Financial accountability: full traceable lifecycle from funding allocation to measured on-the-ground outcomes.
 */

import { IkosaPillar, UserRole } from './intelligence';
import { GeoPoint } from './batch1';
import { EvidenceClassification } from './batch3';

// ============================================================================
// SEGMENT 16: SCENARIO INTELLIGENCE TYPES
// ============================================================================

export type ScenarioCategory =
  | 'severe_drought'
  | 'flooding'
  | 'extreme_heatwave'
  | 'food_supply_disruption'
  | 'energy_shortage'
  | 'infectious_disease_outbreak'
  | 'wildfire'
  | 'water_contamination'
  | 'ecosystem_degradation'
  | 'employment_disruption';

export type GeographicScopeLevel =
  | 'global'
  | 'continental'
  | 'national'
  | 'first_admin_level'
  | 'second_admin_level'
  | 'local_community'
  | 'site_level'
  | 'environmental_region';

export interface ScenarioParameterDefinition {
  scenarioId: string;
  category: ScenarioCategory;
  title: string;
  description: string;
  geographicScopeLevel: GeographicScopeLevel;
  targetRegionId: string;
  targetRegionName: string;
  countryCodes: string[];
  severityLevel: 'moderate' | 'severe' | 'extreme' | 'catastrophic';
  durationMonths: number;
  temporalHorizonYears: number; // e.g. 1 to 10 years
  startingConditionsSummary: string;
  affectedPopulationEstimate: number;
  affectedInfrastructureCount: number;
  criticalEcosystemHectares: number;
  affectedAnimalPopulationsDescription: string;
  keyVulnerabilityIndicators: { indicatorName: string; baselineValue: number; projectedImpactValue: number; unit: string }[];
  modelDependencies: string[];
  dataSources: string[];
  uncertaintyRating: 'low' | 'moderate' | 'high' | 'severe_data_scarcity';
  executionTimestamp: string;
}

export interface CrossPillarCascadeStep {
  pillar: IkosaPillar | 'animal_life' | 'earth_regeneration';
  impactSummary: string;
  severityScore: number; // 0 to 100
  evidenceStatus: EvidenceClassification;
  quantifiedMetric: string;
  mitigationOpportunity: string;
}

export interface ScenarioSimulationResult {
  simulationId: string;
  scenarioId: string;
  executedAt: string;
  status: 'completed_valid' | 'rejected_insufficient_data';
  rejectionReason?: string;
  baselineComparison: {
    baselineGdpImpactPercent: number;
    baselineDisplacedPersons: number;
    baselineWaterDeficitMillionM3: number;
  };
  scenarioA_Outcome: {
    name: string;
    description: string;
    humanWellbeingScoreDelta: number;
    economicLossUsdMillions: number;
    ecologicalStressIndex: number;
  };
  scenarioB_Outcome: {
    name: string;
    description: string;
    humanWellbeingScoreDelta: number;
    economicLossUsdMillions: number;
    ecologicalStressIndex: number;
  };
  cascadeTrace: CrossPillarCascadeStep[];
  sensitivityAnalysis: { parameter: string; varianceFactor: number; sensitivityImpact: 'low' | 'medium' | 'high' }[];
  limitations: string[];
}

// ============================================================================
// SEGMENT 17: INTERVENTION & OPTIMISATION INTELLIGENCE TYPES
// ============================================================================

export type InterventionDomain =
  | 'water'
  | 'food'
  | 'energy'
  | 'health'
  | 'climate'
  | 'habitat'
  | 'circular'
  | 'employment'
  | 'education'
  | 'animal_life'
  | 'earth_regeneration';

export interface InterventionDefinition {
  interventionId: string;
  title: string;
  domain: InterventionDomain;
  targetProblem: string;
  geographicScope: string;
  targetCountryCodes: string[];
  implementationRequirements: string[];
  estimatedCostUsd: number;
  priceYear: number;
  originalCurrency: string;
  fundingSourceMetadata: string;
  implementationDurationMonths: number;
  feasibilityScore: number; // 0 to 100
  expectedOutputs: string[];
  expectedHumanWellbeingOutcomes: string[];
  expectedAnimalWelfareImplications: string[];
  expectedPlanetaryImplications: string[];
  nonNegotiableRightsGuaranteed: boolean; // Privacy, indigenous rights, safety
  tradeOffSummary: string;
  responsibleInstitution: string;
  evidenceQualityGrade: 'Tier1_RCT_Empirical' | 'Tier2_QuasiExperimental' | 'Tier3_PilotStudy' | 'Tier4_TheoreticalModel';
  humanApprovalStatus: 'pending_human_review' | 'approved_by_authorized_body' | 'rejected_by_human_oversight';
}

export interface MultiObjectiveComparison {
  paretoOptionId: string;
  interventionId: string;
  title: string;
  humanWellbeingScore: number; // 0 to 100
  animalWellbeingScore: number; // 0 to 100
  planetaryImpactScore: number; // 0 to 100
  financialCostEfficiency: number; // 0 to 100
  implementationFeasibility: number; // 0 to 100
  exposedTradeOffs: string[];
}

// ============================================================================
// SEGMENT 18: ANIMAL LIFE INTELLIGENCE TYPES
// ============================================================================

export type AnimalLifeCategory =
  | 'companion_animals'
  | 'livestock'
  | 'wildlife'
  | 'aquatic_animals'
  | 'endangered_species'
  | 'migratory_species'
  | 'disaster_affected_animals';

export interface AnimalPopulationRecord {
  recordId: string;
  speciesCommonName: string;
  scientificTaxon: string;
  category: AnimalLifeCategory;
  iucnRedListStatus: 'least_concern' | 'near_threatened' | 'vulnerable' | 'endangered' | 'critically_endangered';
  countryCodes: string[];
  geographicHabitatRegion: string;
  populationEstimate: number;
  populationTrend: 'increasing' | 'stable' | 'decreasing' | 'uncertain';
  veterinaryAccessKilometers: number;
  diseaseOutbreakAlertsActive: boolean;
  humanWildlifeConflictIncidentsAnnual: number;
  sensitiveLocationProtected: boolean; // Location obfuscated if endangered
  dataAttribution: string;
}

export interface AnimalWelfareAssessment {
  assessmentId: string;
  category: AnimalLifeCategory;
  subjectDescription: string;
  countryCode: string;
  nutritionScore: number; // 0 to 100
  hydrationScore: number; // 0 to 100
  shelterLivingConditionsScore: number; // 0 to 100
  injuryDiseasePrevalenceScore: number; // 0 to 100 (higher = healthier)
  behaviouralFreedomScore: number; // 0 to 100
  veterinaryTreatmentAvailability: 'immediate' | 'delayed_rural' | 'absent';
  disasterProtectionPreparedness: 'adequate' | 'moderate' | 'severely_lacking';
  independentWelfareAuditGrade: 'Grade_A_Exemplary' | 'Grade_B_Acceptable' | 'Grade_C_Poor' | 'Grade_D_Severe_Distress';
}

// ============================================================================
// SEGMENT 19: EARTH REGENERATION INTELLIGENCE TYPES
// ============================================================================

export type EcosystemRegenerationType =
  | 'river_watershed'
  | 'groundwater_aquifer'
  | 'wetland_mangrove'
  | 'native_forest'
  | 'soil_microbiome'
  | 'coral_reef'
  | 'seagrass_meadow';

export interface EcologicalRestorationProject {
  projectId: string;
  title: string;
  ecosystemType: EcosystemRegenerationType;
  countryCode: string;
  biophysicalBasinId: string;
  targetHectares: number;
  baselineDegradationScore: number; // 0 to 100 (100 = completely destroyed)
  restorationInterventionDescription: string;
  responsibleOrganisation: string;
  fundingBudgetUsd: number;
  commencementYear: number;
  monitoredDurationYears: number;
  // Three-Dimensional Measurement Framework
  damagePreventedMetrics: { metric: string; measuredValue: number; unit: string };
  damageRepairedMetrics: { metric: string; measuredValue: number; unit: string };
  ecologicalImprovementMetrics: { metric: string; measuredValue: number; unit: string };
  nativeSpeciesSurvivalRatePercent: number; // Strict check: not just planting trees
  longitudinalMonitoringConfirmed: boolean;
  independentEcologicalVerification: boolean;
  knownEcologicalLimitations: string[];
}

// ============================================================================
// SEGMENT 20: ACCOUNTABILITY & IMPACT INTELLIGENCE TYPES
// ============================================================================

export interface CommunityReport {
  reportId: string;
  submissionChannel: 'web' | 'mobile_app' | 'sms_gateway' | 'voice_workflow' | 'assisted_community_hub';
  countryCode: string;
  districtOrLocality: string;
  issueCategory: 'water_leakage_or_pollution' | 'illegal_deforestation' | 'animal_cruelty_or_strays' | 'public_facility_failure' | 'procurement_anomaly';
  evidenceDetails: string;
  reporterConfidentialityGuaranteed: boolean; // Anti-retaliation
  submittedTimestamp: string;
  verificationStatus: 'received' | 'triaged' | 'independently_verified' | 'action_taken' | 'closed';
  assignedAuthority: string;
  communityFeedbackRating: number | null; // 1 to 5 stars once resolved
}

export interface FinancialTraceabilityChain {
  transactionId: string;
  sourceFundingInstitution: string;
  approvedBudgetUsd: number;
  allocatedAmountUsd: number;
  recipientOrganisation: string;
  projectContractId: string;
  procurementTenderDetails: string;
  paymentDisbursedUsd: number;
  goodsOrServicesDeliveryConfirmed: boolean;
  independentInspectorSignOff: boolean;
  outcomeVerificationStatus: 'verified_on_the_ground' | 'pending_field_audit' | 'flagged_for_review';
  cryptographicAuditHash: string;
  anomalyFlag: boolean;
  anomalyReason?: string; // Anomaly is NOT proof of corruption
}

export interface FiveDimensionalImpactScore {
  evaluationId: string;
  interventionTitle: string;
  humanWellbeingScore: number; // 0 to 100
  animalWellbeingScore: number; // 0 to 100
  planetaryWellbeingScore: number; // 0 to 100
  financialIntegrityScore: number; // 0 to 100
  rightsAndAccountabilityScore: number; // 0 to 100
  activitySummary: string;
  directOutputsDelivered: string;
  measurableOutcomesAchieved: string;
  longTermImpactObserved: string;
  explicitTradeOffNotes: string;
  independentAuditAgency: string;
}

export interface FailedInterventionRecord {
  failureId: string;
  interventionTitle: string;
  location: string;
  budgetExpendedUsd: number;
  statedObjective: string;
  failureRootCause: 'unanticipated_hydrological_stress' | 'lack_of_community_ownership' | 'inappropriate_species_selection' | 'contractor_abandonment';
  documentedLessonsLearned: string;
  correctiveActionsTaken: string;
}
