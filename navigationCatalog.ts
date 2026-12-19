/**
 * IKOSA — Plain-English Category Navigation & 3D Scene Catalog
 *
 * Groups all 20 platform modules into 5 easy-to-scan categories and maps every
 * element to its own procedural 3D animated scene.
 */

export type NavigationTab =
  | 'overview'
  | 'segment01'
  | 'segment02'
  | 'segment03'
  | 'segment04'
  | 'segment05'
  | 'segment06'
  | 'segment07'
  | 'segment08'
  | 'segment09'
  | 'segment10'
  | 'segment11'
  | 'segment12'
  | 'segment13'
  | 'segment14'
  | 'segment15'
  | 'segment16'
  | 'segment17'
  | 'segment18'
  | 'segment19'
  | 'segment20'
  | 'sources'
  | 'datasets'
  | 'ingestion'
  | 'quality'
  | 'geography';

export type CategoryId = 'planet' | 'systems' | 'society' | 'analytics' | 'data';

export type ElementSceneId =
  | 'earth-home'
  | 'water'
  | 'forest'
  | 'climate'
  | 'wildlife'
  | 'regeneration'
  | 'food'
  | 'energy'
  | 'health'
  | 'circular'
  | 'jobs'
  | 'education'
  | 'geography'
  | 'graph'
  | 'forecast'
  | 'scenarios'
  | 'optimization'
  | 'data-hub'
  | 'quality'
  | 'privacy'
  | 'impact';

export interface ModuleItem {
  id: NavigationTab;
  shortLabel: string;
  title: string;
  summary: string;
  sceneId: ElementSceneId;
  category: CategoryId;
  accentHex: string;
  bgGradient: string;
  defaultHighlights: string[];
}

export interface CategoryGroup {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  accentHex: string;
  defaultTab: NavigationTab;
  modules: ModuleItem[];
}

export const OVERVIEW_SCENE: ModuleItem = {
  id: 'overview',
  shortLabel: 'Home',
  title: 'IKOSA',
  summary: 'Planetary intelligence across water, forests, clean energy, climate, and human systems — each in live interactive 3D.',
  sceneId: 'earth-home',
  category: 'planet',
  accentHex: '#38bdf8',
  bgGradient: 'radial-gradient(circle at 65% 42%, #07385c 0%, #031528 52%, #010914 100%)',
  defaultHighlights: ['Animated Earth', '5 clear categories', '20 live 3D worlds']
};

export const CATEGORIES: CategoryGroup[] = [
  {
    id: 'planet',
    label: 'Planet & Nature',
    shortLabel: 'Planet',
    description: 'Waterways, living forests, weather systems, wildlife, and ecosystem recovery.',
    accentHex: '#2dd4bf',
    defaultTab: 'segment05',
    modules: [
      {
        id: 'segment05',
        shortLabel: 'Water',
        title: 'Water Intelligence',
        summary: 'Swirling teal ocean plume, rising glass bubbles, river basins, aquifers, and drinking water safety.',
        sceneId: 'water',
        category: 'planet',
        accentHex: '#2dd4bf',
        bgGradient: 'linear-gradient(155deg, #036972 0%, #024958 45%, #011f2c 100%)',
        defaultHighlights: ['River basins', 'Aquifer reserves', 'Water quality']
      },
      {
        id: 'segment10',
        shortLabel: 'Forest',
        title: 'Forests & Habitats',
        summary: 'Living canopies, intact biomes, urban settlements, and wildlife corridors.',
        sceneId: 'forest',
        category: 'planet',
        accentHex: '#34d399',
        bgGradient: 'linear-gradient(160deg, #0c4d3e 0%, #07332b 52%, #031915 100%)',
        defaultHighlights: ['Canopy cover', 'Protected biomes', 'Corridors']
      },
      {
        id: 'segment09',
        shortLabel: 'Climate',
        title: 'Climate & Weather',
        summary: 'Global temperature shifts, storms, emissions, and climate adaptation efforts.',
        sceneId: 'climate',
        category: 'planet',
        accentHex: '#38bdf8',
        bgGradient: 'linear-gradient(160deg, #0b4f78 0%, #083052 52%, #04172b 100%)',
        defaultHighlights: ['Atmospheric bands', 'Extreme events', 'Emissions']
      },
      {
        id: 'segment18',
        shortLabel: 'Wildlife',
        title: 'Animal Life',
        summary: 'Protected species populations, habitat safety, and humane welfare monitoring.',
        sceneId: 'wildlife',
        category: 'planet',
        accentHex: '#5eead4',
        bgGradient: 'linear-gradient(160deg, #0a5c63 0%, #063844 52%, #021c24 100%)',
        defaultHighlights: ['Species tracking', 'Safe coordinates', 'Welfare checks']
      },
      {
        id: 'segment19',
        shortLabel: 'Regeneration',
        title: 'Earth Regeneration',
        summary: 'Damage prevented, ecosystems repaired, and long-term native species recovery.',
        sceneId: 'regeneration',
        category: 'planet',
        accentHex: '#4ade80',
        bgGradient: 'linear-gradient(160deg, #0f5132 0%, #093524 52%, #031a13 100%)',
        defaultHighlights: ['Damage repaired', 'Native survival', 'Soil renewal']
      }
    ]
  },
  {
    id: 'systems',
    label: 'Human Systems',
    shortLabel: 'Systems',
    description: 'Food production, clean energy, public health, and waste-free circular loops.',
    accentHex: '#38bdf8',
    defaultTab: 'segment06',
    modules: [
      {
        id: 'segment06',
        shortLabel: 'Food',
        title: 'Food & Farms',
        summary: 'Crop yields, food security, cold-chain storage, fisheries, and sustainable diets.',
        sceneId: 'food',
        category: 'systems',
        accentHex: '#facc15',
        bgGradient: 'linear-gradient(160deg, #4b5c25 0%, #2b3c1b 52%, #0f1d14 100%)',
        defaultHighlights: ['Crop harvests', 'Cold chain', 'Food access']
      },
      {
        id: 'segment07',
        shortLabel: 'Energy',
        title: 'Clean Energy',
        summary: 'Wind, solar, grid storage, electricity access, and clean power transitions.',
        sceneId: 'energy',
        category: 'systems',
        accentHex: '#fbbf24',
        bgGradient: 'linear-gradient(160deg, #0d4b63 0%, #0a2f47 52%, #051829 100%)',
        defaultHighlights: ['Wind & solar', 'Battery storage', 'Grid access']
      },
      {
        id: 'segment08',
        shortLabel: 'Health',
        title: 'Health & Wellbeing',
        summary: 'Healthcare access, environmental health, disease watch, and bio-safety.',
        sceneId: 'health',
        category: 'systems',
        accentHex: '#2dd4bf',
        bgGradient: 'linear-gradient(160deg, #0b5c61 0%, #0a3442 52%, #041926 100%)',
        defaultHighlights: ['Care access', 'Public health', 'Air & water risk']
      },
      {
        id: 'segment11',
        shortLabel: 'Circular',
        title: 'Circular Economy',
        summary: 'Material recovery, plastic reduction, e-waste recycling, and reuse loops.',
        sceneId: 'circular',
        category: 'systems',
        accentHex: '#10b981',
        bgGradient: 'linear-gradient(160deg, #0a594d 0%, #063836 52%, #031c20 100%)',
        defaultHighlights: ['Material loops', 'Waste recovery', 'Symbiosis']
      }
    ]
  },
  {
    id: 'society',
    label: 'Society & People',
    shortLabel: 'Society',
    description: 'Green jobs, education pathways, and interactive geographic regions.',
    accentHex: '#60a5fa',
    defaultTab: 'segment12',
    modules: [
      {
        id: 'segment12',
        shortLabel: 'Jobs',
        title: 'Jobs & Skills',
        summary: 'Labour markets, green career forecasts, fair work standards, and skill matching.',
        sceneId: 'jobs',
        category: 'society',
        accentHex: '#60a5fa',
        bgGradient: 'linear-gradient(160deg, #0f4c6e 0%, #0c2e4a 52%, #051728 100%)',
        defaultHighlights: ['Green careers', 'Skill demand', 'Fair pay']
      },
      {
        id: 'segment13',
        shortLabel: 'Education',
        title: 'Education & Learning',
        summary: 'School access, STEM parity, verified credentials, and career pathways.',
        sceneId: 'education',
        category: 'society',
        accentHex: '#38bdf8',
        bgGradient: 'linear-gradient(160deg, #16486e 0%, #102d4c 52%, #06162b 100%)',
        defaultHighlights: ['School access', 'Credentials', 'Learning paths']
      },
      {
        id: 'segment02',
        shortLabel: 'Maps',
        title: 'Geography & Regions',
        summary: 'Explore countries, watersheds, biophysical zones, and monitoring sites.',
        sceneId: 'geography',
        category: 'society',
        accentHex: '#2dd4bf',
        bgGradient: 'linear-gradient(160deg, #07596e 0%, #05364a 52%, #021a28 100%)',
        defaultHighlights: ['Global regions', 'Watershed zones', 'Site lookups']
      }
    ]
  },
  {
    id: 'analytics',
    label: 'Analytics & Future',
    shortLabel: 'Analytics',
    description: 'How systems connect, future forecasts, stress scenarios, and action plans.',
    accentHex: '#22d3ee',
    defaultTab: 'segment14',
    modules: [
      {
        id: 'segment14',
        shortLabel: 'Connections',
        title: 'System Connections',
        summary: 'Interactive 3D map showing how water, climate, food, and jobs affect each other.',
        sceneId: 'graph',
        category: 'analytics',
        accentHex: '#22d3ee',
        bgGradient: 'linear-gradient(160deg, #0c4d69 0%, #072c45 52%, #031526 100%)',
        defaultHighlights: ['Cause & effect', 'Multi-hop links', 'Ripple chains']
      },
      {
        id: 'segment15',
        shortLabel: 'Forecasts',
        title: 'Future Forecasts',
        summary: 'Time-series models with confidence ranges and honest uncertainty reporting.',
        sceneId: 'forecast',
        category: 'analytics',
        accentHex: '#34d399',
        bgGradient: 'linear-gradient(160deg, #08595f 0%, #063542 52%, #031a24 100%)',
        defaultHighlights: ['Trend horizons', 'Uncertainty bands', 'Model checks']
      },
      {
        id: 'segment16',
        shortLabel: 'Scenarios',
        title: 'What-If Scenarios',
        summary: 'Compare droughts, floods, heatwaves, and preparedness choices side by side.',
        sceneId: 'scenarios',
        category: 'analytics',
        accentHex: '#fbbf24',
        bgGradient: 'linear-gradient(160deg, #0f4f5c 0%, #0b2f3f 52%, #041824 100%)',
        defaultHighlights: ['10 hazard types', 'Branching paths', 'Side-by-side view']
      },
      {
        id: 'segment17',
        shortLabel: 'Plans',
        title: 'Action Plans',
        summary: 'Weigh trade-offs across interventions to maximize positive human and Earth impact.',
        sceneId: 'optimization',
        category: 'analytics',
        accentHex: '#5eead4',
        bgGradient: 'linear-gradient(160deg, #075966 0%, #043646 52%, #021b27 100%)',
        defaultHighlights: ['Trade-off balance', 'Human review', 'Priority list']
      }
    ]
  },
  {
    id: 'data',
    label: 'Data & Trust',
    shortLabel: 'Data',
    description: 'Data sources, ingestion pipelines, quality checks, privacy, and accountability.',
    accentHex: '#2dd4bf',
    defaultTab: 'segment01',
    modules: [
      {
        id: 'segment01',
        shortLabel: 'Data Hub',
        title: 'Global Data Hub',
        summary: 'Browse registered sources, dataset lineage, and live CSV/JSON ingestion tools.',
        sceneId: 'data-hub',
        category: 'data',
        accentHex: '#22d3ee',
        bgGradient: 'linear-gradient(160deg, #045b6b 0%, #023a4a 52%, #011c29 100%)',
        defaultHighlights: ['Source registry', 'Dataset catalogue', 'Ingestion tool']
      },
      {
        id: 'segment03',
        shortLabel: 'Quality',
        title: 'Data Quality',
        summary: 'Validation checks, reproducibility records, and uncertainty scoring.',
        sceneId: 'quality',
        category: 'data',
        accentHex: '#34d399',
        bgGradient: 'linear-gradient(160deg, #06595b 0%, #043841 52%, #021a24 100%)',
        defaultHighlights: ['Pipeline checks', 'Reproducibility', 'Outlier guard']
      },
      {
        id: 'segment04',
        shortLabel: 'Privacy',
        title: 'Privacy & Rules',
        summary: 'Role-based access controls, privacy reviews, and data rights protection.',
        sceneId: 'privacy',
        category: 'data',
        accentHex: '#38bdf8',
        bgGradient: 'linear-gradient(160deg, #0a4966 0%, #072c44 52%, #031626 100%)',
        defaultHighlights: ['Role permissions', 'Privacy reviews', 'Audit trail']
      },
      {
        id: 'segment20',
        shortLabel: 'Impact',
        title: 'Impact & Audits',
        summary: 'Community reports, funding transparency chains, and five-dimensional reviews.',
        sceneId: 'impact',
        category: 'data',
        accentHex: '#5eead4',
        bgGradient: 'linear-gradient(160deg, #08565f 0%, #063541 52%, #021a24 100%)',
        defaultHighlights: ['Community voice', 'Funding ledger', '5D impact']
      }
    ]
  }
];

export const ALL_MODULES: ModuleItem[] = CATEGORIES.flatMap((c) => c.modules);

/** Normalize legacy/alias tab keys (sources, datasets, ingestion, quality, geography). */
export function resolveCanonicalTab(tab: NavigationTab): NavigationTab {
  if (tab === 'sources' || tab === 'datasets' || tab === 'ingestion') return 'segment01';
  if (tab === 'geography') return 'segment02';
  if (tab === 'quality') return 'segment03';
  return tab;
}

export function getModuleForTab(tab: NavigationTab): ModuleItem {
  const canonical = resolveCanonicalTab(tab);
  if (canonical === 'overview') return OVERVIEW_SCENE;
  return ALL_MODULES.find((m) => m.id === canonical) ?? OVERVIEW_SCENE;
}

export function getCategoryForTab(tab: NavigationTab): CategoryGroup | null {
  const canonical = resolveCanonicalTab(tab);
  if (canonical === 'overview') return null;
  return CATEGORIES.find((cat) => cat.modules.some((m) => m.id === canonical)) ?? null;
}

export function getCategoryById(id: CategoryId): CategoryGroup {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}
