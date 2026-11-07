/**
 * IKOSA — Batch 2: Global Human Needs, Essential Infrastructure & Environmental Intelligence
 * Type System & Data Contracts for Segments 06, 07, 08, 09, and 10.
 * 
 * Strict Global Standards: ISO 3166-1, SI metrics, non-political biophysical basins,
 * 5-tier privacy governance, scientific reproducibility, and genuine cross-pillar integration.
 */

import { IkosaPillar } from './intelligence';
import { GeoPoint } from './batch1';

// ============================================================================
// SEGMENT 06: FOOD INTELLIGENCE TYPES
// ============================================================================

export interface FoodSecurityRecord {
  regionId: string;
  regionName: string;
  countryCode: string; // ISO 3166-1 alpha-3
  timestamp: string;
  undernourishmentPrevalencePercent: number; // FAO PoU indicator
  moderateOrSevereInsecurityPercent: number; // FIES indicator
  dietaryDiversityScore: number;            // 1 to 10
  foodAffordabilityIndex: number;           // % of household income spent on basic caloric basket
  caloricAvailabilityKcalPerCapitaDay: number; // e.g. 2,850 kcal
  emergencyFoodAssistanceRequired: boolean;
  priceVolatilityAnomalyPercent: number;    // % deviation from 5-yr seasonal average
  dataAttribution: string;
}

export interface AgriculturalProductionRecord {
  id: string;
  cropName: string;
  countryCode: string;
  adminRegion: string;
  harvestYear: number;
  plantedAreaHectares: number;
  harvestedAreaHectares: number;
  productionMetricTonnes: number;
  yieldKgPerHectare: number;
  irrigationMethod: 'rainfed' | 'surface_canal' | 'drip_subsurface' | 'center_pivot';
  soilOrganicCarbonPercent: number; // Healthy > 2.0%
  nitrogenFertiliserKgPerHa: number;
  pestRiskLevel: 'low' | 'moderate' | 'elevated' | 'severe';
  sustainablePracticeCertified: boolean; // Agroforestry, regenerative till, organic
}

export interface ColdChainLogisticsRecord {
  facilityId: string;
  facilityName: string;
  countryCode: string;
  location: GeoPoint;
  coldStorageCapacityM3: number;
  refrigerationTemperatureCelsius: number;
  postHarvestLossPercent: number; // e.g. 14.2%
  primaryCropManaged: string;
  gridPowerReliabilityPercent: number;
  backupSolarOrGenerator: boolean;
}

export interface LivestockWelfareRecord {
  herdId: string;
  species: 'cattle' | 'sheep_goat' | 'poultry' | 'camelid' | 'aquaculture_finfish';
  countryCode: string;
  adminRegion: string;
  husbandryType: 'pastoral_rotational' | 'silvopastoral' | 'intensive_housed' | 'smallholder_mixed';
  veterinaryAccessDistanceKm: number;
  mortalityRatePercent: number;
  stockingDensityAnimalsPerHa: number;
  zoonoticVaccinationRatePercent: number;
  feedConversionEfficiencyRatio: number;
  welfareAuditGrade: 'Grade_A_Exemplary' | 'Grade_B_Adequate' | 'Grade_C_Substandard' | 'Grade_D_Critical_Noncompliance';
}

export interface FisheriesAquacultureRecord {
  waterBodyId: string;
  waterBodyName: string;
  category: 'marine_pelagic' | 'inland_lake' | 'estuarine_mangrove' | 'recirculating_aquaculture';
  countryCodes: string[];
  annualCatchOrYieldTonnes: number;
  maximumSustainableYieldTonnes: number;
  stockConditionStatus: 'underfished' | 'fully_exploited' | 'overfished' | 'depleted';
  bycatchMitigationEnforced: boolean;
  aquaticEcosystemHealthScore: number; // 0 to 100
}

export interface AlternativeProteinResearchRecord {
  initiativeId: string;
  initiativeName: string;
  technologyCategory: 'plant_based_formulation' | 'precision_fermentation' | 'cultivated_mycoprotein' | 'cellular_tissue_culture';
  developmentStage: 'laboratory_proof_of_concept' | 'pilot_bioreactor' | 'regulatory_approval' | 'commercial_scale';
  waterFootprintReductionPercent: number;
  landFootprintReductionPercent: number;
  lifecycleGhgIntensityKgCO2ePerKg: number;
  leadResearchInstitution: string;
  countryCode: string;
}

// ============================================================================
// SEGMENT 07: ENERGY INTELLIGENCE TYPES
// ============================================================================

export interface EnergyAccessRecord {
  geographicEntityId: string;
  entityName: string;
  countryCode: string;
  ruralOrUrban: 'rural' | 'urban' | 'national_composite';
  electrificationRatePercent: number;
  cleanCookingAccessPercent: number; // Non-solid fuel access
  averageDailySupplyHours: number;    // e.g. 18.5 hours
  unplannedOutagesPerMonth: number;
  energyPovertyExpenditurePercent: number; // Households spending > 10% on energy
  primaryOffGridSolution?: 'solar_home_system' | 'hydro_mini_grid' | 'hybrid_diesel_solar';
}

export interface GenerationFacilityRecord {
  facilityId: string;
  name: string;
  energySource: 'solar_pv' | 'onshore_wind' | 'offshore_wind' | 'hydro_run_of_river' | 'hydro_reservoir' | 'geothermal' | 'biomass' | 'nuclear' | 'fossil_gas' | 'coal';
  countryCode: string;
  coordinates: GeoPoint;
  installedCapacityMw: number;
  actualGenerationAnnualGwh: number;
  capacityFactorPercent: number;
  lifecycleEmissionsGCo2ePerKwh: number;
  waterWithdrawalLitersPerKwh: number;
  status: 'operational' | 'under_construction' | 'modernization' | 'decommissioning';
  commissionYear: number;
}

export interface GridStorageFacilityRecord {
  storageId: string;
  name: string;
  technologyType: 'lithium_iron_phosphate' | 'flow_battery' | 'pumped_hydro' | 'compressed_air' | 'thermal_storage';
  countryCode: string;
  ratedPowerMw: number;
  energyCapacityMwh: number;
  roundTripEfficiencyPercent: number;
  cycleLifeExpectancy: number;
  endOfLifeRecyclingPlanApproved: boolean;
  gridApplication: 'frequency_regulation' | 'peak_shaving' | 'renewable_time_shift' | 'black_start_resilience';
}

export interface GridInfrastructureMetric {
  gridRegion: string;
  countryCode: string;
  transmissionLineLengthKm: number;
  transmissionLossPercent: number; // e.g. 6.4%
  interconnectionCapacityMw: number;
  renewableInfeedCurtailmentPercent: number;
  annualSaidiOutageDurationMinutes: number; // System Average Interruption Duration Index
  gridModernisationScore: number; // 0 to 100
}

export interface EmergingEnergyResearchProject {
  projectId: string;
  name: string;
  technologyType: 'green_hydrogen_electrolysis' | 'small_modular_reactor' | 'perovskite_tandem_solar' | 'deep_geothermal' | 'ocean_tidal_stream';
  technologyReadinessLevel: number; // TRL 1 to 9
  projectedLevelizedCostUsdPerMwh: number;
  leadConsortium: string;
  countryCode: string;
  environmentalSafeguardsValidated: boolean;
}

// ============================================================================
// SEGMENT 08: HEALTH INTELLIGENCE TYPES
// ============================================================================

export interface HealthcareAccessMetric {
  geographicEntityId: string;
  entityName: string;
  countryCode: string;
  physiciansPer10000Population: number;
  nursesAndMidwivesPer10000: number;
  hospitalBedsPer1000Population: number;
  medianTravelTimeMinutesToEmergencyCare: number;
  essentialMedicineStockoutRatePercent: number;
  universalHealthCoverageIndex: number; // 0 to 100 (SDG 3.8.1)
  outOfPocketHealthSpendingPercent: number;
}

export interface PublicHealthIndicatorRecord {
  countryCode: string;
  countryName: string;
  reportingYear: number;
  lifeExpectancyAtBirthYears: number;
  underFiveMortalityRatePer1000LiveBirths: number;
  maternalMortalityRatioPer100000LiveBirths: number;
  dalyLostPer100000Population: number; // Disability-Adjusted Life Years
  routineChildhoodVaccinationCoveragePercent: number; // DTP3 / Measles
  nonCommunicableDiseasePrematureMortalityPercent: number;
  sourceAttribution: string;
}

export interface DiseaseSurveillanceTrendRecord {
  diseaseId: string;
  diseaseName: string;
  diseaseCategory: 'waterborne' | 'vector_borne' | 'respiratory_airborne' | 'zoonotic_spillover' | 'neglected_tropical';
  surveillanceRegion: string;
  countryCode: string;
  observationPeriod: string;
  incidentCasesReported: number;
  baselineHistoricalMedianCases: number;
  anomalyRatio: number; // incident / baseline
  earlyWarningSignalStatus: 'normal_endemic' | 'elevated_monitoring' | 'containment_investigation';
  officialHealthAuthorityConfirmed: boolean; // Invariant: model alert is never declared confirmed without authority
  reportingAuthority: string;
}

export interface EnvironmentalHealthExposureMetric {
  stationId: string;
  stationName: string;
  countryCode: string;
  ambientPm25AnnualMicrogramPerM3: number; // WHO guideline < 5 µg/m³
  extremeHeatDaysAbove38CelsiusCount: number;
  heatRelatedMorbidityIndex: number;
  potableFluorideOrArsenicExposurePopulation: number;
  sanitationRelatedDiseaseBurdenScore: number;
}

export interface VeterinaryZoonoticRecord {
  surveillanceId: string;
  targetPathogen: string; // e.g. "Avian Influenza H5N1", "Anthrax", "Brucellosis", "Rift Valley Fever"
  animalHostSpecies: string;
  countryCode: string;
  region: string;
  activeSurveillanceSamplesTested: number;
  positiveSeroprevalencePercent: number;
  wildlifeBufferDistanceKm: number;
  crossSpeciesSpilloverRisk: 'negligible' | 'low' | 'moderate' | 'high';
  woahWapisCertified: boolean;
}

// ============================================================================
// SEGMENT 09: CLIMATE INTELLIGENCE TYPES
// ============================================================================

export interface ClimateObservationRecord {
  stationId: string;
  stationName: string;
  countryCode: string;
  coordinates: GeoPoint;
  elevationMeters: number;
  timestamp: string;
  surfaceTemperatureCelsius: number;
  surfaceTemperatureAnomalyCelsius: number; // Deviation from 1951-1980 baseline
  precipitationMmMonthly: number;
  relativeHumidityPercent: number;
  seaSurfaceTemperatureCelsius?: number;
  seaLevelAnomalyMillimeters?: number;
  atmosphericCo2Ppm: number;
  atmosphericCh4Ppb: number;
  observationInstrumentType: 'wmo_calibrated_surface_station' | 'argo_oceanic_profiling_float' | 'copernicus_satellite_radiometer';
}

export interface ExtremeWeatherEventRecord {
  eventId: string;
  eventNameOrCode: string;
  eventType: 'heatwave' | 'drought' | 'flash_flood' | 'tropical_cyclone_hurricane' | 'wildfire' | 'extreme_blizzard';
  impactedCountries: string[];
  affectedBasinId?: string;
  startDate: string;
  endDate?: string;
  status: 'ongoing' | 'attenuated' | 'historical_archived';
  hazardSeverityIndex: number; // 1 to 5
  estimatedPopulationExposed: number;
  economicOrInfrastructureDisruptionLevel: 'localised' | 'regional' | 'catastrophic_national';
  climateAttributionLikelihoodRatio: number; // Probabilistic event attribution factor
}

export interface SectoralEmissionsRecord {
  countryCode: string;
  countryName: string;
  reportingYear: number;
  totalGhgEmissionsMtCo2e: number;
  energySectorMtCo2e: number;
  agricultureAndLandUseMtCo2e: number;
  industrialProcessesMtCo2e: number;
  wasteSectorMtCo2e: number;
  perCapitaEmissionsTonnesCo2e: number;
  emissionsIntensityGCo2ePerDollarGdp: number;
  accountingStandard: 'UNFCCC_National_Inventory' | 'IPCC_Tier_1' | 'EDGAR_Scientific_Proxy';
}

export interface ClimateAdaptationProject {
  projectId: string;
  projectName: string;
  interventionType: 'nature_based_coastal_buffer' | 'drought_resilient_agroforestry' | 'urban_sponge_city_catchment' | 'flood_diversion_channel' | 'early_warning_telemetry';
  countryCode: string;
  targetedBiophysicalBasin: string;
  beneficiaryPopulationCount: number;
  implementationStage: 'planning' | 'funded_execution' | 'operational_maintained';
  adaptationEffectivenessScore: number; // 0 to 100
  ecosystemCoBenefitsDescription: string;
}

// ============================================================================
// SEGMENT 10: HABITAT INTELLIGENCE TYPES
// ============================================================================

export interface SettlementHousingMetric {
  settlementId: string;
  settlementName: string;
  countryCode: string;
  entityType: 'megacity' | 'intermediate_city' | 'rural_hub' | 'informal_settlement' | 'indigenous_territory';
  populationDensityPerKm2: number;
  informalSettlementPopulationPercent: number;
  housingOvercrowdingRatePercent: number;
  solidWasteCollectionCoveragePercent: number;
  pipedWaterDirectConnectionPercent: number;
  pavedRoadAccessPercent: number;
  urbanHeatIslandPeakDifferentialCelsius: number;
}

export interface CriticalUrbanInfrastructureMetric {
  facilityId: string;
  facilityName: string;
  countryCode: string;
  facilityCategory: 'transport_corridor' | 'bridge_crossing' | 'solid_waste_recovery' | 'flood_barrier_seawall' | 'central_wholesale_market';
  coordinates: GeoPoint;
  assetConditionRating: 'good' | 'fair' | 'poor' | 'critical';
  replacementValueUsdMillions: number;
  climateExposureVulnerability: 'low' | 'moderate' | 'severe' | 'acute';
  servicedDailyThroughput: string;
}

export interface NaturalHabitatEcosystemRecord {
  habitatId: string;
  habitatName: string;
  biomeCategory: 'tropical_rainforest' | 'boreal_coniferous' | 'temperate_grassland' | 'mangrove_wetland' | 'coastal_coral_reef' | 'montane_cloud_forest';
  riparianOrJurisdictionCountries: string[];
  totalExtentAreaKm2: number;
  canopyOrCoverIntactnessPercent: number;
  annualDeforestationOrLossRatePercent: number;
  protectedAreaDesignationStatus: 'strict_nature_reserve' | 'national_park' | 'community_conservancy' | 'unprotected';
  keystoneSpeciesSustained: string[];
}

export interface WildlifeCorridorConnectivityRecord {
  corridorId: string;
  corridorName: string;
  spanningCountries: string[];
  ecologicalAnchorProtectedAreas: string[];
  linearLengthKm: number;
  minimumWidthMeters: number;
  structuralFragmentationBarriers: string[]; // e.g. ["Four-lane highway", "Fenced agricultural estate"]
  wildlifeMovementFrequencyObservationsPerYear: number;
  ecologicalConnectivityHealthScore: number; // 0 to 100
  interventionRequired: string;
}

export interface EcologicalRestorationProjectRecord {
  projectId: string;
  projectName: string;
  ecosystemTarget: 'wetland_hydrology' | 'reforestation_native_canopy' | 'coral_reef_nursery' | 'grassland_revegetation' | 'mangrove_sediment_stabilisation';
  countryCode: string;
  biophysicalBasinId: string;
  targetRestorationHectares: number;
  activeHectaresUnderRestoration: number;
  seedlingSurvivalOrRecoveryRatePercent: number;
  yearsUnderActiveRegeneration: number;
  communityLedStewardship: boolean;
  monitoredEcologicalOutcomeGrade: 'Early_Establishment' | 'Measurable_Canopy_Recovery' | 'Biodiversity_Reestablished';
}

// ============================================================================
// BATCH 2 CROSS-PILLAR SHARED INTEGRATION TYPES
// ============================================================================

export interface Batch2CrossPillarSynergy {
  sourceSegment: '06_food' | '07_energy' | '08_health' | '09_climate' | '10_habitat';
  targetPillar: IkosaPillar | 'animal_life' | 'earth_regeneration' | 'water';
  metricTitle: string;
  empiricalNexusObservation: string;
  quantitativeSynergyDataPoint: string;
  policyOrTechnologicalIntervention: string;
}
