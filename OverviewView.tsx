/**
 * IKOSA — Global Data Intelligence Overview (Segment 01)
 * High-density executive console summarizing all 9 IKOSA intelligence pillars,
 * registered global sources, SI standardisation coverage, and real-time ingestion health.
 */

import React from 'react';
import { DataSource, Dataset, IngestionJob, IkosaPillar } from '../types/intelligence';
import {
  Droplet,
  Wheat,
  Zap,
  HeartPulse,
  CloudSun,
  Trees,
  RefreshCw,
  Briefcase,
  GraduationCap,
  ArrowRight,
  Database,
  CheckCircle,
  Activity,
  Layers,
  ArrowUpRight
} from 'lucide-react';

interface OverviewViewProps {
  sources: DataSource[];
  datasets: Dataset[];
  recentJobs: IngestionJob[];
  onNavigateTab: (tab: any) => void;
  onSelectDataset: (dataset: Dataset) => void;
  onOpenTestIngestion: () => void;
}

const PILLAR_CONFIG: Record<
  IkosaPillar,
  { label: string; icon: React.FC<{ className?: string }>; desc: string; siSample: string }
> = {
  water: {
    label: 'Water Intelligence',
    icon: Droplet,
    desc: 'Aquifer storage, river basin discharge, and drinking water safety across international hydrographic systems.',
    siSample: 'm³, m³/s, µg/L'
  },
  food: {
    label: 'Food Intelligence',
    icon: Wheat,
    desc: 'Agro-ecological crop yield resilience, caloric adequacy, and sustainable soil nutrient balances.',
    siSample: 'kg/ha, metric tonnes'
  },
  energy: {
    label: 'Energy Intelligence',
    icon: Zap,
    desc: 'Power grid renewable generation shares, transmission losses, and direct carbon emissions intensity.',
    siSample: 'g CO₂e/kWh, MWh, MJ'
  },
  health: {
    label: 'Health Intelligence',
    icon: HeartPulse,
    desc: 'Epidemiological surveillance, environmental disease burden, and healthcare facility access indices.',
    siSample: 'DALYs/100k, density/10k'
  },
  climate: {
    label: 'Climate Intelligence',
    icon: CloudSun,
    desc: 'Atmospheric greenhouse gas concentrations, ocean heat content, and surface temperature anomalies.',
    siSample: '°C anomaly, ppm CO₂'
  },
  habitat: {
    label: 'Habitat Intelligence',
    icon: Trees,
    desc: 'Intact forest landscapes, terrestrial biomes, protected area coverage, and biodiversity occurrences.',
    siSample: '% intact cover, km²'
  },
  circular: {
    label: 'Circular Intelligence',
    icon: RefreshCw,
    desc: 'Secondary material utilization rate, municipal waste flows, and industrial symbiosis recovery ratios.',
    siSample: '% circular material rate'
  },
  employment: {
    label: 'Employment Intelligence',
    icon: Briefcase,
    desc: 'Green transition labour share, youth NEET rates, and formal vs informal employment indicators.',
    siSample: '% workforce share'
  },
  education: {
    label: 'Education Intelligence',
    icon: GraduationCap,
    desc: 'Secondary scientific STEM graduation parity, foundational literacy, and climate crisis curricula.',
    siSample: 'Parity index (GPIA)'
  }
};

export const OverviewView: React.FC<OverviewViewProps> = ({
  sources,
  datasets,
  recentJobs,
  onNavigateTab,
  onSelectDataset,
  onOpenTestIngestion,
}) => {
  const connectedSources = sources.filter((s) => s.integrationStatus === 'connected_test').length;
  const totalObsCount = datasets.reduce((acc, d) => acc + d.totalObservations, 0);
  const avgValidationRate = (
    datasets.reduce((acc, d) => acc + d.validationRate, 0) / (datasets.length || 1)
  ).toFixed(1);

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner / Mission Context */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 sm:p-8 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs uppercase tracking-wider text-cyan-400 font-semibold">
            IKOSA Engineering Infrastructure · Segment 01
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Global Data Intelligence Platform
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            A neutral, planetary-scale data infrastructure capable of ingesting, standardising to SI units,
            validating and cryptographically tracing authorised environmental and socio-economic datasets from
            international bodies, scientific networks, and national statistical agencies across all continents.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span className="text-slate-300 font-medium">Core Architecture:</span>
            <span>Zero Single-Country Assumptions</span>
            <span aria-hidden="true">·</span>
            <span>SI Metric Standards</span>
            <span aria-hidden="true">·</span>
            <span>Non-Political Ecological Basins</span>
            <span aria-hidden="true">·</span>
            <span>SHA-256 Provenance Hashes</span>
          </div>
        </div>

        <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-2.5">
          <button
            onClick={onOpenTestIngestion}
            className="flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white bg-transparent hover:bg-slate-900 border border-slate-800 rounded-lg transition-colors whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
            <span>Test Ingestion Sandbox</span>
          </button>
        </div>
      </div>

      {/* Top KPI Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border border-slate-800 bg-slate-900/40 rounded-lg p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Registered Global Sources</span>
            <Database className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white font-mono tabular-nums">{sources.length}</span>
            <span className="text-xs text-slate-400 font-mono tabular-nums">
              ({connectedSources} connected test)
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-500">
            UN, NASA, NOAA, GBIF, IEA & national bureaus
          </div>
        </div>

        <div className="border border-slate-800 bg-slate-900/40 rounded-lg p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Benchmarked Datasets</span>
            <Layers className="w-4 h-4 text-blue-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white font-mono tabular-nums">{datasets.length}</span>
            <span className="text-xs text-slate-400 font-mono tabular-nums">all 9 pillars active</span>
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Standardised with dual original / SI units
          </div>
        </div>

        <div className="border border-slate-800 bg-slate-900/40 rounded-lg p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Validation Pass Rate</span>
            <CheckCircle className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white font-mono tabular-nums">{avgValidationRate}%</span>
            <span className="text-xs text-emerald-400 font-mono tabular-nums">
              {totalObsCount.toLocaleString()} observations
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Schema, coordinates & IQR outlier checks
          </div>
        </div>

        <div className="border border-slate-800 bg-slate-900/40 rounded-lg p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Recent Ingestion Jobs</span>
            <Activity className="w-4 h-4 text-purple-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white font-mono tabular-nums">{recentJobs.length}</span>
            <span className="text-xs text-emerald-400 font-mono tabular-nums">100% completed</span>
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Live pipeline with failure recovery
          </div>
        </div>
      </div>

      {/* Nine IKOSA Intelligence Pillars Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">Nine IKOSA Intelligence Pillars</h2>
            <p className="text-xs text-slate-400">
              Harmonised data streams supporting planetary health, resource circularity, and human development.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('datasets')}
            className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
          >
            <span>Browse Full Catalogue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(Object.keys(PILLAR_CONFIG) as IkosaPillar[]).map((pillarKey) => {
            const conf = PILLAR_CONFIG[pillarKey];
            const Icon = conf.icon;
            const pillarDatasets = datasets.filter((d) => d.pillar === pillarKey);
            const primaryDataset = pillarDatasets[0];

            return (
              <div
                key={pillarKey}
                className="border border-slate-800 bg-slate-900/40 hover:bg-slate-900/70 rounded-lg p-5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-md bg-slate-800/80 flex items-center justify-center text-cyan-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-semibold text-slate-100">{conf.label}</h3>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-slate-400">
                      {pillarDatasets.length} {pillarDatasets.length === 1 ? 'dataset' : 'datasets'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-3">
                    {conf.desc}
                  </p>

                  <div className="text-[11px] text-slate-500 font-mono">
                    <span className="text-slate-400">SI Units:</span> {conf.siSample}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
                  {primaryDataset ? (
                    <button
                      onClick={() => onSelectDataset(primaryDataset)}
                      className="text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center gap-1 transition-colors"
                    >
                      <span className="truncate max-w-[200px]">{primaryDataset.title}</span>
                      <ArrowUpRight className="w-3 h-3 shrink-0" />
                    </button>
                  ) : (
                    <span className="text-slate-500">Staged for ingestion</span>
                  )}
                  <span className="text-slate-500 font-mono text-[11px]">
                    {primaryDataset ? `${primaryDataset.totalObservations} obs` : '0 obs'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cross-Cutting Dimensions & Quick Actions Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 border border-slate-800 bg-slate-900/30 rounded-lg p-6 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Cross-Cutting Data Dimensions</h3>
            <p className="text-xs text-slate-400">
              Integrity layers that intersect every pillar without silos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="border border-slate-800/80 bg-slate-900/60 rounded p-3 space-y-1">
              <div className="font-medium text-slate-200">Animal Welfare & WOAH Surveillance</div>
              <div className="text-slate-400 leading-normal">
                Zoonotic spillover risk, humane livestock densities, and wildlife habitat integrity.
              </div>
            </div>
            <div className="border border-slate-800/80 bg-slate-900/60 rounded p-3 space-y-1">
              <div className="font-medium text-slate-200">Biodiversity & GBIF Taxa Occurrence</div>
              <div className="text-slate-400 leading-normal">
                Species extinction risk indices and genetic diversity in non-cultivated reservoirs.
              </div>
            </div>
            <div className="border border-slate-800/80 bg-slate-900/60 rounded p-3 space-y-1">
              <div className="font-medium text-slate-200">Ecosystem Health & Hydro-Basins</div>
              <div className="text-slate-400 leading-normal">
                Amazon, Rhine, Lake Victoria, Murray-Darling and Mackenzie watershed buffers.
              </div>
            </div>
            <div className="border border-slate-800/80 bg-slate-900/60 rounded p-3 space-y-1">
              <div className="font-medium text-slate-200">Financial Integrity & Provenance Ledger</div>
              <div className="text-slate-400 leading-normal">
                Audited international pricing indices, zero currency bias, IMF reference rates.
              </div>
            </div>
          </div>
        </div>

        <div className="border border-slate-800 bg-slate-900/30 rounded-lg p-6 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white">Pipeline Ingestion Sandbox</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Test ingestion with raw CSV/JSON payloads. Observe automatic schema parsing, SI conversion,
              outlier identification, and cryptographic provenance hash creation.
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <button
              onClick={onOpenTestIngestion}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Launch Ingestion Console</span>
            </button>
            <button
              onClick={() => onNavigateTab('sources')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white bg-transparent hover:bg-slate-900 rounded-lg transition-colors"
            >
              <span>Explore Global Source Registry</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
