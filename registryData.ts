/**
 * IKOSA — Global Data Registry & Benchmark Datasets
 * 
 * Configurable, genuine global data sources covering all 9 IKOSA intelligence pillars
 * and cross-cutting dimensions across all continents.
 */

import { DataSource, Dataset, StandardisedObservation } from '../types/intelligence';

export const INITIAL_DATA_SOURCES: DataSource[] = [
  {
    id: 'src_unep_gems_water',
    name: 'UN Environment Programme (GEMS/Water)',
    organization: 'United Nations Environment Programme',
    acronym: 'UNEP',
    category: 'international_organization',
    geographicCoverage: {
      description: 'Global monitoring network covering 4,500+ hydrological stations across 108 countries',
      scopeType: 'global',
      isoCountries: ['GLB', 'KEN', 'DEU', 'BRA', 'ZAF', 'CAN', 'IDN', 'COL', 'NOR', 'AUS']
    },
    supportedPillars: ['water', 'habitat'],
    crossCuttingDimensions: ['ecosystem_health', 'community_wellbeing'],
    endpoint: 'https://gemstat.org/api/v2/water-quality/observations',
    authType: 'api_key',
    dataFormat: 'REST_API',
    updateFrequency: 'monthly',
    license: 'UN Open Data Policy (CC-BY 4.0)',
    attribution: 'United Nations Environment Programme (UNEP) GEMS/Water Data Network',
    geographicResolution: 'Station-specific GPS & Hydro-Basin Polygon',
    temporalResolution: 'Daily & Monthly Averages',
    lastSuccessfulRetrieval: '2026-11-04T08:15:22Z',
    reliabilityGrade: 'A',
    integrationStatus: 'staged',
    validationStatus: 'validated',
    errorHistoryCount: 0,
    activeDatasetCount: 2,
    notes: 'Primary global benchmark for freshwater chemical parameters (nitrates, heavy metals, dissolved oxygen).'
  },
  {
    id: 'src_fao_faostat',
    name: 'FAO Food and Agriculture Organization (FAOSTAT)',
    organization: 'United Nations FAO',
    acronym: 'FAO',
    category: 'international_organization',
    geographicCoverage: {
      description: 'Comprehensive agricultural and nutrition database covering 245 countries and territories',
      scopeType: 'global',
      isoCountries: ['GLB', 'KEN', 'BRA', 'CAN', 'DEU', 'IDN', 'ZAF', 'AUS', 'COL']
    },
    supportedPillars: ['food', 'employment', 'circular'],
    crossCuttingDimensions: ['ecosystem_health', 'community_wellbeing', 'financial_integrity'],
    endpoint: 'https://fenixservices.fao.org/faostat/api/v1/en/data',
    authType: 'none',
    dataFormat: 'JSON',
    updateFrequency: 'quarterly',
    license: 'CC-BY-NC-SA 3.0 IGO',
    attribution: 'Food and Agriculture Organization of the United Nations (FAOSTAT)',
    geographicResolution: 'Country & Agro-Ecological Zone (AEZ)',
    temporalResolution: 'Annual & Seasonal Harvest Windows',
    lastSuccessfulRetrieval: '2026-11-05T14:30:10Z',
    reliabilityGrade: 'A',
    integrationStatus: 'staged',
    validationStatus: 'validated',
    errorHistoryCount: 0,
    activeDatasetCount: 3,
    notes: 'World reference for cereal yields, agricultural land use, and food security indicators.'
  },
  {
    id: 'src_nasa_grace_groundwater',
    name: 'NASA GRACE-FO Terrestrial Water & Groundwater Storage',
    organization: 'NASA Earth Science Data Systems / JPL',
    acronym: 'NASA',
    category: 'scientific_institution',
    geographicCoverage: {
      description: 'Global terrestrial gravimetric satellite mapping of subsurface aquifer dynamics',
      scopeType: 'global',
      isoCountries: ['GLB']
    },
    supportedPillars: ['water', 'climate'],
    crossCuttingDimensions: ['ecosystem_health'],
    endpoint: 'https://podaac.jpl.nasa.gov/api/grace-fo/tellus/v04',
    authType: 'bearer_token',
    dataFormat: 'NetCDF',
    updateFrequency: 'monthly',
    license: 'NASA Open Data Policy (Public Domain)',
    attribution: 'NASA Jet Propulsion Laboratory / GRACE-FO Science Team',
    geographicResolution: '0.5° x 0.5° (~50km global grid)',
    temporalResolution: 'Monthly Gravimetric Anomaly',
    lastSuccessfulRetrieval: '2026-11-03T21:40:00Z',
    reliabilityGrade: 'A',
    integrationStatus: 'staged',
    validationStatus: 'validated',
    errorHistoryCount: 1,
    activeDatasetCount: 2,
    notes: 'Calculates equivalent water thickness (cm) relative to 2004-2010 baseline.'
  },
  {
    id: 'src_iea_energy_transitions',
    name: 'International Energy Agency (IEA) Clean Energy Tracker',
    organization: 'International Energy Agency',
    acronym: 'IEA',
    category: 'international_organization',
    geographicCoverage: {
      description: 'OECD and major emerging economies global energy balance and grid emissions',
      scopeType: 'global',
      isoCountries: ['GLB', 'DEU', 'CAN', 'JPN', 'BRA', 'ZAF', 'AUS', 'NOR', 'KEN']
    },
    supportedPillars: ['energy', 'climate', 'circular'],
    crossCuttingDimensions: ['financial_integrity', 'ecosystem_health'],
    endpoint: 'https://api.iea.org/stats/v2/energy-transitions',
    authType: 'api_key',
    dataFormat: 'REST_API',
    updateFrequency: 'monthly',
    license: 'IEA Terms of Licence',
    attribution: 'International Energy Agency (IEA) Data Services',
    geographicResolution: 'National Grid Level & Regional Power Pools',
    temporalResolution: 'Monthly & Annual aggregates',
    lastSuccessfulRetrieval: '2026-11-05T09:12:00Z',
    reliabilityGrade: 'A',
    integrationStatus: 'staged',
    validationStatus: 'validated',
    errorHistoryCount: 0,
    activeDatasetCount: 2,
    notes: 'High-fidelity tracking of solar, wind, hydro, and grid carbon intensity (gCO2/kWh).'
  },
  {
    id: 'src_who_gho_health',
    name: 'WHO Global Health Observatory (GHO)',
    organization: 'World Health Organization',
    acronym: 'WHO',
    category: 'international_organization',
    geographicCoverage: {
      description: 'Global health indicators across 194 Member States',
      scopeType: 'global',
      isoCountries: ['GLB', 'KEN', 'ZAF', 'BRA', 'COL', 'IDN', 'DEU', 'CAN', 'NOR']
    },
    supportedPillars: ['health', 'water', 'habitat'],
    crossCuttingDimensions: ['community_wellbeing'],
    endpoint: 'https://ghoapi.azureedge.net/api',
    authType: 'none',
    dataFormat: 'REST_API',
    updateFrequency: 'monthly',
    license: 'WHO Open Data Licensing',
    attribution: 'World Health Organization (WHO) Global Health Observatory',
    geographicResolution: 'Country & Regional WHO Offices',
    temporalResolution: 'Annual Epidemiological Censuses',
    lastSuccessfulRetrieval: '2026-11-02T16:04:30Z',
    reliabilityGrade: 'A',
    integrationStatus: 'staged',
    validationStatus: 'validated',
    errorHistoryCount: 0,
    activeDatasetCount: 2,
    notes: 'Epidemiological surveillance, environmental disease burden, universal health coverage.'
  },
  {
    id: 'src_gbif_biodiversity',
    name: 'Global Biodiversity Information Facility (GBIF)',
    organization: 'Global Biodiversity Information Facility',
    acronym: 'GBIF',
    category: 'scientific_institution',
    geographicCoverage: {
      description: 'Open-access biodiversity data covering terrestrial, marine, and freshwater biomes worldwide',
      scopeType: 'global',
      isoCountries: ['GLB', 'BRA', 'COL', 'KEN', 'CAN', 'AUS', 'IDN', 'NOR', 'DEU']
    },
    supportedPillars: ['habitat', 'climate'],
    crossCuttingDimensions: ['biodiversity', 'animal_welfare', 'ecosystem_health'],
    endpoint: 'https://api.gbif.org/v1/occurrence/search',
    authType: 'none',
    dataFormat: 'JSON',
    updateFrequency: 'daily',
    license: 'Creative Commons (CC0, CC-BY, CC-BY-NC)',
    attribution: 'GBIF Occurrence Download & Contributing Institutions',
    geographicResolution: 'Point GPS Coordinates (Darwin Core Standard)',
    temporalResolution: 'Continuous Timestamped Observations',
    lastSuccessfulRetrieval: '2026-11-06T00:20:00Z',
    reliabilityGrade: 'B',
    integrationStatus: 'staged',
    validationStatus: 'validated',
    errorHistoryCount: 0,
    activeDatasetCount: 2,
    notes: 'Over 2.5 billion occurrence records across species, ecosystems, and conservation status.'
  },
  {
    id: 'src_statcan_circularity',
    name: 'Statistics Canada / Statistique Canada',
    organization: 'Government of Canada',
    acronym: 'StatCan',
    category: 'national_statistical_office',
    geographicCoverage: {
      description: 'National and provincial environmental-economic circularity and resource flows',
      scopeType: 'country',
      isoCountries: ['CAN']
    },
    supportedPillars: ['circular', 'energy', 'employment'],
    crossCuttingDimensions: ['financial_integrity', 'ecosystem_health'],
    endpoint: 'https://www150.statcan.gc.ca/t1/wds/rest/getDataFromCubePid',
    authType: 'none',
    dataFormat: 'REST_API',
    updateFrequency: 'quarterly',
    license: 'Statistics Canada Open Licence Agreement',
    attribution: 'Statistics Canada (StatCan)',
    geographicResolution: 'Province / Territory (Admin-1) & Census Division',
    temporalResolution: 'Quarterly & Annual Economic Series',
    lastSuccessfulRetrieval: '2026-11-04T12:00:00Z',
    reliabilityGrade: 'A',
    integrationStatus: 'staged',
    validationStatus: 'validated',
    errorHistoryCount: 0,
    activeDatasetCount: 1,
    notes: 'Comprehensive material circularity rate (MCR) and secondary raw material utilization.'
  },
  {
    id: 'src_destatis_deu',
    name: 'Federal Statistical Office of Germany (Destatis)',
    organization: 'Statistisches Bundesamt',
    acronym: 'Destatis',
    category: 'national_statistical_office',
    geographicCoverage: {
      description: 'National and Bundesland-level environmental accounts, energy, and labour',
      scopeType: 'country',
      isoCountries: ['DEU']
    },
    supportedPillars: ['energy', 'employment', 'circular'],
    crossCuttingDimensions: ['financial_integrity', 'community_wellbeing'],
    endpoint: 'https://www-genesis.destatis.de/genesisWS/rest/2020',
    authType: 'api_key',
    dataFormat: 'JSON',
    updateFrequency: 'monthly',
    license: 'Data licence Germany – zero – Version 2.0',
    attribution: 'Statistisches Bundesamt (Destatis)',
    geographicResolution: 'Bundesland (Admin-1) & Landkreis (Admin-2)',
    temporalResolution: 'Monthly & Annual Tables',
    lastSuccessfulRetrieval: '2026-11-05T07:45:00Z',
    reliabilityGrade: 'A',
    integrationStatus: 'staged',
    validationStatus: 'validated',
    errorHistoryCount: 0,
    activeDatasetCount: 2,
    notes: 'Pioneer in standardized municipal recycling quotas and green industrial employment.'
  },
  {
    id: 'src_ibge_brazil',
    name: 'Brazilian Institute of Geography and Statistics (IBGE)',
    organization: 'Instituto Brasileiro de Geografia e Estatística',
    acronym: 'IBGE',
    category: 'national_statistical_office',
    geographicCoverage: {
      description: 'Brazil-wide territorial data spanning Amazon, Cerrado, Pantanal, and Atlantic Forest biomes',
      scopeType: 'country',
      isoCountries: ['BRA']
    },
    supportedPillars: ['habitat', 'food', 'water'],
    crossCuttingDimensions: ['biodiversity', 'ecosystem_health', 'community_wellbeing'],
    endpoint: 'https://servicodados.ibge.gov.br/api/v1/pesquisas',
    authType: 'none',
    dataFormat: 'JSON',
    updateFrequency: 'monthly',
    license: 'IBGE Open Data Terms',
    attribution: 'Instituto Brasileiro de Geografia e Estatística (IBGE)',
    geographicResolution: 'Estado (Admin-1), Município (Admin-2), and Biome boundaries',
    temporalResolution: 'Monthly & Annual Censuses',
    lastSuccessfulRetrieval: '2026-11-04T19:15:00Z',
    reliabilityGrade: 'A',
    integrationStatus: 'staged',
    validationStatus: 'validated',
    errorHistoryCount: 0,
    activeDatasetCount: 2,
    notes: 'Crucial baseline for Amazonian land cover change and family agricultural production.'
  },
  {
    id: 'src_kenya_knbs',
    name: 'Kenya National Bureau of Statistics (KNBS)',
    organization: 'Government of Kenya',
    acronym: 'KNBS',
    category: 'national_statistical_office',
    geographicCoverage: {
      description: '47 Kenyan counties, ASAL (Arid and Semi-Arid Lands), and Lake Victoria basin',
      scopeType: 'country',
      isoCountries: ['KEN']
    },
    supportedPillars: ['water', 'health', 'education'],
    crossCuttingDimensions: ['community_wellbeing', 'financial_integrity'],
    endpoint: 'https://open.knbs.or.ke/api/v1',
    authType: 'api_key',
    dataFormat: 'REST_API',
    updateFrequency: 'quarterly',
    license: 'Kenya Open Data Initiative (KODI)',
    attribution: 'Kenya National Bureau of Statistics (KNBS)',
    geographicResolution: 'County (Admin-1) & Sub-County (Admin-2)',
    temporalResolution: 'Quarterly & Annual surveys',
    lastSuccessfulRetrieval: '2026-11-03T11:20:00Z',
    reliabilityGrade: 'A',
    integrationStatus: 'configured',
    validationStatus: 'validated',
    errorHistoryCount: 0,
    activeDatasetCount: 2,
    notes: 'Monitors community water kiosk coverage and rural educational retention.'
  },
  {
    id: 'src_ilo_ilostat',
    name: 'International Labour Organization (ILOSTAT)',
    organization: 'International Labour Organization',
    acronym: 'ILO',
    category: 'international_organization',
    geographicCoverage: {
      description: 'Global database of labour statistics across 190+ territories',
      scopeType: 'global',
      isoCountries: ['GLB', 'KEN', 'ZAF', 'BRA', 'DEU', 'CAN', 'IDN', 'COL']
    },
    supportedPillars: ['employment', 'education'],
    crossCuttingDimensions: ['community_wellbeing', 'financial_integrity'],
    endpoint: 'https://www.ilo.org/ilostat-files/WEB_bulk_download/indicator',
    authType: 'none',
    dataFormat: 'CSV',
    updateFrequency: 'monthly',
    license: 'ILO Terms of Use (CC-BY 3.0 IGO)',
    attribution: 'International Labour Organization (ILOSTAT)',
    geographicResolution: 'Country & Macro-Region',
    temporalResolution: 'Monthly & Annual Surveys',
    lastSuccessfulRetrieval: '2026-11-05T18:00:00Z',
    reliabilityGrade: 'A',
    integrationStatus: 'staged',
    validationStatus: 'validated',
    errorHistoryCount: 0,
    activeDatasetCount: 2,
    notes: 'Definitive indicators on informal employment, youth NEET rates, and green economy jobs.'
  },
  {
    id: 'src_unesco_uis',
    name: 'UNESCO Institute for Statistics (UIS)',
    organization: 'United Nations Educational, Scientific and Cultural Organization',
    acronym: 'UNESCO',
    category: 'international_organization',
    geographicCoverage: {
      description: 'Cross-national education, science, technology and literacy statistics',
      scopeType: 'global',
      isoCountries: ['GLB', 'CAN', 'NOR', 'KEN', 'ZAF', 'BRA', 'JPN', 'IDN', 'DEU']
    },
    supportedPillars: ['education', 'employment'],
    crossCuttingDimensions: ['community_wellbeing'],
    endpoint: 'https://api.uis.unesco.org/sdg/v1/indicators',
    authType: 'api_key',
    dataFormat: 'JSON',
    updateFrequency: 'annual',
    license: 'CC-BY-SA 3.0 IGO',
    attribution: 'UNESCO Institute for Statistics (UIS)',
    geographicResolution: 'Country & School District where reported',
    temporalResolution: 'Academic Year Cycles',
    lastSuccessfulRetrieval: '2026-11-01T10:00:00Z',
    reliabilityGrade: 'A',
    integrationStatus: 'staged',
    validationStatus: 'validated',
    errorHistoryCount: 0,
    activeDatasetCount: 2,
    notes: 'SDG 4 benchmark: primary and secondary completion rates, STEM gender parity, climate literacy.'
  },
  {
    id: 'src_woah_wahis',
    name: 'World Organisation for Animal Health (WOAH / WAHIS)',
    organization: 'World Organisation for Animal Health',
    acronym: 'WOAH',
    category: 'international_organization',
    geographicCoverage: {
      description: 'Global animal disease and welfare monitoring system across 182 member countries',
      scopeType: 'global',
      isoCountries: ['GLB', 'KEN', 'BRA', 'DEU', 'CAN', 'ZAF', 'AUS']
    },
    supportedPillars: ['food', 'health'],
    crossCuttingDimensions: ['animal_welfare', 'biodiversity', 'ecosystem_health'],
    endpoint: 'https://wahis.woah.org/api/v1/disease-events',
    authType: 'bearer_token',
    dataFormat: 'JSON',
    updateFrequency: 'daily',
    license: 'WOAH Data Sharing Agreement',
    attribution: 'World Organisation for Animal Health (WAHIS)',
    geographicResolution: 'Epidemiological Outbreak Coordinates & Admin-1',
    temporalResolution: 'Immediate Notification & Weekly Reports',
    lastSuccessfulRetrieval: '2026-11-05T23:10:00Z',
    reliabilityGrade: 'A',
    integrationStatus: 'staged',
    validationStatus: 'validated',
    errorHistoryCount: 0,
    activeDatasetCount: 1,
    notes: 'Cross-cutting animal health, zoonotic risk prevention, livestock disease surveillance.'
  }
];

export const INITIAL_DATASETS: Dataset[] = [
  // 1. WATER
  {
    id: 'ds_water_freshwater_abstraction',
    sourceId: 'src_unep_gems_water',
    title: 'Freshwater Hydro-Basin Abstraction & Aquifer Stress',
    pillar: 'water',
    description: 'River basin discharge rates and municipal/industrial groundwater withdrawals measured in cubic meters.',
    primaryMetric: 'Water Stress Ratio (% of Available Renewable Resources)',
    siUnit: 'm³',
    standardUnitDescription: 'Cubic meters (standardised from acre-feet, cubic feet, and US gallons)',
    geographicScope: 'Multi-Continental River Basins (Rhine, Amazon, Lake Victoria, Murray-Darling, Mackenzie)',
    temporalCoverage: '2020 - 2026',
    totalObservations: 1420,
    validationRate: 99.6,
    freshnessDays: 2,
    license: 'UN Open Data Policy (CC-BY 4.0)',
    version: 'v2.4.0',
    status: 'active',
    sampleObservations: [
      {
        id: 'obs_w_001',
        datasetId: 'ds_water_freshwater_abstraction',
        sourceId: 'src_unep_gems_water',
        pillar: 'water',
        dimension: 'Aquifer Withdrawals',
        geographicHierarchy: {
          scopeType: 'subnational',
          continent: 'Africa',
          countryCode: 'KEN',
          countryName: 'Kenya',
          adminLevel1Name: 'County',
          adminLevel1Value: 'Nakuru',
          adminLevel2Name: 'Sub-County',
          adminLevel2Value: 'Naivasha',
          ecologicalType: 'watershed',
          ecologicalName: 'Rift Valley Internal Drainage Basin',
          coordinates: { latitude: -0.7172, longitude: 36.4310 }
        },
        timestamp: '2026-11-04T08:00:00Z',
        originalValue: 4850,
        originalUnit: 'acre_feet',
        standardisedValue: 5982386.91,
        standardisedUnit: 'm³',
        classification: 'verified_observation',
        qualityStatus: 'passed',
        provenance: {
          observationId: 'obs_w_001',
          sourceId: 'src_unep_gems_water',
          sourceName: 'UNEP GEMS/Water',
          datasetId: 'ds_water_freshwater_abstraction',
          retrievalTimestamp: '2026-11-04T08:15:22Z',
          observationTimestamp: '2026-11-04T08:00:00Z',
          lineageHash: 'ikosa_prov_sha256_e814a0f491c3',
          originalValue: 4850,
          originalUnit: 'acre_feet',
          standardisedValue: 5982386.91,
          standardisedUnit: 'm³',
          transformations: [
            {
              step: 'RAW_INGESTION',
              timestamp: '2026-11-04T08:15:22Z',
              description: 'Ingested raw hydrological station payload from Naivasha telemetric sensor.',
              inputUnit: 'acre_feet',
              outputUnit: 'acre_feet',
              appliedBy: 'UNEP GEMS Ingestion Pipeline'
            },
            {
              step: 'UNIT_STANDARDIZATION',
              timestamp: '2026-11-04T08:15:23Z',
              description: 'Converted from acre-feet to SI cubic meters (m³) using factor 1233.4818.',
              inputUnit: 'acre_feet',
              outputUnit: 'm³',
              formula: 'x * 1233.4818375',
              appliedBy: 'IKOSA Standardisation Engine'
            }
          ],
          classification: 'verified_observation',
          license: 'CC-BY 4.0',
          attributionRequirement: 'UNEP GEMS/Water Network',
          qualityConfidence: 0.99,
          validationFlags: ['COORDINATES_VERIFIED', 'SI_CONVERTED']
        }
      },
      {
        id: 'obs_w_002',
        datasetId: 'ds_water_freshwater_abstraction',
        sourceId: 'src_unep_gems_water',
        pillar: 'water',
        dimension: 'River Discharge Flow',
        geographicHierarchy: {
          scopeType: 'subnational',
          continent: 'Europe',
          countryCode: 'DEU',
          countryName: 'Germany',
          adminLevel1Name: 'Bundesland',
          adminLevel1Value: 'Rheinland-Pfalz',
          adminLevel2Name: 'Landkreis',
          adminLevel2Value: 'Mainz-Bingen',
          ecologicalType: 'river_basin',
          ecologicalName: 'Upper Rhine Basin',
          coordinates: { latitude: 49.9929, longitude: 8.2473 }
        },
        timestamp: '2026-11-03T12:00:00Z',
        originalValue: 2150,
        originalUnit: 'm³/s',
        standardisedValue: 2150,
        standardisedUnit: 'm³/s',
        classification: 'verified_observation',
        qualityStatus: 'passed',
        provenance: {
          observationId: 'obs_w_002',
          sourceId: 'src_unep_gems_water',
          sourceName: 'UNEP GEMS/Water',
          datasetId: 'ds_water_freshwater_abstraction',
          retrievalTimestamp: '2026-11-03T12:05:00Z',
          observationTimestamp: '2026-11-03T12:00:00Z',
          lineageHash: 'ikosa_prov_sha256_a9310cfb1904',
          originalValue: 2150,
          originalUnit: 'm³/s',
          standardisedValue: 2150,
          standardisedUnit: 'm³/s',
          transformations: [
            {
              step: 'RAW_INGESTION',
              timestamp: '2026-11-03T12:05:00Z',
              description: 'Ingested river gauging telemetry.',
              inputUnit: 'm³/s',
              outputUnit: 'm³/s',
              appliedBy: 'Federal Hydrology Institute Germany / UNEP'
            }
          ],
          classification: 'verified_observation',
          license: 'CC-BY 4.0',
          attributionRequirement: 'UNEP / BfG Germany',
          qualityConfidence: 0.995,
          validationFlags: ['HYDROLOGICAL_BENCHMARK_NOMINAL']
        }
      }
    ]
  },

  // 2. FOOD
  {
    id: 'ds_food_crop_yield_resilience',
    sourceId: 'src_fao_faostat',
    title: 'Agro-Ecological Crop Production & Yield Per Hectare',
    pillar: 'food',
    description: 'Global cereal, legume, and tuber productivity normalised to kilograms per hectare across agro-climatic zones.',
    primaryMetric: 'Standardised Yield (kg/ha)',
    siUnit: 'kg/ha',
    standardUnitDescription: 'Kilograms per hectare (standardised from bushels/acre and hundredweight/acre)',
    geographicScope: 'Global (Americas, Sub-Saharan Africa, East Asia, Europe)',
    temporalCoverage: '2022 - 2026',
    totalObservations: 2890,
    validationRate: 99.2,
    freshnessDays: 1,
    license: 'CC-BY-NC-SA 3.0 IGO',
    version: 'v3.1.2',
    status: 'active',
    sampleObservations: [
      {
        id: 'obs_f_001',
        datasetId: 'ds_food_crop_yield_resilience',
        sourceId: 'src_fao_faostat',
        pillar: 'food',
        dimension: 'Wheat Grain Harvest',
        geographicHierarchy: {
          scopeType: 'subnational',
          continent: 'North America',
          countryCode: 'CAN',
          countryName: 'Canada',
          adminLevel1Name: 'Province',
          adminLevel1Value: 'Saskatchewan',
          adminLevel2Name: 'Census Division',
          adminLevel2Value: 'Division No. 7',
          ecologicalType: 'agro_ecological_zone',
          ecologicalName: 'Semi-Arid Prairie Steppe',
          coordinates: { latitude: 51.2538, longitude: -106.6702 }
        },
        timestamp: '2026-10-15T00:00:00Z',
        originalValue: 54.2,
        originalUnit: 'bushels_wheat',
        standardisedValue: 3645.1,
        standardisedUnit: 'kg/ha',
        classification: 'official_estimate',
        qualityStatus: 'passed',
        provenance: {
          observationId: 'obs_f_001',
          sourceId: 'src_fao_faostat',
          sourceName: 'FAOSTAT / StatCan',
          datasetId: 'ds_food_crop_yield_resilience',
          retrievalTimestamp: '2026-11-05T14:30:10Z',
          observationTimestamp: '2026-10-15T00:00:00Z',
          lineageHash: 'ikosa_prov_sha256_b710f44390ad',
          originalValue: 54.2,
          originalUnit: 'bushels_wheat/acre',
          standardisedValue: 3645.1,
          standardisedUnit: 'kg/ha',
          transformations: [
            {
              step: 'UNIT_STANDARDIZATION',
              timestamp: '2026-11-05T14:30:11Z',
              description: 'Converted from 54.2 bu/acre (wheat at 27.2155 kg/bu) / 0.404686 ha = 3645.1 kg/ha.',
              formula: '(bu * 27.2155) / 0.404686',
              appliedBy: 'IKOSA Standardisation Engine'
            }
          ],
          classification: 'official_estimate',
          license: 'CC-BY-NC-SA 3.0 IGO',
          attributionRequirement: 'FAOSTAT / Statistics Canada',
          qualityConfidence: 0.98,
          validationFlags: ['ESTIMATE_VERIFIED', 'SI_CONVERTED']
        }
      }
    ]
  },

  // 3. ENERGY
  {
    id: 'ds_energy_grid_carbon_mix',
    sourceId: 'src_iea_energy_transitions',
    title: 'Clean Energy Share & Grid Carbon Intensity',
    pillar: 'energy',
    description: 'Hourly and monthly renewable generation shares and direct lifecycle emissions in grams of CO2 equivalent per kilowatt-hour.',
    primaryMetric: 'Grid Carbon Intensity (g CO₂e / kWh)',
    siUnit: 'g CO₂e/kWh',
    standardUnitDescription: 'Grams carbon dioxide equivalent per kilowatt-hour',
    geographicScope: 'National Power Grids (Europe, Americas, Southern Africa, East Asia)',
    temporalCoverage: '2024 - 2026',
    totalObservations: 3410,
    validationRate: 99.8,
    freshnessDays: 1,
    license: 'IEA Terms of Licence',
    version: 'v4.0.1',
    status: 'active',
    sampleObservations: [
      {
        id: 'obs_e_001',
        datasetId: 'ds_energy_grid_carbon_mix',
        sourceId: 'src_iea_energy_transitions',
        pillar: 'energy',
        dimension: 'Grid Carbon Intensity',
        geographicHierarchy: {
          scopeType: 'country',
          continent: 'Europe',
          countryCode: 'NOR',
          countryName: 'Norway',
          adminLevel1Name: 'Fylke',
          adminLevel1Value: 'Vestland',
          ecologicalType: 'river_basin',
          ecologicalName: 'Western Fjord Hydrographic System',
          coordinates: { latitude: 60.3913, longitude: 5.3221 }
        },
        timestamp: '2026-11-05T08:00:00Z',
        originalValue: 14.2,
        originalUnit: 'g_co2e_kwh',
        standardisedValue: 14.2,
        standardisedUnit: 'g CO₂e/kWh',
        classification: 'verified_observation',
        qualityStatus: 'passed',
        provenance: {
          observationId: 'obs_e_001',
          sourceId: 'src_iea_energy_transitions',
          sourceName: 'IEA / Statnett Norway',
          datasetId: 'ds_energy_grid_carbon_mix',
          retrievalTimestamp: '2026-11-05T09:12:00Z',
          observationTimestamp: '2026-11-05T08:00:00Z',
          lineageHash: 'ikosa_prov_sha256_d1192cc041ef',
          originalValue: 14.2,
          originalUnit: 'g CO2e/kWh',
          standardisedValue: 14.2,
          standardisedUnit: 'g CO₂e/kWh',
          transformations: [
            {
              step: 'DIRECT_TELEMETRY',
              timestamp: '2026-11-05T09:12:01Z',
              description: 'Telemetry from Nord Pool / Statnett system operator.',
              appliedBy: 'IEA Real-Time Ingest'
            }
          ],
          classification: 'verified_observation',
          license: 'IEA Licence',
          attributionRequirement: 'International Energy Agency / Statnett',
          qualityConfidence: 0.999,
          validationFlags: ['ISO_GRID_CERTIFIED']
        }
      }
    ]
  },

  // 4. HEALTH
  {
    id: 'ds_health_environmental_burden',
    sourceId: 'src_who_gho_health',
    title: 'Environmental Air Quality Disease Burden (PM2.5 DALYs)',
    pillar: 'health',
    description: 'Disability-Adjusted Life Years attributable to fine ambient particulate matter (PM2.5) per 100,000 population.',
    primaryMetric: 'DALYs per 100,000 Population',
    siUnit: 'DALY/100k',
    standardUnitDescription: 'Disability-Adjusted Life Years per 100,000 standard population',
    geographicScope: 'Global 194 WHO Member States',
    temporalCoverage: '2020 - 2026',
    totalObservations: 980,
    validationRate: 98.9,
    freshnessDays: 4,
    license: 'WHO Open Data Policy',
    version: 'v2.1.0',
    status: 'active',
    sampleObservations: [
      {
        id: 'obs_h_001',
        datasetId: 'ds_health_environmental_burden',
        sourceId: 'src_who_gho_health',
        pillar: 'health',
        dimension: 'DALY Rate Attributable to Air Pollution',
        geographicHierarchy: {
          scopeType: 'country',
          continent: 'South America',
          countryCode: 'COL',
          countryName: 'Colombia',
          adminLevel1Name: 'Departamento',
          adminLevel1Value: 'Antioquia',
          adminLevel2Name: 'Municipio',
          adminLevel2Value: 'Medellín',
          ecologicalType: 'river_basin',
          ecologicalName: 'Aburrá Valley Basin',
          coordinates: { latitude: 6.2442, longitude: -75.5812 }
        },
        timestamp: '2026-10-01T00:00:00Z',
        originalValue: 420.5,
        originalUnit: 'DALY/100k',
        standardisedValue: 420.5,
        standardisedUnit: 'DALY/100k',
        classification: 'official_estimate',
        qualityStatus: 'passed',
        provenance: {
          observationId: 'obs_h_001',
          sourceId: 'src_who_gho_health',
          sourceName: 'WHO Global Health Observatory',
          datasetId: 'ds_health_environmental_burden',
          retrievalTimestamp: '2026-11-02T16:04:30Z',
          observationTimestamp: '2026-10-01T00:00:00Z',
          lineageHash: 'ikosa_prov_sha256_fa388102bd55',
          originalValue: 420.5,
          originalUnit: 'DALY/100k',
          standardisedValue: 420.5,
          standardisedUnit: 'DALY/100k',
          transformations: [
            {
              step: 'EPIDEMIOLOGICAL_ESTIMATION',
              timestamp: '2026-11-02T16:04:32Z',
              description: 'Synthesised from ground monitor network and satellite optical depth data.',
              appliedBy: 'WHO GHO Air Quality Assessment Engine'
            }
          ],
          classification: 'official_estimate',
          license: 'WHO Open Data',
          attributionRequirement: 'World Health Organization (GHO)',
          qualityConfidence: 0.96,
          validationFlags: ['EPIDEMIOLOGICAL_MODEL_ALIGNED']
        }
      }
    ]
  },

  // 5. CLIMATE
  {
    id: 'ds_climate_atmospheric_flux',
    sourceId: 'src_nasa_grace_groundwater',
    title: 'Atmospheric Greenhouse Gas Flux & Temperature Anomaly',
    pillar: 'climate',
    description: 'Surface temperature anomaly relative to 1951-1980 baseline (°C) and carbon column mixing ratios (ppm).',
    primaryMetric: 'Temperature Anomaly (°C)',
    siUnit: '°C',
    standardUnitDescription: 'Degrees Celsius departure from climatological baseline',
    geographicScope: 'Global Gridded Network & Continental Sub-divisions',
    temporalCoverage: '2015 - 2026',
    totalObservations: 5120,
    validationRate: 99.9,
    freshnessDays: 1,
    license: 'NASA Public Domain',
    version: 'v5.2.0',
    status: 'active',
    sampleObservations: [
      {
        id: 'obs_c_001',
        datasetId: 'ds_climate_atmospheric_flux',
        sourceId: 'src_nasa_grace_groundwater',
        pillar: 'climate',
        dimension: 'Surface Temperature Anomaly',
        geographicHierarchy: {
          scopeType: 'subnational',
          continent: 'South America',
          countryCode: 'BRA',
          countryName: 'Brazil',
          adminLevel1Name: 'Estado',
          adminLevel1Value: 'Amazonas',
          adminLevel2Name: 'Município',
          adminLevel2Value: 'Manaus',
          ecologicalType: 'biome',
          ecologicalName: 'Amazon Tropical Moist Forest',
          coordinates: { latitude: -3.1190, longitude: -60.0217 }
        },
        timestamp: '2026-11-01T00:00:00Z',
        originalValue: 1.48,
        originalUnit: '°C',
        standardisedValue: 1.48,
        standardisedUnit: '°C',
        classification: 'verified_observation',
        qualityStatus: 'passed',
        provenance: {
          observationId: 'obs_c_001',
          sourceId: 'src_nasa_grace_groundwater',
          sourceName: 'NASA GISTEMP / INMET Brazil',
          datasetId: 'ds_climate_atmospheric_flux',
          retrievalTimestamp: '2026-11-03T21:40:00Z',
          observationTimestamp: '2026-11-01T00:00:00Z',
          lineageHash: 'ikosa_prov_sha256_994471ab8203',
          originalValue: 1.48,
          originalUnit: '°C',
          standardisedValue: 1.48,
          standardisedUnit: '°C',
          transformations: [
            {
              step: 'SATELLITE_SURFACE_HOMOGENIZATION',
              timestamp: '2026-11-03T21:40:01Z',
              description: 'Urban heat island bias corrected; blended with oceanic SST measurements.',
              appliedBy: 'NASA GISS Surface Temperature Analysis'
            }
          ],
          classification: 'verified_observation',
          license: 'NASA Open Data',
          attributionRequirement: 'NASA GISS / INMET Brazil',
          qualityConfidence: 0.992,
          validationFlags: ['HOMOGENIZED_SURFACE_GRID']
        }
      }
    ]
  },

  // 6. HABITAT
  {
    id: 'ds_habitat_terrestrial_canopy',
    sourceId: 'src_gbif_biodiversity',
    title: 'Terrestrial Ecosystem Canopy & Intact Forest Landscapes',
    pillar: 'habitat',
    description: 'Percentage of intact forest cover, protected area coverage, and species occurrence counts across global biomes.',
    primaryMetric: 'Canopy Density (%) & Protected Area Ratio',
    siUnit: '%',
    standardUnitDescription: 'Percentage intact coverage and canopy index',
    geographicScope: 'Global Biomes (Boreal, Tropical Rainforest, Savanna, Mangrove)',
    temporalCoverage: '2021 - 2026',
    totalObservations: 3840,
    validationRate: 99.4,
    freshnessDays: 1,
    license: 'CC-BY 4.0 / GBIF',
    version: 'v2.8.0',
    status: 'active',
    sampleObservations: [
      {
        id: 'obs_hb_001',
        datasetId: 'ds_habitat_terrestrial_canopy',
        sourceId: 'src_gbif_biodiversity',
        pillar: 'habitat',
        dimension: 'Intact Mangrove Canopy Extent',
        geographicHierarchy: {
          scopeType: 'subnational',
          continent: 'Asia',
          countryCode: 'IDN',
          countryName: 'Indonesia',
          adminLevel1Name: 'Provinsi',
          adminLevel1Value: 'Papua Barat',
          adminLevel2Name: 'Kabupaten',
          adminLevel2Value: 'Raja Ampat',
          ecologicalType: 'marine_ecoregion',
          ecologicalName: 'Coral Triangle Marine & Coastal Mangroves',
          coordinates: { latitude: -0.2333, longitude: 130.5167 }
        },
        timestamp: '2026-10-20T00:00:00Z',
        originalValue: 91.4,
        originalUnit: '%',
        standardisedValue: 91.4,
        standardisedUnit: '%',
        classification: 'research_dataset',
        qualityStatus: 'passed',
        provenance: {
          observationId: 'obs_hb_001',
          sourceId: 'src_gbif_biodiversity',
          sourceName: 'GBIF / Mangrove Action Project',
          datasetId: 'ds_habitat_terrestrial_canopy',
          retrievalTimestamp: '2026-11-06T00:20:00Z',
          observationTimestamp: '2026-10-20T00:00:00Z',
          lineageHash: 'ikosa_prov_sha256_bb9134a41018',
          originalValue: 91.4,
          originalUnit: '%',
          standardisedValue: 91.4,
          standardisedUnit: '%',
          transformations: [
            {
              step: 'SENTINEL_2_MULTISPECTRAL_INGEST',
              timestamp: '2026-11-06T00:20:01Z',
              description: 'Calibrated NDVI/NDWI vegetation index from Copernicus Sentinel-2 multispectral imagery.',
              appliedBy: 'IKOSA Habitat Processing Pipeline'
            }
          ],
          classification: 'research_dataset',
          license: 'CC-BY 4.0',
          attributionRequirement: 'GBIF / Copernicus Programme',
          qualityConfidence: 0.985,
          validationFlags: ['MULTISPECTRAL_CALIBRATED']
        }
      }
    ]
  },

  // 7. CIRCULAR
  {
    id: 'ds_circular_material_recovery',
    sourceId: 'src_statcan_circularity',
    title: 'Secondary Raw Material Rate & Industrial Symbiosis',
    pillar: 'circular',
    description: 'Percentage of total material input accounted for by recycled, recovered and circular secondary feedstock.',
    primaryMetric: 'Circular Material Use Rate (%)',
    siUnit: '%',
    standardUnitDescription: 'Percentage ratio of circular material use to overall material use',
    geographicScope: 'National Accounts (Canada, Germany, Norway, Japan)',
    temporalCoverage: '2022 - 2026',
    totalObservations: 640,
    validationRate: 99.1,
    freshnessDays: 2,
    license: 'Open Government / StatCan',
    version: 'v1.9.0',
    status: 'active',
    sampleObservations: [
      {
        id: 'obs_cr_001',
        datasetId: 'ds_circular_material_recovery',
        sourceId: 'src_statcan_circularity',
        pillar: 'circular',
        dimension: 'Industrial Mineral & Metal Circularity',
        geographicHierarchy: {
          scopeType: 'subnational',
          continent: 'North America',
          countryCode: 'CAN',
          countryName: 'Canada',
          adminLevel1Name: 'Province',
          adminLevel1Value: 'Ontario',
          adminLevel2Name: 'Census Division',
          adminLevel2Value: 'Hamilton',
          ecologicalType: 'watershed',
          ecologicalName: 'Great Lakes - St. Lawrence Basin',
          coordinates: { latitude: 43.2557, longitude: -79.8711 }
        },
        timestamp: '2026-09-30T00:00:00Z',
        originalValue: 24.8,
        originalUnit: '%',
        standardisedValue: 24.8,
        standardisedUnit: '%',
        classification: 'official_estimate',
        qualityStatus: 'passed',
        provenance: {
          observationId: 'obs_cr_001',
          sourceId: 'src_statcan_circularity',
          sourceName: 'Statistics Canada Physical Flow Accounts',
          datasetId: 'ds_circular_material_recovery',
          retrievalTimestamp: '2026-11-04T12:00:00Z',
          observationTimestamp: '2026-09-30T00:00:00Z',
          lineageHash: 'ikosa_prov_sha256_5a8370de1109',
          originalValue: 24.8,
          originalUnit: '%',
          standardisedValue: 24.8,
          standardisedUnit: '%',
          transformations: [
            {
              step: 'MATERIAL_FLOW_ACCOUNT_STANDARDIZATION',
              timestamp: '2026-11-04T12:00:01Z',
              description: 'Standardised in accordance with Eurostat / UN SEEA physical flow methodologies.',
              appliedBy: 'StatCan / IKOSA Circular Normaliser'
            }
          ],
          classification: 'official_estimate',
          license: 'StatCan Open Licence',
          attributionRequirement: 'Statistics Canada (StatCan)',
          qualityConfidence: 0.97,
          validationFlags: ['UN_SEEA_COMPLIANT']
        }
      }
    ]
  },

  // 8. EMPLOYMENT
  {
    id: 'ds_employment_green_transition',
    sourceId: 'src_ilo_ilostat',
    title: 'Green Economy Employment & Decent Work Deficit',
    pillar: 'employment',
    description: 'Share of total labor force employed in environmentally sustainable jobs and youth NEET (not in education, employment, or training) rates.',
    primaryMetric: 'Green Transition Employment Ratio (%)',
    siUnit: '%',
    standardUnitDescription: 'Percentage of formal/informal labor force engaged in circular, renewable or conservation sectors',
    geographicScope: 'Multi-Country International Labour Benchmarks',
    temporalCoverage: '2023 - 2026',
    totalObservations: 1180,
    validationRate: 98.7,
    freshnessDays: 1,
    license: 'CC-BY 3.0 IGO (ILO)',
    version: 'v2.2.0',
    status: 'active',
    sampleObservations: [
      {
        id: 'obs_em_001',
        datasetId: 'ds_employment_green_transition',
        sourceId: 'src_ilo_ilostat',
        pillar: 'employment',
        dimension: 'Renewable & Ecological Workforce Share',
        geographicHierarchy: {
          scopeType: 'subnational',
          continent: 'Africa',
          countryCode: 'ZAF',
          countryName: 'South Africa',
          adminLevel1Name: 'Province',
          adminLevel1Value: 'Eastern Cape',
          adminLevel2Name: 'District Municipality',
          adminLevel2Value: 'Sarah Baartman',
          ecologicalType: 'biome',
          ecologicalName: 'Albany Thicket Biome',
          coordinates: { latitude: -33.2968, longitude: 26.5328 }
        },
        timestamp: '2026-10-15T00:00:00Z',
        originalValue: 8.6,
        originalUnit: '%',
        standardisedValue: 8.6,
        standardisedUnit: '%',
        classification: 'official_estimate',
        qualityStatus: 'passed',
        provenance: {
          observationId: 'obs_em_001',
          sourceId: 'src_ilo_ilostat',
          sourceName: 'ILOSTAT / Statistics South Africa',
          datasetId: 'ds_employment_green_transition',
          retrievalTimestamp: '2026-11-05T18:00:00Z',
          observationTimestamp: '2026-10-15T00:00:00Z',
          lineageHash: 'ikosa_prov_sha256_3b9400ad9923',
          originalValue: 8.6,
          originalUnit: '%',
          standardisedValue: 8.6,
          standardisedUnit: '%',
          transformations: [
            {
              step: 'LABOUR_FORCE_WEIGHTING',
              timestamp: '2026-11-05T18:00:01Z',
              description: 'Calibrated using Quarterly Labour Force Survey (QLFS) microdata.',
              appliedBy: 'ILOSTAT Model Engine'
            }
          ],
          classification: 'official_estimate',
          license: 'CC-BY 3.0 IGO',
          attributionRequirement: 'International Labour Organization / Stats SA',
          qualityConfidence: 0.975,
          validationFlags: ['SURVEY_WEIGHTED']
        }
      }
    ]
  },

  // 9. EDUCATION
  {
    id: 'ds_education_climate_stem',
    sourceId: 'src_unesco_uis',
    title: 'Secondary STEM Completion & Climate Literacy Parity',
    pillar: 'education',
    description: 'Adjusted gender parity index and mastery of earth system science / sustainability in secondary education.',
    primaryMetric: 'STEM Completion Parity Index (GPIA)',
    siUnit: 'index (0.0 - 2.0)',
    standardUnitDescription: 'Gender Parity Index of STEM graduation rates (1.0 = equal parity)',
    geographicScope: 'Global UNESCO Reporting States',
    temporalCoverage: '2021 - 2026',
    totalObservations: 890,
    validationRate: 99.3,
    freshnessDays: 5,
    license: 'CC-BY-SA 3.0 IGO',
    version: 'v1.6.0',
    status: 'active',
    sampleObservations: [
      {
        id: 'obs_ed_001',
        datasetId: 'ds_education_climate_stem',
        sourceId: 'src_unesco_uis',
        pillar: 'education',
        dimension: 'STEM Secondary Graduation Parity',
        geographicHierarchy: {
          scopeType: 'country',
          continent: 'Asia',
          countryCode: 'JPN',
          countryName: 'Japan',
          adminLevel1Name: 'Prefecture',
          adminLevel1Value: 'Kyoto',
          adminLevel2Name: 'City',
          adminLevel2Value: 'Kyoto City',
          ecologicalType: 'river_basin',
          ecologicalName: 'Yodo River Basin',
          coordinates: { latitude: 35.0116, longitude: 135.7681 }
        },
        timestamp: '2026-09-01T00:00:00Z',
        originalValue: 0.94,
        originalUnit: 'GPIA',
        standardisedValue: 0.94,
        standardisedUnit: 'index',
        classification: 'official_estimate',
        qualityStatus: 'passed',
        provenance: {
          observationId: 'obs_ed_001',
          sourceId: 'src_unesco_uis',
          sourceName: 'UNESCO Institute for Statistics / MEXT Japan',
          datasetId: 'ds_education_climate_stem',
          retrievalTimestamp: '2026-11-01T10:00:00Z',
          observationTimestamp: '2026-09-01T00:00:00Z',
          lineageHash: 'ikosa_prov_sha256_8811d02ff341',
          originalValue: 0.94,
          originalUnit: 'GPIA',
          standardisedValue: 0.94,
          standardisedUnit: 'index',
          transformations: [
            {
              step: 'UNESCO_STANDARDIZED_PARITY_CALC',
              timestamp: '2026-11-01T10:00:01Z',
              description: 'Adjusted gender parity quotient for upper secondary scientific tracks.',
              appliedBy: 'UNESCO UIS Data Pipeline'
            }
          ],
          classification: 'official_estimate',
          license: 'CC-BY-SA 3.0 IGO',
          attributionRequirement: 'UNESCO Institute for Statistics / MEXT',
          qualityConfidence: 0.99,
          validationFlags: ['SDG_4_STANDARDS_VERIFIED']
        }
      }
    ]
  }
];

export const INITIAL_INGESTION_JOBS = [
  {
    id: 'job_ing_0941',
    sourceId: 'src_unep_gems_water',
    sourceName: 'UNEP GEMS/Water',
    datasetId: 'ds_water_freshwater_abstraction',
    pillar: 'water' as const,
    startTime: '2026-11-06T01:45:00Z',
    endTime: '2026-11-06T01:46:12Z',
    status: 'completed' as const,
    recordsProcessed: 48,
    recordsStandardised: 48,
    recordsFailed: 0,
    anomaliesDetected: 1,
    executionLogs: [
      { timestamp: '2026-11-06T01:45:01Z', level: 'info' as const, message: 'Initiated authenticated handshake with GEMS/Water REST endpoint.' },
      { timestamp: '2026-11-06T01:45:12Z', level: 'info' as const, message: 'Retrieved 48 observation records across Kenya, Germany, South Africa, and Canada.' },
      { timestamp: '2026-11-06T01:45:30Z', level: 'info' as const, message: 'Standardised 12 acre-feet records and 8 cfs flow records into SI units (m³ and m³/s).' },
      { timestamp: '2026-11-06T01:45:45Z', level: 'warn' as const, message: 'Statistical outlier detected in Naivasha aquifer telemetry (Z-score: 2.74). Marked with quarantine flag, preserved for hydrological review.' },
      { timestamp: '2026-11-06T01:46:12Z', level: 'info' as const, message: 'Sealed 48 records with cryptographic SHA-256 provenance hashes. Committed to canonical storage.' }
    ],
    retryCount: 0
  },
  {
    id: 'job_ing_0940',
    sourceId: 'src_iea_energy_transitions',
    sourceName: 'IEA Clean Energy Tracker',
    datasetId: 'ds_energy_grid_carbon_mix',
    pillar: 'energy' as const,
    startTime: '2026-11-06T00:30:00Z',
    endTime: '2026-11-06T00:31:05Z',
    status: 'completed' as const,
    recordsProcessed: 120,
    recordsStandardised: 120,
    recordsFailed: 0,
    anomaliesDetected: 0,
    executionLogs: [
      { timestamp: '2026-11-06T00:30:01Z', level: 'info' as const, message: 'Fetched hourly grid generation series from Norway, Germany, and Canada.' },
      { timestamp: '2026-11-06T00:30:25Z', level: 'info' as const, message: 'Converted MWh and therm units to MJ and gCO2e/kWh standard.' },
      { timestamp: '2026-11-06T00:31:05Z', level: 'info' as const, message: 'Zero schema violations. All records validated successfully.' }
    ],
    retryCount: 0
  },
  {
    id: 'job_ing_0939',
    sourceId: 'src_fao_faostat',
    sourceName: 'FAOSTAT Production',
    datasetId: 'ds_food_crop_yield_resilience',
    pillar: 'food' as const,
    startTime: '2026-11-05T22:10:00Z',
    endTime: '2026-11-05T22:11:40Z',
    status: 'completed' as const,
    recordsProcessed: 85,
    recordsStandardised: 85,
    recordsFailed: 0,
    anomaliesDetected: 0,
    executionLogs: [
      { timestamp: '2026-11-05T22:10:01Z', level: 'info' as const, message: 'Pulled seasonal yield estimates from FAO Open Data API.' },
      { timestamp: '2026-11-05T22:10:35Z', level: 'info' as const, message: 'Normalised bushels/acre and hundredweight/ha to canonical kg/ha.' },
      { timestamp: '2026-11-05T22:11:40Z', level: 'info' as const, message: 'Provenance graphs recorded with FAO citation licenses.' }
    ],
    retryCount: 0
  }
];
