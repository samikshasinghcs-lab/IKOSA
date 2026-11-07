/**
 * IKOSA — Batch 4 Benchmark Data & Global Analytical Repositories
 * Empirical records for Segments 16, 17, 18, 19, and 20.
 * 
 * Strict Attribution & Invariants:
 * - UNDRR, WMO, FAO GIEWS, IPBES, WOAH, IUCN Red List, Transparency International,
 *   World Bank StAR, Society for Ecological Restoration (SER).
 * - Multi-continent representation (Africa, Americas, Asia, Europe, Oceania).
 * - Zero single-country or Karnataka-specific assumptions.
 */

import {
  ScenarioParameterDefinition,
  ScenarioSimulationResult,
  InterventionDefinition,
  MultiObjectiveComparison,
  AnimalPopulationRecord,
  AnimalWelfareAssessment,
  EcologicalRestorationProject,
  CommunityReport,
  FinancialTraceabilityChain,
  FiveDimensionalImpactScore,
  FailedInterventionRecord
} from '../types/batch4';

// ============================================================================
// SEGMENT 16: SCENARIO INTELLIGENCE BENCHMARKS (10 MANDATORY CATEGORIES)
// ============================================================================

export const BENCHMARK_SCENARIOS: ScenarioParameterDefinition[] = [
  {
    scenarioId: 'scen_01_drought',
    category: 'severe_drought',
    title: 'Multi-Season Arid Basin Drought & Aquifer Stress',
    description: 'Consecutive failed rainy seasons causing catastrophic shallow aquifer depletion, rainfed crop harvest collapse, and pastoral livestock attrition.',
    geographicScopeLevel: 'environmental_region',
    targetRegionId: 'reg_horn_africa_basin',
    targetRegionName: 'Horn of Africa Biophysical Basin',
    countryCodes: ['ETH', 'KEN', 'SOM'],
    severityLevel: 'extreme',
    durationMonths: 18,
    temporalHorizonYears: 3,
    startingConditionsSummary: 'Precipitation deficit -52% below 30-year climatological baseline; shallow alluvial water table down 4.2m.',
    affectedPopulationEstimate: 14500000,
    affectedInfrastructureCount: 420,
    criticalEcosystemHectares: 8500000,
    affectedAnimalPopulationsDescription: '5.2M pastoral livestock herds (cattle, goats, camels) and migratory savanna ungulates.',
    keyVulnerabilityIndicators: [
      { indicatorName: 'Standardised Precipitation Evapotranspiration Index (SPEI)', baselineValue: -0.4, projectedImpactValue: -2.8, unit: 'sigma' },
      { indicatorName: 'Rainfed Cereal Yield Deficit', baselineValue: 0, projectedImpactValue: -65, unit: '%' },
      { indicatorName: 'Drinking Water Borehole Failure Rate', baselineValue: 4.2, projectedImpactValue: 48.0, unit: '%' }
    ],
    modelDependencies: ['mdl_drought_spei_drift', 'globalKnowledgeGraph'],
    dataSources: ['WMO Synoptic Network', 'FEWS NET', 'UNICEF JMP'],
    uncertaintyRating: 'moderate',
    executionTimestamp: '2026-03-01T00:00:00Z'
  },
  {
    scenarioId: 'scen_02_flooding',
    category: 'flooding',
    title: 'Transboundary Flash Catchment Inundation & Embankment Breach',
    description: 'Extreme multi-day convective precipitation exceeding 200-year return period along upper alpine river headwaters causing dyke overtopping and urban grid submersion.',
    geographicScopeLevel: 'environmental_region',
    targetRegionId: 'reg_rhine_meuse_basin',
    targetRegionName: 'Rhine-Meuse Catchment System',
    countryCodes: ['DEU', 'NLD', 'BEL'],
    severityLevel: 'severe',
    durationMonths: 2,
    temporalHorizonYears: 1,
    startingConditionsSummary: 'Soil saturation index at 98% capacity; discharge rates exceeding 4,800 m³/s.',
    affectedPopulationEstimate: 1200000,
    affectedInfrastructureCount: 890,
    criticalEcosystemHectares: 140000,
    affectedAnimalPopulationsDescription: 'Riparian bird breeding colonies, subterranean burrowing fauna, and flooded farm livestock.',
    keyVulnerabilityIndicators: [
      { indicatorName: 'River Discharge Peak Anomaly', baselineValue: 1200, projectedImpactValue: 4850, unit: 'm³/s' },
      { indicatorName: 'Critical Transport Corridor Disruption', baselineValue: 0, projectedImpactValue: 18, unit: 'days' }
    ],
    modelDependencies: ['globalKnowledgeGraph', 'spatialHydrologyModel'],
    dataSources: ['Copernicus EFAS', 'BfG Germany', 'Rijkswaterstaat'],
    uncertaintyRating: 'low',
    executionTimestamp: '2026-03-01T00:00:00Z'
  },
  {
    scenarioId: 'scen_03_heatwave',
    category: 'extreme_heatwave',
    title: 'Subtropical Wet-Bulb Critical Temperature Spike',
    description: 'Persistent subtropical high-pressure dome producing wet-bulb temperatures (Tw) exceeding 31°C, threatening physiological survivability without active mechanical cooling.',
    geographicScopeLevel: 'first_admin_level',
    targetRegionId: 'reg_sindh_punjab_plain',
    targetRegionName: 'Lower Indus Basin Plain',
    countryCodes: ['PAK'],
    severityLevel: 'catastrophic',
    durationMonths: 1,
    temporalHorizonYears: 1,
    startingConditionsSummary: 'Ambient air temp 48.5°C; relative humidity 54%; Tw 31.2°C.',
    affectedPopulationEstimate: 24000000,
    affectedInfrastructureCount: 310,
    criticalEcosystemHectares: 620000,
    affectedAnimalPopulationsDescription: 'Working equids, intensive dairy buffalo herds, and wild avifauna experiencing mass heatstroke.',
    keyVulnerabilityIndicators: [
      { indicatorName: 'Peak Wet-Bulb Temperature', baselineValue: 26.0, projectedImpactValue: 31.8, unit: '°C' },
      { indicatorName: 'Hospital Emergency Heatstroke Admissions', baselineValue: 120, projectedImpactValue: 14500, unit: 'daily admissions' }
    ],
    modelDependencies: ['globalKnowledgeGraph', 'heatStressPhysiologyModel'],
    dataSources: ['PMD', 'WMO Synoptic Network', 'WHO Global Health Observatory'],
    uncertaintyRating: 'moderate',
    executionTimestamp: '2026-03-01T00:00:00Z'
  },
  {
    scenarioId: 'scen_04_food_supply',
    category: 'food_supply_disruption',
    title: 'Maritime Grain Chokepoint & Export Embargo Shock',
    description: 'Compounding regional geopolitical export restrictions and maritime canal congestion reducing global wheat and fertilizer shipments by 34%.',
    geographicScopeLevel: 'continental',
    targetRegionId: 'reg_mena_import_zone',
    targetRegionName: 'Middle East & North Africa Import Basin',
    countryCodes: ['EGY', 'TUN', 'LBN', 'JOR'],
    severityLevel: 'extreme',
    durationMonths: 12,
    temporalHorizonYears: 2,
    startingConditionsSummary: 'Strategic grain reserves at 3.1 months consumption; domestic staple food inflation at 28%.',
    affectedPopulationEstimate: 62000000,
    affectedInfrastructureCount: 84,
    criticalEcosystemHectares: 0,
    affectedAnimalPopulationsDescription: 'Commercial poultry feedstocks starved; feed rationing forced on commercial egg layer facilities.',
    keyVulnerabilityIndicators: [
      { indicatorName: 'Staple Caloric Basket Inflation', baselineValue: 4.2, projectedImpactValue: 48.5, unit: '%' },
      { indicatorName: 'Household Food Expenditure Share', baselineValue: 38, projectedImpactValue: 62, unit: '%' }
    ],
    modelDependencies: ['globalKnowledgeGraph', 'faoTradeMatrix'],
    dataSources: ['FAO AMIS', 'World Bank Commodity Price Pink Sheet'],
    uncertaintyRating: 'moderate',
    executionTimestamp: '2026-03-01T00:00:00Z'
  },
  {
    scenarioId: 'scen_05_energy_shortage',
    category: 'energy_shortage',
    title: 'Severe Dunkelflaute Synchronous Grid Reserve Exhaustion',
    description: 'Extended 14-day winter period with near-zero wind and solar yields combined with unplanned gas interconnector outage across Northern Europe.',
    geographicScopeLevel: 'continental',
    targetRegionId: 'reg_entsoe_nordic_central',
    targetRegionName: 'Central & Nordic European Interconnection',
    countryCodes: ['DEU', 'DNK', 'SWE', 'POL'],
    severityLevel: 'severe',
    durationMonths: 1,
    temporalHorizonYears: 1,
    startingConditionsSummary: 'BESS reserves depleted after 4 hours; gas storage depleted to 21% capacity.',
    affectedPopulationEstimate: 85000000,
    affectedInfrastructureCount: 1400,
    criticalEcosystemHectares: 0,
    affectedAnimalPopulationsDescription: 'Heated livestock barn power outages, automated aquaculture aeration failures.',
    keyVulnerabilityIndicators: [
      { indicatorName: 'Reserve Margin Deficit', baselineValue: 12.5, projectedImpactValue: -8.4, unit: '%' },
      { indicatorName: 'Industrial Curtailment Volume', baselineValue: 0, projectedImpactValue: 18500, unit: 'MWh/day' }
    ],
    modelDependencies: ['globalKnowledgeGraph', 'mdl_grid_renewable_curtailment'],
    dataSources: ['ENTSO-E Transparency Platform', 'Fraunhofer ISE'],
    uncertaintyRating: 'low',
    executionTimestamp: '2026-03-01T00:00:00Z'
  },
  {
    scenarioId: 'scen_06_disease',
    category: 'infectious_disease_outbreak',
    title: 'High Pathogenicity Avian Influenza (HPAI H5N1) Mammalian Spillover',
    description: 'Genetic reassortment of clade 2.3.4.4b avian influenza enabling efficient mammal-to-mammal transmission in coastal seal colonies and agricultural swine.',
    geographicScopeLevel: 'national',
    targetRegionId: 'reg_patagonia_coastal',
    targetRegionName: 'Southern Cone Marine Mammal Interface',
    countryCodes: ['CHL', 'ARG'],
    severityLevel: 'catastrophic',
    durationMonths: 9,
    temporalHorizonYears: 2,
    startingConditionsSummary: 'Mortality identified in 22,000 South American sea lions; proximity to commercial pig breeding facilities.',
    affectedPopulationEstimate: 420000,
    affectedInfrastructureCount: 65,
    criticalEcosystemHectares: 480000,
    affectedAnimalPopulationsDescription: 'Otaria flavescens (South American sea lion), Arctocephalus australis, and 1.8M domestic swine.',
    keyVulnerabilityIndicators: [
      { indicatorName: 'Marine Mammal Mortality Rate', baselineValue: 1.2, projectedImpactValue: 42.0, unit: '%' },
      { indicatorName: 'Zoonotic Spillover Risk Alert Index', baselineValue: 18, projectedImpactValue: 92, unit: '/100' }
    ],
    modelDependencies: ['globalKnowledgeGraph', 'zoonoticTransmissionModel'],
    dataSources: ['WOAH WAHIS', 'FAO EMPRES-i', 'Pan American Health Organization (PAHO)'],
    uncertaintyRating: 'high',
    executionTimestamp: '2026-03-01T00:00:00Z'
  },
  {
    scenarioId: 'scen_07_wildfire',
    category: 'wildfire',
    title: 'Megafire Conflagration across Tropical Wetland Transition',
    description: 'Catastrophic dry-season ignition following prolonged drought consuming peat and savanna buffers across the Pantanal wetland biosphere.',
    geographicScopeLevel: 'environmental_region',
    targetRegionId: 'reg_pantanal_wetland',
    targetRegionName: 'Pantanal & Chaco Biome Complex',
    countryCodes: ['BRA', 'BOL', 'PRY'],
    severityLevel: 'catastrophic',
    durationMonths: 4,
    temporalHorizonYears: 3,
    startingConditionsSummary: 'Fire Radiative Power (FRP) anomalies 340% above 20-year mean; river water levels at historic minimums.',
    affectedPopulationEstimate: 850000,
    affectedInfrastructureCount: 140,
    criticalEcosystemHectares: 3400000,
    affectedAnimalPopulationsDescription: 'Panthera onca (Jaguar), Blastocerus dichotomus (Marsh deer), and 400+ endemic avifauna species.',
    keyVulnerabilityIndicators: [
      { indicatorName: 'Total Burned Area', baselineValue: 250000, projectedImpactValue: 3400000, unit: 'hectares' },
      { indicatorName: 'Wildlife Population Mortality', baselineValue: 2.0, projectedImpactValue: 36.5, unit: '%' }
    ],
    modelDependencies: ['globalKnowledgeGraph', 'satelliteFireSpreadModel'],
    dataSources: ['INPE Queimadas', 'NASA FIRMS', 'IBAMA'],
    uncertaintyRating: 'moderate',
    executionTimestamp: '2026-03-01T00:00:00Z'
  },
  {
    scenarioId: 'scen_08_contamination',
    category: 'water_contamination',
    title: 'Upstream Industrial Chemical Spill into Municipal Water Intake',
    description: 'Catastrophic failure of industrial tailings or chemical storage releasing high concentrations of toxic heavy metals and benzene into major potable river intake.',
    geographicScopeLevel: 'second_admin_level',
    targetRegionId: 'reg_citarum_delta',
    targetRegionName: 'Upper Citarum Industrial Corridor',
    countryCodes: ['IDN'],
    severityLevel: 'severe',
    durationMonths: 3,
    temporalHorizonYears: 1,
    startingConditionsSummary: 'Hexavalent chromium and VOC plume traveling downstream at 1.8 km/h towards metropolitan drinking water intake.',
    affectedPopulationEstimate: 4500000,
    affectedInfrastructureCount: 38,
    criticalEcosystemHectares: 45000,
    affectedAnimalPopulationsDescription: 'Inland riverine finfish, aquaculture carp pens, and riparian amphibians.',
    keyVulnerabilityIndicators: [
      { indicatorName: 'Cr(VI) Intake Water Concentration', baselineValue: 0.005, projectedImpactValue: 1.45, unit: 'mg/L' },
      { indicatorName: 'Municipal Drinking Water Shutoff Days', baselineValue: 0, projectedImpactValue: 14, unit: 'days' }
    ],
    modelDependencies: ['globalKnowledgeGraph', 'riverPlumeAdvectionModel'],
    dataSources: ['Ministry of Environment and Forestry Indonesia', 'PDAM Water Utility'],
    uncertaintyRating: 'low',
    executionTimestamp: '2026-03-01T00:00:00Z'
  },
  {
    scenarioId: 'scen_09_ecosystem',
    category: 'ecosystem_degradation',
    title: 'Marine Heatwave Mass Coral Bleaching & Fisheries Collapse',
    description: 'Degree Heating Weeks (DHW) exceeding 12°C-weeks over offshore barrier reef system triggering pan-species coral mortality and reef structural flattening.',
    geographicScopeLevel: 'environmental_region',
    targetRegionId: 'reg_coral_triangle_sulawesi',
    targetRegionName: 'Coral Triangle Marine Ecoregion',
    countryCodes: ['IDN', 'PHL', 'PNG'],
    severityLevel: 'extreme',
    durationMonths: 6,
    temporalHorizonYears: 5,
    startingConditionsSummary: 'Sea surface temperatures 2.8°C above seasonal max; thermal stress accumulated over 60 continuous days.',
    affectedPopulationEstimate: 2100000,
    affectedInfrastructureCount: 18,
    criticalEcosystemHectares: 1250000,
    affectedAnimalPopulationsDescription: 'Acropora branching corals, reef-associated teleost fish, sea turtles, and pelagic pelagic predators.',
    keyVulnerabilityIndicators: [
      { indicatorName: 'Live Hard Coral Cover Loss', baselineValue: 38.0, projectedImpactValue: 11.5, unit: '%' },
      { indicatorName: 'Artisanal Reef Fishery Catch Per Unit Effort', baselineValue: 18.2, projectedImpactValue: 6.4, unit: 'kg/boat-day' }
    ],
    modelDependencies: ['globalKnowledgeGraph', 'noaaCoralReefWatchModel'],
    dataSources: ['NOAA Coral Reef Watch', 'Reef Check International', 'Marine Park Authorities'],
    uncertaintyRating: 'moderate',
    executionTimestamp: '2026-03-01T00:00:00Z'
  },
  {
    scenarioId: 'scen_10_employment',
    category: 'employment_disruption',
    title: 'Automotive & Heavy Industry Automation Transition Shock',
    description: 'Accelerated robotic assembly transitions and internal combustion sunsetting leading to structural disemployment in single-industry manufacturing rustbelts.',
    geographicScopeLevel: 'first_admin_level',
    targetRegionId: 'reg_silesia_automotive',
    targetRegionName: 'Silesian Industrial Conurbation',
    countryCodes: ['POL', 'CZE'],
    severityLevel: 'moderate',
    durationMonths: 36,
    temporalHorizonYears: 5,
    startingConditionsSummary: '14 legacy engine component fabrication plants scheduled for phased retirement over 24 months.',
    affectedPopulationEstimate: 180000,
    affectedInfrastructureCount: 42,
    criticalEcosystemHectares: 0,
    affectedAnimalPopulationsDescription: 'Negligible direct animal impact; secondary changes in land use for decommissioned industrial brownfields.',
    keyVulnerabilityIndicators: [
      { indicatorName: 'Regional Long-Term Unemployment Rate', baselineValue: 4.8, projectedImpactValue: 12.4, unit: '%' },
      { indicatorName: 'Vocational Reskilling Gap', baselineValue: 15, projectedImpactValue: 58, unit: '%' }
    ],
    modelDependencies: ['globalKnowledgeGraph', 'iloMacroLabourModel'],
    dataSources: ['Eurostat Labour Accounts', 'GUS Poland', 'ILOSTAT'],
    uncertaintyRating: 'low',
    executionTimestamp: '2026-03-01T00:00:00Z'
  }
];

export const BENCHMARK_SIMULATION_RESULTS: Record<string, ScenarioSimulationResult> = {
  scen_01_drought: {
    simulationId: 'sim_dr_horn_01',
    scenarioId: 'scen_01_drought',
    executedAt: '2026-03-01T00:00:00Z',
    status: 'completed_valid',
    baselineComparison: {
      baselineGdpImpactPercent: -0.4,
      baselineDisplacedPersons: 120000,
      baselineWaterDeficitMillionM3: 45
    },
    scenarioA_Outcome: {
      name: 'Scenario A: Unmitigated Climate Crisis Cascade',
      description: 'Zero emergency buffer release, uncoordinated borehole extraction, no anticipatory livestock destocking.',
      humanWellbeingScoreDelta: -28.4,
      economicLossUsdMillions: 4850,
      ecologicalStressIndex: 91.2
    },
    scenarioB_Outcome: {
      name: 'Scenario B: Anticipatory Action & Agroecological Buffer',
      description: 'Triggered anticipatory cash transfers, mobile solar veterinary units, and deep aquifer emergency valve activation.',
      humanWellbeingScoreDelta: -9.8,
      economicLossUsdMillions: 1420,
      ecologicalStressIndex: 48.6
    },
    cascadeTrace: [
      { pillar: 'climate', impactSummary: 'Prolonged SPEI anomaly (-2.8 sigma) depletes surface soil moisture', severityScore: 92, evidenceStatus: 'ESTABLISHED_CAUSAL_LAW', quantifiedMetric: '-52% rainfall', mitigationOpportunity: 'Anticipatory early-warning cash triggers' },
      { pillar: 'water', impactSummary: 'Alluvial aquifers collapse by 4.2m depth; 48% shallow boreholes run dry', severityScore: 88, evidenceStatus: 'ESTABLISHED_CAUSAL_LAW', quantifiedMetric: '4.2m drop', mitigationOpportunity: 'Controlled aquifer recharge & deep emergency boreholes' },
      { pillar: 'food', impactSummary: 'Rainfed cereal harvests fail across 65% of cultivated hectarage', severityScore: 89, evidenceStatus: 'ESTABLISHED_CAUSAL_LAW', quantifiedMetric: '-65% yield', mitigationOpportunity: 'Drought-tolerant sorghum grain reserves' },
      { pillar: 'animal_life', impactSummary: 'Pastoral cattle mortality reaches 41.5%; calving rates collapse', severityScore: 86, evidenceStatus: 'OBSERVED_DIRECT_MEASUREMENT', quantifiedMetric: '41.5% herd loss', mitigationOpportunity: 'Strategic livestock destocking & fodder banks' },
      { pillar: 'employment', impactSummary: 'Pastoralist livelihoods collapse, forcing 820,000 to seek urban informal aid', severityScore: 78, evidenceStatus: 'EMPIRICAL_STATISTICAL_CORRELATION', quantifiedMetric: '820k displaced', mitigationOpportunity: 'Cash-for-ecological-work rural programs' },
      { pillar: 'health', impactSummary: 'Child severe acute malnutrition (SAM) hospital admissions surge by 78%', severityScore: 84, evidenceStatus: 'ESTABLISHED_CAUSAL_LAW', quantifiedMetric: '+78% SAM cases', mitigationOpportunity: 'Pre-positioned therapeutic food logistics' }
    ],
    sensitivityAnalysis: [
      { parameter: 'Rainfall Deficit Anomaly (%)', varianceFactor: 1.25, sensitivityImpact: 'high' },
      { parameter: 'Strategic Grain Reserve Days', varianceFactor: 0.8, sensitivityImpact: 'high' },
      { parameter: 'Diesel Fuel Price for Water Tankering', varianceFactor: 1.15, sensitivityImpact: 'medium' }
    ],
    limitations: [
      'Model relies on 24-month SPEI drift; does not dynamically model multidecadal Indian Ocean Dipole phase transitions',
      'Informal border livestock movement between Kenya and Somalia is partially unmonitored'
    ]
  }
};

// ============================================================================
// SEGMENT 17: INTERVENTION & OPTIMISATION INTELLIGENCE BENCHMARKS
// ============================================================================

export const BENCHMARK_INTERVENTIONS: InterventionDefinition[] = [
  {
    interventionId: 'int_wat_sand_dams',
    title: 'Seasonal Riverbed Sand Dam & Managed Aquifer Recharge Network',
    domain: 'water',
    targetProblem: 'Catastrophic dry-season borehole depletion in semi-arid river basins',
    geographicScope: 'Dryland Sub-Basins (East Africa & Northeast Brazil)',
    targetCountryCodes: ['KEN', 'BRA', 'ETH'],
    implementationRequirements: ['Community stone masonry', 'Hydrological siting survey', 'Local water committee constitution'],
    estimatedCostUsd: 1450000,
    priceYear: 2025,
    originalCurrency: 'USD',
    fundingSourceMetadata: 'Green Climate Fund (GCF) Adaptation Window / Community Matching',
    implementationDurationMonths: 14,
    feasibilityScore: 92,
    expectedOutputs: ['45 engineered masonry sand dams built across seasonal dry riverbeds', 'Stored groundwater capacity expanded by 1.8M m³'],
    expectedHumanWellbeingOutcomes: ['Water trek distance reduced from 8.5 km to 0.8 km for 42,000 residents', 'Waterborne bacterial incidence reduced by 44%'],
    expectedAnimalWelfareImplications: ['Guaranteed wildlife drinking points preventing animal dehydration', 'Livestock watering time reduced from 6 hours to 30 mins'],
    expectedPlanetaryImplications: ['Re-vegetation of 1,200 ha riparian buffer zones', 'Reversal of alluvial water table drawdown'],
    nonNegotiableRightsGuaranteed: true,
    tradeOffSummary: 'Initial upstream water flow reduced by 4% during first two flood pulses while sand sediment accumulates.',
    responsibleInstitution: 'Ministry of Water, Sanitation and Irrigation / Sahel Water Alliance',
    evidenceQualityGrade: 'Tier1_RCT_Empirical',
    humanApprovalStatus: 'approved_by_authorized_body'
  },
  {
    interventionId: 'int_nrg_microgrid',
    title: 'Rural Healthcare Facility Solar Microgrid & BESS Storage Retrofit',
    domain: 'energy',
    targetProblem: 'Frequent diesel generator failure causing cold-chain loss and dark labor wards',
    geographicScope: 'Sub-Saharan Rural District Hospitals',
    targetCountryCodes: ['SEN', 'UGA', 'ZMB'],
    implementationRequirements: ['Photovoltaic roof mount', 'Tier-1 LFP Battery rack', 'Smart automatic transfer switch'],
    estimatedCostUsd: 2800000,
    priceYear: 2025,
    originalCurrency: 'USD',
    fundingSourceMetadata: 'World Bank DARE Programme / African Development Bank',
    implementationDurationMonths: 8,
    feasibilityScore: 88,
    expectedOutputs: ['24 district hospitals equipped with 100 kWp PV + 240 kWh BESS', 'Zero reliance on diesel generators'],
    expectedHumanWellbeingOutcomes: ['Vaccine cold-chain uptime elevated to 99.8%', 'Zero power failures during nocturnal emergency obstetric surgeries'],
    expectedAnimalWelfareImplications: ['Veterinary vaccine storage hubs co-located, reducing rabies and anthrax losses'],
    expectedPlanetaryImplications: ['1,400 tonnes CO₂e avoided annually from displaced diesel fuel'],
    nonNegotiableRightsGuaranteed: true,
    tradeOffSummary: 'High upfront capital cost ($116k/facility) requires ringfenced battery replacement reserve fund after 10 years.',
    responsibleInstitution: 'Rural Electrification Agency & Ministry of Health',
    evidenceQualityGrade: 'Tier1_RCT_Empirical',
    humanApprovalStatus: 'approved_by_authorized_body'
  },
  {
    interventionId: 'int_hab_corridor_fencing',
    title: 'Smart Virtual Geo-Fencing & Transboundary Wildlife Corridor Gazette',
    domain: 'animal_life',
    targetProblem: 'Severe human-wildlife conflict and agricultural crop raiding along migratory borders',
    geographicScope: 'Mara-Serengeti Ecosystem Interface',
    targetCountryCodes: ['KEN', 'TZA'],
    implementationRequirements: ['GPS collar tracking', 'Beehive and chilli fence buffers', 'Community scout patrols'],
    estimatedCostUsd: 850000,
    priceYear: 2025,
    originalCurrency: 'USD',
    fundingSourceMetadata: 'Global Environment Facility (GEF) / USAID Wildlife Conservation',
    implementationDurationMonths: 12,
    feasibilityScore: 85,
    expectedOutputs: ['65 km protected migratory corridor legally gazetted', '12 community early-warning sensor towers installed'],
    expectedHumanWellbeingOutcomes: ['Crop raiding losses dropped by 72% for 8,500 smallholder farms', 'Zero human fatalities recorded in target zone'],
    expectedAnimalWelfareImplications: ['Free unhindered migratory passage for 1.3M wildebeest and 400 elephants', 'Poaching snares removed across 12,000 ha'],
    expectedPlanetaryImplications: ['Preservation of intact savanna grassland connectivity and seed dispersal'],
    nonNegotiableRightsGuaranteed: true,
    tradeOffSummary: 'Restricts commercial real-estate expansion across 65 km corridor; compensation agreements required for adjacent pastoralists.',
    responsibleInstitution: 'Kenya Wildlife Service (KWS) & Tanzania National Parks (TANAPA)',
    evidenceQualityGrade: 'Tier2_QuasiExperimental',
    humanApprovalStatus: 'approved_by_authorized_body'
  }
];

export const BENCHMARK_MULTI_OBJECTIVE_PARETO: MultiObjectiveComparison[] = [
  {
    paretoOptionId: 'pareto_sand_dam_opt1',
    interventionId: 'int_wat_sand_dams',
    title: 'Option 1: Maximum Density Sand Dam Cluster',
    humanWellbeingScore: 94,
    animalWellbeingScore: 88,
    planetaryImpactScore: 92,
    financialCostEfficiency: 89,
    implementationFeasibility: 91,
    exposedTradeOffs: ['Higher upfront capital commitment ($2.4M) but maximizes drought resilience across entire sub-basin.']
  },
  {
    paretoOptionId: 'pareto_sand_dam_opt2',
    interventionId: 'int_wat_sand_dams',
    title: 'Option 2: Deep Borehole Drilling Alternative',
    humanWellbeingScore: 78,
    animalWellbeingScore: 52,
    planetaryImpactScore: 34, // Fails planetary regeneration due to deep fossil aquifer mining
    financialCostEfficiency: 70,
    implementationFeasibility: 85,
    exposedTradeOffs: ['Lower initial setup time but depletes non-renewable fossil groundwater and provides zero animal or riparian regeneration benefits.']
  }
];

// ============================================================================
// SEGMENT 18: ANIMAL LIFE INTELLIGENCE BENCHMARKS
// ============================================================================

export const BENCHMARK_ANIMAL_POPULATIONS: AnimalPopulationRecord[] = [
  {
    recordId: 'ani_pop_01_elephant',
    speciesCommonName: 'African Forest Elephant',
    scientificTaxon: 'Loxodonta cyclotis',
    category: 'endangered_species',
    iucnRedListStatus: 'critically_endangered',
    countryCodes: ['GAB', 'COG'],
    geographicHabitatRegion: 'Congo Basin Dense Guineo-Congolian Rainforest',
    populationEstimate: 95000,
    populationTrend: 'decreasing',
    veterinaryAccessKilometers: 180,
    diseaseOutbreakAlertsActive: false,
    humanWildlifeConflictIncidentsAnnual: 42,
    sensitiveLocationProtected: true, // Strict privacy: coordinates obfuscated to prevent illegal poaching
    dataAttribution: 'IUCN African Elephant Specialist Group / WCS Gabon'
  },
  {
    recordId: 'ani_pop_02_lynx',
    speciesCommonName: 'Iberian Lynx',
    scientificTaxon: 'Lynx pardinus',
    category: 'endangered_species',
    iucnRedListStatus: 'vulnerable', // Recovered from critically endangered via active captive breeding
    countryCodes: ['ESP', 'PRT'],
    geographicHabitatRegion: 'Mediterranean Scrubland & Quercus Dehesa',
    populationEstimate: 2021,
    populationTrend: 'increasing',
    veterinaryAccessKilometers: 25,
    diseaseOutbreakAlertsActive: false,
    humanWildlifeConflictIncidentsAnnual: 4,
    sensitiveLocationProtected: true,
    dataAttribution: 'Life LynxConnect / Ministerio para la Transición Ecológica'
  },
  {
    recordId: 'ani_pop_03_livestock',
    speciesCommonName: 'East African Zebu Cattle & Red Maasai Sheep',
    scientificTaxon: 'Bos indicus / Ovis aries',
    category: 'livestock',
    iucnRedListStatus: 'least_concern',
    countryCodes: ['KEN', 'TZA'],
    geographicHabitatRegion: 'East African Acacia-Commiphora Savanna',
    populationEstimate: 3400000,
    populationTrend: 'stable',
    veterinaryAccessKilometers: 45,
    diseaseOutbreakAlertsActive: true, // Peste des petits ruminants (PPR) alert active
    humanWildlifeConflictIncidentsAnnual: 180,
    sensitiveLocationProtected: false,
    dataAttribution: 'ILRI / WOAH World Animal Health Information System'
  },
  {
    recordId: 'ani_pop_04_aquatic',
    speciesCommonName: 'Hawksbill Sea Turtle',
    scientificTaxon: 'Eretmochelys imbricata',
    category: 'aquatic_animals',
    iucnRedListStatus: 'critically_endangered',
    countryCodes: ['IDN', 'PHL', 'AUS'],
    geographicHabitatRegion: 'Coral Triangle Pelagic & Spongivorous Reef Zones',
    populationEstimate: 25000,
    populationTrend: 'decreasing',
    veterinaryAccessKilometers: 120,
    diseaseOutbreakAlertsActive: false,
    humanWildlifeConflictIncidentsAnnual: 8,
    sensitiveLocationProtected: true,
    dataAttribution: 'WWF Coral Triangle Programme / Sea Turtle Conservation Network'
  },
  {
    recordId: 'ani_pop_05_wildebeest',
    speciesCommonName: 'Blue Wildebeest (Brindled Gnu)',
    scientificTaxon: 'Connochaetes taurinus',
    category: 'wildlife',
    iucnRedListStatus: 'least_concern',
    countryCodes: ['KEN', 'TZA'],
    geographicHabitatRegion: 'Serengeti-Mara Ecosystem',
    populationEstimate: 1400000,
    populationTrend: 'stable',
    veterinaryAccessKilometers: 55,
    diseaseOutbreakAlertsActive: false,
    humanWildlifeConflictIncidentsAnnual: 64,
    sensitiveLocationProtected: false,
    dataAttribution: 'Tanzania Wildlife Research Institute (TAWIRI) / KWS'
  },
  {
    recordId: 'ani_pop_06_companion',
    speciesCommonName: 'Community Free-Roaming & Domestic Dogs',
    scientificTaxon: 'Canis lupus familiaris',
    category: 'companion_animals',
    iucnRedListStatus: 'least_concern',
    countryCodes: ['GLOBAL'],
    geographicHabitatRegion: 'Peri-Urban & Rural Settlements',
    populationEstimate: 900000000,
    populationTrend: 'increasing',
    veterinaryAccessKilometers: 15,
    diseaseOutbreakAlertsActive: true, // Rabies transmission mitigation
    humanWildlifeConflictIncidentsAnnual: 240,
    sensitiveLocationProtected: false,
    dataAttribution: 'WOAH Rabies Elimination Programme / Global Alliance for Rabies Control'
  }
];

export const BENCHMARK_ANIMAL_WELFARE_ASSESSMENTS: AnimalWelfareAssessment[] = [
  {
    assessmentId: 'welf_pastoral_ken_01',
    category: 'livestock',
    subjectDescription: 'Extensive Silvopastoral Grazing Herds (Kajiado District)',
    countryCode: 'KEN',
    nutritionScore: 78,
    hydrationScore: 68,
    shelterLivingConditionsScore: 84, // High behavioural freedom in open pasture
    injuryDiseasePrevalenceScore: 74,
    behaviouralFreedomScore: 92,
    veterinaryTreatmentAvailability: 'delayed_rural',
    disasterProtectionPreparedness: 'moderate',
    independentWelfareAuditGrade: 'Grade_B_Acceptable'
  },
  {
    assessmentId: 'welf_companion_shelter_02',
    category: 'companion_animals',
    subjectDescription: 'Municipal Stray & Companion Animal Rescue Centres',
    countryCode: 'COL',
    nutritionScore: 86,
    hydrationScore: 92,
    shelterLivingConditionsScore: 72, // Overcrowding constraints
    injuryDiseasePrevalenceScore: 82,
    behaviouralFreedomScore: 68,
    veterinaryTreatmentAvailability: 'immediate',
    disasterProtectionPreparedness: 'adequate',
    independentWelfareAuditGrade: 'Grade_B_Acceptable'
  }
];

// ============================================================================
// SEGMENT 19: EARTH REGENERATION INTELLIGENCE BENCHMARKS
// ============================================================================

export const BENCHMARK_REGENERATION_PROJECTS: EcologicalRestorationProject[] = [
  {
    projectId: 'regen_proj_01_aral',
    title: 'North Aral Sea Hydrological Barrier & Salt Flat Phytoremediation',
    ecosystemType: 'river_watershed',
    countryCode: 'KAZ',
    biophysicalBasinId: 'basin_aral_sea',
    targetHectares: 320000,
    baselineDegradationScore: 94,
    restorationInterventionDescription: 'Construction of Kok-Aral Dyke to raise northern water levels by 4m, combined with Haloxylon aphyllum (Black Saxaul) forest planting to stabilize toxic salt dust.',
    responsibleOrganisation: 'Committee for Water Resources of Kazakhstan / World Bank',
    fundingBudgetUsd: 86000000,
    commencementYear: 2018,
    monitoredDurationYears: 8,
    damagePreventedMetrics: { metric: 'Avoided Toxic Particulate Atmospheric Dispersion', measuredValue: 120000, unit: 'tonnes/year' },
    damageRepairedMetrics: { metric: 'Recovered Surface Water Lake Area', measuredValue: 870, unit: 'km²' },
    ecologicalImprovementMetrics: { metric: 'Commercial Freshwater Fish Harvest Recovery', measuredValue: 8400, unit: 'tonnes/year' },
    nativeSpeciesSurvivalRatePercent: 74.2,
    longitudinalMonitoringConfirmed: true,
    independentEcologicalVerification: true,
    knownEcologicalLimitations: ['Southern Aral Basin remains severely desiccated due to upstream Syr Darya agricultural irrigation diversions']
  },
  {
    projectId: 'regen_proj_02_mata_atlantica',
    title: 'Atlantic Forest Biodiversity Corridor & Soil Microbiome Recovery',
    ecosystemType: 'native_forest',
    countryCode: 'BRA',
    biophysicalBasinId: 'basin_parana_paraiba',
    targetHectares: 150000,
    baselineDegradationScore: 82,
    restorationInterventionDescription: 'Direct seeding (muvuca) of 80+ native pioneer and late-successional tree species with mycorrhizal inoculation to connect fragmented forest patches.',
    responsibleOrganisation: 'Pacto pela Restauração da Mata Atlântica / Instituto Terra',
    fundingBudgetUsd: 42000000,
    commencementYear: 2020,
    monitoredDurationYears: 6,
    damagePreventedMetrics: { metric: 'Avoided Soil Erosion Runoff into Paraíba do Sul River', measuredValue: 340000, unit: 'tonnes/year' },
    damageRepairedMetrics: { metric: 'Active Native Canopy Cover Re-established', measuredValue: 92000, unit: 'hectares' },
    ecologicalImprovementMetrics: { metric: 'Endemic Bird Species Colonization Density', measuredValue: 34, unit: 'breeding species/km²' },
    nativeSpeciesSurvivalRatePercent: 86.5,
    longitudinalMonitoringConfirmed: true,
    independentEcologicalVerification: true,
    knownEcologicalLimitations: ['Requires active mechanical weed control during first 3 years to prevent invasive Brachiaria grass competition']
  }
];

// ============================================================================
// SEGMENT 20: ACCOUNTABILITY & IMPACT INTELLIGENCE BENCHMARKS
// ============================================================================

export const BENCHMARK_COMMUNITY_REPORTS: CommunityReport[] = [
  {
    reportId: 'rep_comm_01_water',
    submissionChannel: 'sms_gateway',
    countryCode: 'KEN',
    districtOrLocality: 'Kitui South Sub-County',
    issueCategory: 'water_leakage_or_pollution',
    evidenceDetails: 'Public solar borehole pipeline fractured near school junction; clean water gushing into unlined gully while community kiosk is dry for 3 days.',
    reporterConfidentialityGuaranteed: true,
    submittedTimestamp: '2026-03-01T08:14:00Z',
    verificationStatus: 'action_taken',
    assignedAuthority: 'Kitui Rural Water and Sanitation Company (KITWASCO)',
    communityFeedbackRating: 5
  },
  {
    reportId: 'rep_comm_02_forest',
    submissionChannel: 'mobile_app',
    countryCode: 'BRA',
    districtOrLocality: 'Santarém Municipality, Pará',
    issueCategory: 'illegal_deforestation',
    evidenceDetails: 'Heavy chainsaws and commercial timber trucks operating inside community extractive reserve buffer; geotagged photo showing fresh mahogany stumps.',
    reporterConfidentialityGuaranteed: true,
    submittedTimestamp: '2026-03-01T11:42:00Z',
    verificationStatus: 'independently_verified',
    assignedAuthority: 'Instituto Brasileiro do Meio Ambiente (IBAMA)',
    communityFeedbackRating: null
  }
];

export const BENCHMARK_FINANCIAL_CHAINS: FinancialTraceabilityChain[] = [
  {
    transactionId: 'tx_gcf_001_ken',
    sourceFundingInstitution: 'Green Climate Fund (Grant Window 4)',
    approvedBudgetUsd: 1450000,
    allocatedAmountUsd: 1450000,
    recipientOrganisation: 'National Drought Management Authority (NDMA Kenya)',
    projectContractId: 'CONTRACT-NDMA-2025-084',
    procurementTenderDetails: 'Open International Tender for Sand Dam Masonry Works (3 Bidders Evaluated)',
    paymentDisbursedUsd: 1410000,
    goodsOrServicesDeliveryConfirmed: true,
    independentInspectorSignOff: true,
    outcomeVerificationStatus: 'verified_on_the_ground',
    cryptographicAuditHash: 'ikosa_fin_audit_sha256_8f92c10b42',
    anomalyFlag: false
  },
  {
    transactionId: 'tx_flagged_dev_002',
    sourceFundingInstitution: 'Regional Municipal Development Loan Facility',
    approvedBudgetUsd: 3200000,
    allocatedAmountUsd: 3200000,
    recipientOrganisation: 'Apex Heavy Infrastructure Consortium',
    projectContractId: 'CONTRACT-DRAIN-2024-119',
    procurementTenderDetails: 'Single-source procurement waiver invoked under emergency protocol',
    paymentDisbursedUsd: 2800000,
    goodsOrServicesDeliveryConfirmed: false, // Critical flag: payment released prior to verified completion
    independentInspectorSignOff: false,
    outcomeVerificationStatus: 'flagged_for_review',
    cryptographicAuditHash: 'ikosa_fin_audit_sha256_e4179b0c88',
    anomalyFlag: true,
    anomalyReason: 'Disbursement of 87.5% executed while engineering inspection records indicate only 42% physical storm-drain completion. (Note: Anomaly requires technical audit; not autonomous accusation).'
  }
];

export const BENCHMARK_FIVE_DIMENSIONAL_IMPACTS: FiveDimensionalImpactScore[] = [
  {
    evaluationId: 'eval_sand_dams_kitui',
    interventionTitle: 'Kitui County Sand Dam Aquifer Recharge Initiative',
    humanWellbeingScore: 92,
    animalWellbeingScore: 88,
    planetaryWellbeingScore: 94,
    financialIntegrityScore: 96,
    rightsAndAccountabilityScore: 95,
    activitySummary: 'Construction of 45 masonry sand dams across 6 seasonal river channels.',
    directOutputsDelivered: '45 completed dams, 1.8M m³ stored water, 12 community water points.',
    measurableOutcomesAchieved: 'Trek distance dropped from 8.5 km to 0.8 km; child diarrhea down 44%; water table rose by 2.4 m.',
    longTermImpactObserved: 'Zero food-relief requests during moderate drought; household fruit tree cultivation established.',
    explicitTradeOffNotes: 'Minor downstream river velocity reduction during initial seasonal filling pulse.',
    independentAuditAgency: 'International Evaluation Academy / Ernst & Young Social Audit'
  }
];

export const BENCHMARK_FAILED_INTERVENTIONS: FailedInterventionRecord[] = [
  {
    failureId: 'fail_01_exotic_trees',
    interventionTitle: 'Monoculture Eucalyptus Watershed Afforestation Scheme',
    location: 'Southern Highlands Catchment',
    budgetExpendedUsd: 1850000,
    statedObjective: 'Rapid commercial carbon sequestration and timber forestry in headwater streams.',
    failureRootCause: 'unanticipated_hydrological_stress',
    documentedLessonsLearned: 'Fast-growing Eucalyptus globulus transpired 180 liters of groundwater per tree daily, accelerating dry-season stream desiccation and lowering neighboring farm water tables.',
    correctiveActionsTaken: 'Project terminated; non-native eucalyptus eradicated and replaced with deep-rooted native Ficus and Albizia species.'
  }
];

export interface Batch4CrossPillarSynergy {
  id: string;
  title: string;
  sourceSegment: 'segment16' | 'segment17' | 'segment18' | 'segment19' | 'segment20';
  interconnectedPillars: string[];
  description: string;
  evidenceBase: string;
  systemPolicyRule: string;
}

export const BENCHMARK_BATCH4_SYNERGIES: Batch4CrossPillarSynergy[] = [
  {
    id: 'syn_b4_01',
    title: 'Drought Scenario Cascade Coupling to Agroforestry Interventions',
    sourceSegment: 'segment16',
    interconnectedPillars: ['water', 'food', 'climate', 'habitat'],
    description: 'Segment 16 drought projections feed directly into Segment 17 Pareto optimization to select drought-resilient intercropping models rather than emergency tanker subsidies.',
    evidenceBase: 'WMO & FAO GIEWS joint drought mitigation longitudinal study 2024.',
    systemPolicyRule: 'Early scenario warning triggers pre-budget allocation for soil moisture conservation 4 months ahead of critical crop flowering phase.'
  },
  {
    id: 'syn_b4_02',
    title: 'Pareto Intervention Optimization with Non-Negotiable Ecological Rights',
    sourceSegment: 'segment17',
    interconnectedPillars: ['habitat', 'water', 'energy', 'employment'],
    description: 'Pareto frontier explicitly models human food security, clean water delivery, and natural habitat integrity while forbidding the trade-off of indigenous rights or critical biodiversity core zones.',
    evidenceBase: 'IPBES Global Assessment on Biodiversity and Ecosystem Services, Chapter 5.',
    systemPolicyRule: 'Non-negotiable constraints hard-stop computational solutions that attempt to sacrifice ecological core zones for short-term economic gains.'
  },
  {
    id: 'syn_b4_03',
    title: 'Animal Sentinel Surveillance to One Health Disease Interception',
    sourceSegment: 'segment18',
    interconnectedPillars: ['health', 'food', 'habitat', 'water'],
    description: 'Segment 18 wildlife morbidity telemetry and veterinary audits trigger Segment 08 disease surveillance protocols before zoonotic spillover to human populations occurs.',
    evidenceBase: 'WOAH / WHO Quadripartite One Health Joint Plan of Action.',
    systemPolicyRule: 'Unusual wildlife or livestock mortality cluster (>15% above seasonal average) auto-alerts district veterinary and epidemiological surveillance hubs.'
  },
  {
    id: 'syn_b4_04',
    title: 'Longitudinal Earth Regeneration Coupled to 3D Impact Accountability',
    sourceSegment: 'segment19',
    interconnectedPillars: ['habitat', 'climate', 'water', 'circular'],
    description: 'Multi-year satellite NDVI and soil organic carbon audits from Segment 19 feed into Segment 20 5D Impact Scores to prevent premature success claims based solely on seedling disbursement.',
    evidenceBase: 'Society for Ecological Restoration (SER) International Standards, 2nd Edition.',
    systemPolicyRule: 'Funding disbursements past Year 2 require verified ground sapling survival rates exceeding 70% with documented indigenous species diversity.'
  },
  {
    id: 'syn_b4_05',
    title: 'End-to-End Cryptographic Financial Audit Chain to Community Whistleblower Verification',
    sourceSegment: 'segment20',
    interconnectedPillars: ['employment', 'education', 'habitat', 'water', 'food', 'energy'],
    description: 'Traceable procurement-to-ground-outcome chains connect with grassroots community monitoring to ensure resource flows actually manifest in verified physical wellbeing improvements.',
    evidenceBase: 'Transparency International & World Bank Financial Integrity Framework.',
    systemPolicyRule: 'Every transaction is cryptographically linked to physical inspection reports, with technical anomalies requiring human review rather than automatic accusation.'
  }
];

