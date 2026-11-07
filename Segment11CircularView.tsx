/**
 * IKOSA — Segment 11: Circular Intelligence View
 * 
 * Global circular economy, resource efficiency, material flows, waste streams,
 * plastic pollution, e-waste, industrial symbiosis, and ecosystem impact.
 * 
 * Invariants:
 * - Differentiates primary extraction from secondary recovered materials
 * - Never assumes collected waste or plastic was successfully recycled
 * - Preserves mass-balance limits and highlights unclosed balances
 */

import React, { useState } from 'react';
import {
  Recycle,
  Layers,
  Trash2,
  Cpu,
  Factory,
  Leaf,
  FlaskConical,
  AlertTriangle,
  ArrowRightLeft,
  Info,
  CheckCircle2,
  TrendingUp,
  ShieldAlert
} from 'lucide-react';
import {
  BENCHMARK_MATERIAL_FLOWS,
  BENCHMARK_WASTE_STREAMS,
  BENCHMARK_PLASTIC_POLLUTION,
  BENCHMARK_ELECTRONIC_WASTE,
  BENCHMARK_INDUSTRIAL_SYMBIOSIS,
  BENCHMARK_ORGANIC_RECOVERY,
  BENCHMARK_CIRCULAR_INNOVATIONS,
  BENCHMARK_POLLUTION_ECOSYSTEM,
  BENCHMARK_BATCH3_CROSS_PILLAR_SYNERGIES
} from '../data/batch3Data';

type SubTab =
  | 'materials'
  | 'waste'
  | 'plastic'
  | 'ewaste'
  | 'symbiosis'
  | 'innovation'
  | 'synergies';

export const Segment11CircularView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('materials');
  const [selectedMaterialCategory, setSelectedMaterialCategory] = useState<string>('all');

  const filteredMaterials =
    selectedMaterialCategory === 'all'
      ? BENCHMARK_MATERIAL_FLOWS
      : BENCHMARK_MATERIAL_FLOWS.filter((m) => m.materialCategory === selectedMaterialCategory);

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
                PILLAR 07 · SEGMENT 11
              </span>
              <span className="text-xs text-slate-400">UNEP IRP & Basel Convention Grounded</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
              <Recycle className="w-6 h-6 text-emerald-400" />
              Circular Intelligence & Resource Flows
            </h1>
            <p className="text-sm text-slate-400 max-w-3xl">
              Monitors global physical material throughput, secondary resource recovery rates, waste stream
              fates, riverine plastic leakage, industrial symbiosis exchanges, and hazardous e-waste exposure.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs">
            <div>
              <div className="text-slate-500 font-medium">Avg Circular Material Rate</div>
              <div className="text-lg font-bold text-emerald-400">11.8%</div>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <div className="text-slate-500 font-medium">Documented E-Waste Recycled</div>
              <div className="text-lg font-bold text-amber-400">22.4%</div>
            </div>
          </div>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center gap-1 overflow-x-auto border-t border-slate-800/80 mt-6 pt-3 text-xs font-medium">
          <button
            onClick={() => setActiveSubTab('materials')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'materials'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Material Flows
          </button>
          <button
            onClick={() => setActiveSubTab('waste')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'waste'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Trash2 className="w-3.5 h-3.5" />
            Waste Streams
          </button>
          <button
            onClick={() => setActiveSubTab('plastic')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'plastic'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            Plastic Pollution
          </button>
          <button
            onClick={() => setActiveSubTab('ewaste')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'ewaste'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            E-Waste & Critical Metals
          </button>
          <button
            onClick={() => setActiveSubTab('symbiosis')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'symbiosis'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Factory className="w-3.5 h-3.5" />
            Industrial Symbiosis & Organic
          </button>
          <button
            onClick={() => setActiveSubTab('innovation')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'innovation'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Ecosystem Pollution
          </button>
          <button
            onClick={() => setActiveSubTab('synergies')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'synergies'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            Cross-Pillar Synergies
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: MATERIAL FLOWS */}
      {activeSubTab === 'materials' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">
              Showing economy-wide material flow accounts (EW-MFA) calibrated to Eurostat & UNEP IRP metrics.
            </span>
            <div className="flex items-center gap-2">
              <span className="text-slate-500">Filter Category:</span>
              <select
                value={selectedMaterialCategory}
                onChange={(e) => setSelectedMaterialCategory(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-slate-200 font-mono text-xs focus:outline-none"
              >
                <option value="all">All Categories</option>
                <option value="metal_ores">Metal Ores</option>
                <option value="critical_raw_materials">Critical Raw Materials</option>
                <option value="polymers">Polymers</option>
                <option value="biomass">Biomass</option>
                <option value="non_metallic_minerals">Non-Metallic Minerals</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMaterials.map((m) => (
              <div key={m.flowId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider">
                      {m.countryCode} · {m.reportingYear}
                    </span>
                    <h3 className="font-semibold text-slate-100 text-sm mt-0.5">{m.substanceName}</h3>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {m.materialCategory.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                  <div>
                    <div className="text-slate-500">Domestic Consumption</div>
                    <div className="font-mono font-medium text-slate-200">
                      {(m.domesticMaterialConsumptionTonnes / 1e6).toFixed(2)} Mt
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Secondary Input</div>
                    <div className="font-mono font-medium text-emerald-400">
                      {(m.secondaryRecoveredInputTonnes / 1e6).toFixed(2)} Mt
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Circular Material Rate</div>
                    <div className="font-mono font-semibold text-cyan-400">{m.circularMaterialUseRatePercent}%</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Productivity</div>
                    <div className="font-mono text-slate-300">${m.resourceProductivityUsdPerKg}/kg</div>
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Mass-Balance Closure:</span>
                    <span
                      className={`font-mono ${
                        m.massBalanceClosurePercent !== null && m.massBalanceClosurePercent >= 90
                          ? 'text-emerald-400'
                          : 'text-amber-400'
                      }`}
                    >
                      {m.massBalanceClosurePercent !== null ? `${m.massBalanceClosurePercent}% Verified` : 'Unclosed / Partial'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 italic truncate" title={m.attribution}>
                    Source: {m.attribution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: WASTE STREAMS */}
      {activeSubTab === 'waste' && (
        <div className="space-y-4">
          <div className="bg-slate-900/30 border border-slate-800/80 rounded-lg p-3 text-xs text-slate-400 flex items-start gap-2">
            <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-200 font-medium">Waste Fates Decomposition:</span> Generation, collection,
              sanitary containment, and actual material recycling are audited separately. Dumpsite open-burning is tracked
              as mismanaged leakage.
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-900/40">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 border-b border-slate-800 text-[11px] text-slate-400 uppercase font-mono">
                <tr>
                  <th className="p-3">Territory</th>
                  <th className="p-3">Stream Type</th>
                  <th className="p-3">Annual Gen.</th>
                  <th className="p-3">Collection %</th>
                  <th className="p-3">Recycled</th>
                  <th className="p-3">Composted</th>
                  <th className="p-3">Landfill</th>
                  <th className="p-3">Mismanaged</th>
                  <th className="p-3">Data Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {BENCHMARK_WASTE_STREAMS.map((w) => (
                  <tr key={w.streamId} className="hover:bg-slate-800/30">
                    <td className="p-3 font-semibold text-slate-200">
                      {w.countryCode} · {w.adminRegion}
                    </td>
                    <td className="p-3 text-slate-300">{w.streamType.replace(/_/g, ' ')}</td>
                    <td className="p-3">{(w.annualGenerationTonnes / 1e3).toLocaleString()} kt</td>
                    <td className="p-3 text-cyan-400">{w.formalCollectionRatePercent}%</td>
                    <td className="p-3 text-emerald-400">{(w.recycledTonnes / 1e3).toLocaleString()} kt</td>
                    <td className="p-3 text-slate-400">{(w.compostedOrDigestedTonnes / 1e3).toLocaleString()} kt</td>
                    <td className="p-3 text-slate-400">{(w.sanitaryLandfillTonnes / 1e3).toLocaleString()} kt</td>
                    <td className="p-3 text-rose-400">{(w.openDumpsiteOrMismanagedTonnes / 1e3).toLocaleString()} kt</td>
                    <td className="p-3">
                      <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-slate-300">
                        {w.dataQualityGrade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: PLASTIC POLLUTION */}
      {activeSubTab === 'plastic' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BENCHMARK_PLASTIC_POLLUTION.map((p) => (
              <div key={p.recordId} className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-mono text-cyan-400">{p.countryCode}</span>
                    <h3 className="font-semibold text-slate-100 text-sm">{p.basinOrCoastlineId}</h3>
                  </div>
                  <span className="text-[10px] bg-rose-950/60 border border-rose-800 text-rose-300 px-2 py-0.5 rounded">
                    Riverine Export
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between border-b border-slate-800 pb-1">
                    <span className="text-slate-400">Primary Production:</span>
                    <span className="font-mono text-slate-200">{(p.primaryProductionTonnes / 1e6).toFixed(2)} Mt</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-1">
                    <span className="text-slate-400">Mechanical Recycling:</span>
                    <span className="font-mono text-emerald-400">{p.actualMechanicalRecyclingPercent}%</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-1">
                    <span className="text-slate-400">Riverine Export Outflow:</span>
                    <span className="font-mono text-rose-400 font-semibold">{p.riverineLeakageExportTonnesYear.toLocaleString()} t/yr</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-1">
                    <span className="text-slate-400">Microplastics Concentration:</span>
                    <span className="font-mono text-amber-400">{p.microplasticSurfaceConcentrationParticlesPerM3} particles/m³</span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded border border-slate-800/80">
                  <div className="text-slate-500 font-medium">Dominant Polymers:</div>
                  <div className="text-slate-300 font-mono mt-0.5">{p.dominantPolymerTypes.join(' · ')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: E-WASTE & CRITICAL METALS */}
      {activeSubTab === 'ewaste' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BENCHMARK_ELECTRONIC_WASTE.map((e) => (
              <div key={e.recordId} className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-mono text-amber-400">{e.countryCode} · {e.reportingYear}</span>
                    <h3 className="font-semibold text-slate-100 text-sm">E-Waste Flow Dynamics</h3>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                      e.hazardousContentToxicityRisk === 'critical'
                        ? 'bg-rose-950 text-rose-300 border border-rose-800'
                        : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    }`}
                  >
                    Risk: {e.hazardousContentToxicityRisk}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <div>
                    <div className="text-slate-500">Total Generated</div>
                    <div className="font-mono text-slate-200">{e.totalGeneratedKilotonnes} kt</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Per Capita</div>
                    <div className="font-mono text-slate-200">{e.perCapitaEwasteKg} kg/capita</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Informal Sector</div>
                    <div className="font-mono text-rose-400 font-bold">{e.informalProcessingFractionPercent}%</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Recoverable Metals</div>
                    <div className="font-mono text-emerald-400 font-bold">${e.preciousMetalRecoveryValueUsdMillions}M</div>
                  </div>
                </div>

                <div className="text-xs text-slate-400 space-y-1">
                  <div className="flex items-center justify-between">
                    <span>Extended Producer Responsibility:</span>
                    <span className={e.extendedProducerResponsibilityActive ? 'text-emerald-400' : 'text-rose-400'}>
                      {e.extendedProducerResponsibilityActive ? 'Mandatory & Active' : 'Inactive / Absent'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    Lead: {e.leadInstitutions.join(', ')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 5: INDUSTRIAL SYMBIOSIS & ORGANIC RECOVERY */}
      {activeSubTab === 'symbiosis' && (
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Factory className="w-4 h-4 text-emerald-400" />
              Industrial Symbiosis & Co-Located Residue Exchanges
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_INDUSTRIAL_SYMBIOSIS.map((s) => (
                <div key={s.parkId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[11px] font-mono text-emerald-400">{s.countryCode}</span>
                      <h4 className="font-semibold text-slate-100 text-sm">{s.parkName}</h4>
                    </div>
                    <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                      Water Recirculation: {s.waterRecirculationEfficiencyPercent}%
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs text-slate-400">By-Product & Waste-Heat Streams:</div>
                    {s.exchangedByproducts.map((b, idx) => (
                      <div key={idx} className="bg-slate-950 p-2.5 rounded border border-slate-800/80 text-xs space-y-1">
                        <div className="flex justify-between font-medium text-slate-200">
                          <span>{b.materialOrStream}</span>
                          <span className="text-emerald-400 font-mono">
                            {b.annualVolumeTonnesOrMWh.toLocaleString()} {b.unit}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 flex justify-between">
                          <span>{b.donorIndustry} ➔ {b.recipientIndustry}</span>
                          <span className="text-cyan-400">-{b.avoidedCo2EmissionsTonnes.toLocaleString()} tCO₂e</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Leaf className="w-4 h-4 text-emerald-400" />
              Organic Resource Recovery & Soil Nutrient Closed-Loops (N, P, K)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_ORGANIC_RECOVERY.map((o) => (
                <div key={o.facilityId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[11px] font-mono text-cyan-400">{o.countryCode}</span>
                      <h4 className="font-semibold text-slate-100 text-sm">{o.facilityName}</h4>
                    </div>
                    <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded">
                      Certified Biofertiliser
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs bg-slate-950 p-2.5 rounded border border-slate-800 font-mono text-center">
                    <div>
                      <div className="text-slate-500 text-[10px]">Recovered N</div>
                      <div className="text-emerald-400 font-bold">{(o.nutrientRecoveryN_KgYear / 1e3).toFixed(1)} t/yr</div>
                    </div>
                    <div>
                      <div className="text-slate-500 text-[10px]">Recovered P</div>
                      <div className="text-emerald-400 font-bold">{(o.nutrientRecoveryP_KgYear / 1e3).toFixed(1)} t/yr</div>
                    </div>
                    <div>
                      <div className="text-slate-500 text-[10px]">Recovered K</div>
                      <div className="text-emerald-400 font-bold">{(o.nutrientRecoveryK_KgYear / 1e3).toFixed(1)} t/yr</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 6: ECOSYSTEM POLLUTION & INNOVATIONS */}
      {activeSubTab === 'innovation' && (
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              Ecological Pollution & Toxic Bio-accumulation Monitoring
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_POLLUTION_ECOSYSTEM.map((pol) => (
                <div key={pol.siteId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[11px] font-mono text-rose-400">{pol.countryCode}</span>
                      <h4 className="font-semibold text-slate-100 text-sm">{pol.siteName}</h4>
                    </div>
                    <span className="text-[10px] bg-rose-950 text-rose-300 border border-rose-800 px-2 py-0.5 rounded uppercase">
                      {pol.wildlifeExposureLevel.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <div className="text-xs bg-slate-950 p-3 rounded border border-slate-800 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Measured Concentration:</span>
                      <span className="font-mono text-rose-400 font-bold">{pol.measuredConcentration} {pol.unit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Regulatory Threshold Limit:</span>
                      <span className="font-mono text-slate-400">{pol.regulatoryStandardLimit} {pol.unit}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-800/80">
                      Indicator Biota: {pol.monitoredBiotaSpecies.join(' · ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              Circular Technology Readiness & Material Innovation
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_CIRCULAR_INNOVATIONS.map((inn) => (
                <div key={inn.projectId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-slate-100 text-sm">{inn.title}</h4>
                    <span className="text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-800 px-2 py-0.5 rounded font-mono">
                      TRL {inn.technologyReadinessLevel}/9
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Lead: {inn.developerOrganization} ({inn.headquartersCountry})
                  </p>
                  <div className="text-xs font-mono text-emerald-400">
                    -{inn.lifecycleImpactReductionPercent}% Lifecycle Impact vs Virgin Feedstock
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 7: CROSS-PILLAR SYNERGIES */}
      {activeSubTab === 'synergies' && (
        <div className="space-y-4">
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5">
            <h3 className="font-semibold text-slate-100 text-sm mb-3">
              Circular Economy Interdependencies across IKOSA Pillars
            </h3>
            <div className="space-y-3">
              {BENCHMARK_BATCH3_CROSS_PILLAR_SYNERGIES.map((syn) => (
                <div key={syn.id} className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-200">{syn.title}</h4>
                    <div className="flex items-center gap-1.5">
                      {syn.interconnectedPillars.map((p) => (
                        <span key={p} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono uppercase">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-300">{syn.couplingMechanism}</p>
                  <div className="text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/60 p-2 rounded">
                    Quantified Leverage: {syn.quantifiedLeverageRatio}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Validation: {syn.realWorldValidationLocation} · {syn.scientificAttribution}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
