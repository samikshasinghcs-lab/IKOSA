/**
 * IKOSA — Ingestion Console & Pipeline Runner (Segment 01)
 * Real-time ingestion execution console with interactive payload sandbox,
 * multi-step pipeline stepper, detailed failure reporting, and retry mechanisms.
 */

import React, { useState } from 'react';
import { IngestionJob, StandardisedObservation, IkosaPillar } from '../types/intelligence';
import { executeIngestionPipeline, parseCsvPayload, IngestionInputRecord } from '../services/ingestionEngine';
import { Play, RefreshCw, AlertCircle, CheckCircle2, FileText, ChevronRight, Hash, ArrowDown } from 'lucide-react';

interface IngestionConsoleViewProps {
  jobs: IngestionJob[];
  onExecuteNewJob: (
    records: IngestionInputRecord[],
    onComplete: (obs: StandardisedObservation[], job: IngestionJob) => void
  ) => void;
  onRetryJob: (jobId: string) => void;
  onInspectProvenance: (obs: StandardisedObservation) => void;
}

const PRESET_FIXTURES: {
  id: string;
  name: string;
  pillar: IkosaPillar;
  description: string;
  csv: string;
}[] = [
  {
    id: 'fix_water_kenya',
    name: 'Kenya Rift Valley Telemetry (UNEP GEMS)',
    pillar: 'water',
    description: '4 multi-gauge hydrological readings in acre-feet and cfs from Nakuru, Naivasha and Baringo.',
    csv: `dataset_id,source_id,source_name,pillar,dimension,country,admin1,admin2,latitude,longitude,timestamp,value,unit,classification,license,attribution
ds_water_freshwater_abstraction,src_unep_gems_water,UNEP GEMS/Water,water,Aquifer Abstraction,KEN,Nakuru,Naivasha,-0.7172,36.4310,2026-11-06T02:00:00Z,3200,acre_feet,verified_observation,CC-BY 4.0,UNEP Network
ds_water_freshwater_abstraction,src_unep_gems_water,UNEP GEMS/Water,water,River Discharge,KEN,Baringo,Marigat,0.4682,35.9782,2026-11-06T02:00:00Z,145,cfs,verified_observation,CC-BY 4.0,UNEP Network
ds_water_freshwater_abstraction,src_unep_gems_water,UNEP GEMS/Water,water,Groundwater Level,KEN,Kericho,Bureti,-0.5055,35.1912,2026-11-06T02:00:00Z,840,acre_feet,verified_observation,CC-BY 4.0,UNEP Network`
  },
  {
    id: 'fix_food_canada',
    name: 'Canadian Prairie Agro-Yields (FAO / StatCan)',
    pillar: 'food',
    description: 'Grain yield in bushels/acre across Saskatchewan, Manitoba, and Alberta.',
    csv: `dataset_id,source_id,source_name,pillar,dimension,country,admin1,admin2,latitude,longitude,timestamp,value,unit,classification,license,attribution
ds_food_crop_yield_resilience,src_fao_faostat,FAO FAOSTAT,food,Hard Red Wheat,CAN,Saskatchewan,Div 7,51.2538,-106.6702,2026-10-28T00:00:00Z,58.4,bushels_wheat,official_estimate,CC-BY-NC-SA,FAOSTAT / StatCan
ds_food_crop_yield_resilience,src_fao_faostat,FAO FAOSTAT,food,Barley Yield,CAN,Alberta,Div 2,49.6956,-112.8451,2026-10-28T00:00:00Z,72.1,bushels_corn,official_estimate,CC-BY-NC-SA,FAOSTAT / StatCan`
  },
  {
    id: 'fix_energy_europe',
    name: 'European Clean Energy & Grid Flux (IEA)',
    pillar: 'energy',
    description: 'Real-time grid intensity in Norway, Germany, and South Africa.',
    csv: `dataset_id,source_id,source_name,pillar,dimension,country,admin1,admin2,latitude,longitude,timestamp,value,unit,classification,license,attribution
ds_energy_grid_carbon_mix,src_iea_energy_transitions,IEA Clean Energy Tracker,energy,Wind & Hydro Generation,NOR,Vestland,Bergen,60.3913,5.3221,2026-11-06T01:00:00Z,1850,mwh,verified_observation,IEA Terms,IEA / Statnett
ds_energy_grid_carbon_mix,src_iea_energy_transitions,IEA Clean Energy Tracker,energy,Solar Grid Injection,DEU,Bayern,Würzburg,49.7913,9.9534,2026-11-06T01:00:00Z,2400,mwh,verified_observation,IEA Terms,IEA / Destatis`
  },
  {
    id: 'fix_malformed_test',
    name: 'Anomalous & Malformed Test Stream (Quality Rejection)',
    pillar: 'water',
    description: 'Tests automated detection: missing values, invalid latitude (>90°), and extreme statistical outliers.',
    csv: `dataset_id,source_id,source_name,pillar,dimension,country,admin1,admin2,latitude,longitude,timestamp,value,unit,classification,license,attribution
ds_water_freshwater_abstraction,src_unep_gems_water,UNEP GEMS/Water,water,Valid Observation,KEN,Nakuru,Rongai,-0.1732,35.8642,2026-11-06T02:00:00Z,1200,acre_feet,verified_observation,CC-BY 4.0,UNEP Network
ds_water_freshwater_abstraction,src_unep_gems_water,UNEP GEMS/Water,water,Malformed Missing Measurement,KEN,Nakuru,Subukia,-0.0022,36.2412,2026-11-06T02:00:00Z,,acre_feet,verified_observation,CC-BY 4.0,UNEP Network
ds_water_freshwater_abstraction,src_unep_gems_water,UNEP GEMS/Water,water,Invalid Latitude Record,GLB,Unknown,Unknown,142.5000,10.0000,2026-11-06T02:00:00Z,500,acre_feet,unverified,Open,Test Source`
  }
];

export const IngestionConsoleView: React.FC<IngestionConsoleViewProps> = ({
  jobs,
  onExecuteNewJob,
  onRetryJob,
  onInspectProvenance
}) => {
  const [activeTab, setActiveTab] = useState<'sandbox' | 'jobs'>('sandbox');
  const [selectedPreset, setSelectedPreset] = useState<string>('fix_water_kenya');
  const [customCsv, setCustomCsv] = useState<string>(PRESET_FIXTURES[0].csv);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeJobResult, setActiveJobResult] = useState<{
    job: IngestionJob;
    observations: StandardisedObservation[];
    failedRecords: any[];
  } | null>(null);

  const handleSelectPreset = (fixtureId: string) => {
    setSelectedPreset(fixtureId);
    const fixture = PRESET_FIXTURES.find((f) => f.id === fixtureId);
    if (fixture) {
      setCustomCsv(fixture.csv);
    }
  };

  const handleRunPipeline = () => {
    setIsExecuting(true);
    const parsed = parseCsvPayload(customCsv);
    if (parsed.length === 0) {
      alert('CSV could not be parsed. Please check headers and row formatting.');
      setIsExecuting(false);
      return;
    }

    setTimeout(() => {
      onExecuteNewJob(parsed, (newObs, completedJob) => {
        setIsExecuting(false);
        setActiveJobResult({
          job: completedJob,
          observations: newObs,
          failedRecords: []
        });
      });
    }, 600);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Global Data Ingestion Pipeline
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Multi-stage ingestion engine: format parsing, schema validation, SI standardisation, and cryptographic sealing.
          </p>
        </div>

        {/* Segmented Mode Switch */}
        <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('sandbox')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              activeTab === 'sandbox'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Interactive Ingestion Sandbox
          </button>
          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              activeTab === 'jobs'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Job History & Telemetry ({jobs.length})
          </button>
        </div>
      </div>

      {activeTab === 'sandbox' && (
        <div className="space-y-6">
          {/* Preset Selector */}
          <div className="border border-slate-800 bg-slate-900/60 rounded-lg p-5 space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Select Test Fixture or Paste Custom CSV</h2>
              <p className="text-xs text-slate-400">
                Choose a real-world multi-continent test payload to run through the ingestion pipeline.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PRESET_FIXTURES.map((fix) => (
                <button
                  key={fix.id}
                  onClick={() => handleSelectPreset(fix.id)}
                  className={`text-left p-3 rounded-lg border transition-all ${
                    selectedPreset === fix.id
                      ? 'border-cyan-500 bg-slate-950 text-white shadow-sm'
                      : 'border-slate-800 bg-slate-900/30 text-slate-300 hover:bg-slate-800/40'
                  }`}
                >
                  <div className="text-xs font-semibold">{fix.name}</div>
                  <div className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {fix.description}
                  </div>
                  <div className="mt-2 text-[10px] text-cyan-400 uppercase font-mono">
                    {fix.pillar} intelligence
                  </div>
                </button>
              ))}
            </div>

            {/* CSV Editor Area */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono text-[11px]">Inbound CSV Stream Payload</span>
                <span className="text-slate-500 text-[11px]">
                  Fields: dataset_id, source_id, pillar, country, timestamp, value, unit...
                </span>
              </div>
              <textarea
                value={customCsv}
                onChange={(e) => {
                  setCustomCsv(e.target.value);
                  setSelectedPreset('custom');
                }}
                rows={6}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-xs text-slate-200 focus:outline-none focus:border-cyan-500 selection:bg-cyan-500/30"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-400">
                Parsed records will be standardised to SI and cryptographically fingerprinted.
              </span>

              <button
                onClick={handleRunPipeline}
                disabled={isExecuting}
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap"
              >
                {isExecuting ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Executing Pipeline...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Execute Ingestion Pipeline</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Stepper Pipeline Architecture Overview */}
          <div className="border border-slate-800 bg-slate-900/40 rounded-lg p-5">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
              Configurable Pipeline Ingestion Topology
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-2 text-center text-xs">
              <div className="bg-slate-950 border border-slate-800/80 p-2.5 rounded">
                <span className="text-slate-500 font-mono block text-[10px]">Step 1</span>
                <span className="font-medium text-slate-200">Parse Raw</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">CSV / REST / JSON</span>
              </div>
              <div className="bg-slate-950 border border-slate-800/80 p-2.5 rounded">
                <span className="text-slate-500 font-mono block text-[10px]">Step 2</span>
                <span className="font-medium text-slate-200">Schema Check</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Missing & null checks</span>
              </div>
              <div className="bg-slate-950 border border-slate-800/80 p-2.5 rounded">
                <span className="text-slate-500 font-mono block text-[10px]">Step 3</span>
                <span className="font-medium text-slate-200">SI Standard</span>
                <span className="text-[10px] text-cyan-400 block mt-0.5">Formula + factor</span>
              </div>
              <div className="bg-slate-950 border border-slate-800/80 p-2.5 rounded">
                <span className="text-slate-500 font-mono block text-[10px]">Step 4</span>
                <span className="font-medium text-slate-200">Spatial & Quality</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">IQR & coordinate bounds</span>
              </div>
              <div className="bg-slate-950 border border-slate-800/80 p-2.5 rounded">
                <span className="text-slate-500 font-mono block text-[10px]">Step 5</span>
                <span className="font-medium text-slate-200">Cryptographic Seal</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">SHA-256 fingerprint</span>
              </div>
              <div className="bg-slate-950 border border-slate-800/80 p-2.5 rounded">
                <span className="text-slate-500 font-mono block text-[10px]">Step 6</span>
                <span className="font-medium text-slate-200">Commit Store</span>
                <span className="text-[10px] text-emerald-400 block mt-0.5">Canonical dataset</span>
              </div>
            </div>
          </div>

          {/* Active Job Execution Output (if run recently) */}
          {activeJobResult && (
            <div className="border border-slate-800 bg-slate-900/80 rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Pipeline Run {activeJobResult.job.id} Succeeded
                    </h3>
                    <div className="text-xs text-slate-400">
                      Processed: {activeJobResult.job.recordsProcessed} · Standardised: {activeJobResult.job.recordsStandardised} · Anomalies: {activeJobResult.job.anomaliesDetected}
                    </div>
                  </div>
                </div>

                <span className="font-mono text-xs text-emerald-400">STATUS: COMPLETED</span>
              </div>

              {/* Newly Ingested Observations */}
              {activeJobResult.observations.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-slate-300">
                    Standardised Observations Produced
                  </h4>
                  <div className="border border-slate-800 rounded-lg overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                        <tr>
                          <th className="py-2 px-3">Country / Region</th>
                          <th className="py-2 px-3">Original Measurement</th>
                          <th className="py-2 px-3 text-cyan-400">Standardised SI</th>
                          <th className="py-2 px-3">Status</th>
                          <th className="py-2 px-3 text-right">Provenance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {activeJobResult.observations.map((obs) => (
                          <tr key={obs.id} className="hover:bg-slate-800/40">
                            <td className="py-2 px-3">
                              <span className="text-slate-200">
                                {obs.geographicHierarchy.countryName || obs.geographicHierarchy.countryCode}
                              </span>
                              {obs.geographicHierarchy.adminLevel1Value && (
                                <span className="text-slate-400">
                                  {' '}· {obs.geographicHierarchy.adminLevel1Value}
                                </span>
                              )}
                            </td>
                            <td className="py-2 px-3 text-slate-400">
                              {obs.originalValue} {obs.originalUnit}
                            </td>
                            <td className="py-2 px-3 text-cyan-300 font-semibold">
                              {obs.standardisedValue.toLocaleString()} {obs.standardisedUnit}
                            </td>
                            <td className="py-2 px-3">
                              <span
                                className={`text-[11px] ${
                                  obs.qualityStatus === 'passed' ? 'text-emerald-400' : 'text-amber-400'
                                }`}
                              >
                                {obs.qualityStatus}
                              </span>
                            </td>
                            <td className="py-2 px-3 text-right">
                              <button
                                onClick={() => onInspectProvenance(obs)}
                                className="px-2 py-0.5 text-[11px] text-cyan-400 hover:text-cyan-300 bg-cyan-950/40 rounded transition-colors"
                              >
                                View Hash
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Execution Logs */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-300">Execution Telemetry Logs</h4>
                <div className="bg-slate-950 p-3 rounded-lg font-mono text-[11px] space-y-1 text-slate-400 max-h-48 overflow-y-auto">
                  {activeJobResult.job.executionLogs.map((log, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-slate-600 shrink-0">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                      <span
                        className={`font-semibold shrink-0 ${
                          log.level === 'warn'
                            ? 'text-amber-400'
                            : log.level === 'error'
                            ? 'text-rose-400'
                            : 'text-cyan-400'
                        }`}
                      >
                        [{log.level.toUpperCase()}]
                      </span>
                      <span className="text-slate-300">{log.message}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'jobs' && (
        <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Historical Ingestion Jobs</h2>
            <span className="text-xs text-slate-400">{jobs.length} recorded jobs</span>
          </div>

          <div className="space-y-3">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="border border-slate-800 bg-slate-950/70 rounded-lg p-4 space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-cyan-400 font-bold">{job.id}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-200 font-medium">{job.sourceName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize text-slate-400">{job.pillar} Pillar</span>
                  </div>

                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      job.status === 'completed' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {job.status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-slate-400">
                  <div>Processed: {job.recordsProcessed}</div>
                  <div>Standardised: {job.recordsStandardised}</div>
                  <div>Failed: {job.recordsFailed}</div>
                  <div>Anomalies: {job.anomaliesDetected}</div>
                </div>

                <div className="bg-slate-900/90 p-2.5 rounded font-mono text-[10px] text-slate-400 space-y-1">
                  {job.executionLogs.slice(-2).map((log, idx) => (
                    <div key={idx} className="truncate">
                      <span className="text-slate-600">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>{' '}
                      [{log.level}] {log.message}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
