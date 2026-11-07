/**
 * IKOSA — Segment 07: Energy Intelligence View
 * 
 * Global energy access, generation facilities (installed capacity vs actual GWh),
 * storage solutions, grid transmission reliability, lifecycle emissions & water footprint,
 * emerging clean technologies, and cross-pillar links.
 */

import React, { useState } from 'react';
import {
  BENCHMARK_ENERGY_ACCESS,
  BENCHMARK_GENERATION_FACILITIES,
  BENCHMARK_GRID_STORAGE,
  BENCHMARK_GRID_INFRASTRUCTURE,
  BENCHMARK_EMERGING_ENERGY,
  BENCHMARK_BATCH2_SYNERGIES
} from '../data/batch2Data';
import {
  Zap,
  Activity,
  Layers,
  BatteryCharging,
  Share2,
  TrendingDown,
  TrendingUp,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Info
} from 'lucide-react';

export const Segment07EnergyView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'access' | 'generation' | 'storage' | 'grid' | 'emerging' | 'synergies'
  >('access');

  const [selectedCountryCode, setSelectedCountryCode] = useState<string>('KEN');
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>('gen_ken_olkaria_geo');

  const selectedAccess =
    BENCHMARK_ENERGY_ACCESS.find((a) => a.countryCode === selectedCountryCode) ||
    BENCHMARK_ENERGY_ACCESS[0];

  const selectedFacility =
    BENCHMARK_GENERATION_FACILITIES.find((f) => f.facilityId === selectedFacilityId) ||
    BENCHMARK_GENERATION_FACILITIES[0];

  const energySynergies = BENCHMARK_BATCH2_SYNERGIES.filter((s) => s.sourceSegment === '07_energy');

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs uppercase tracking-wider text-yellow-400 font-semibold">
            IKOSA Platform · Segment 07
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Zap className="w-7 h-7 text-yellow-400" />
            Energy Intelligence Domain
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Global energy access equity, generation mix across renewable and thermal sources,
            installed capacity vs actual generation GWh, utility-scale battery and pumped storage,
            transmission grid losses, lifecycle carbon and water footprints, and emerging clean technologies.
          </p>
        </div>

        {/* Global Summary Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80 text-xs">
          <div>
            <span className="text-slate-500 block">Assessed Jurisdictions</span>
            <span className="font-mono text-base font-bold text-slate-200">
              {BENCHMARK_ENERGY_ACCESS.length} Nations Monitored
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Monitored Stations</span>
            <span className="font-mono text-base font-bold text-yellow-400">
              {BENCHMARK_GENERATION_FACILITIES.length} Generation Hubs
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Grid Storage Assets</span>
            <span className="font-mono text-base font-bold text-cyan-400">
              {BENCHMARK_GRID_STORAGE.length} Grid Complexes
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Emerging Pilots</span>
            <span className="font-mono text-base font-bold text-emerald-400">
              {BENCHMARK_EMERGING_ENERGY.length} TRL 6-7 Projects
            </span>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto pb-px text-sm">
        <button
          onClick={() => setActiveTab('access')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'access'
              ? 'border-yellow-400 text-yellow-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Activity className="w-4 h-4" />
          Energy Access & Poverty
        </button>
        <button
          onClick={() => setActiveTab('generation')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'generation'
              ? 'border-yellow-400 text-yellow-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Flame className="w-4 h-4" />
          Generation Mix & Capacity vs GWh
        </button>
        <button
          onClick={() => setActiveTab('storage')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'storage'
              ? 'border-yellow-400 text-yellow-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <BatteryCharging className="w-4 h-4" />
          Storage & Grid Battery Assets
        </button>
        <button
          onClick={() => setActiveTab('grid')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'grid'
              ? 'border-yellow-400 text-yellow-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="w-4 h-4" />
          Grid Reliability & Losses
        </button>
        <button
          onClick={() => setActiveTab('emerging')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'emerging'
              ? 'border-yellow-400 text-yellow-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Zap className="w-4 h-4" />
          Emerging Clean Tech (TRL)
        </button>
        <button
          onClick={() => setActiveTab('synergies')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'synergies'
              ? 'border-yellow-400 text-yellow-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Share2 className="w-4 h-4" />
          Cross-Pillar Links
        </button>
      </div>

      {/* TAB 1: ENERGY ACCESS */}
      {activeTab === 'access' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Nation Selector */}
            <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-400" />
                Select Nation / Jurisdiction
              </h3>
              <div className="space-y-2">
                {BENCHMARK_ENERGY_ACCESS.map((item) => {
                  const isSelected = item.countryCode === selectedCountryCode;
                  return (
                    <button
                      key={item.countryCode}
                      onClick={() => setSelectedCountryCode(item.countryCode)}
                      className={`w-full text-left p-3 rounded-lg border transition-all text-xs ${
                        isSelected
                          ? 'border-yellow-500 bg-yellow-950/30'
                          : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-slate-200">
                        <span>{item.entityName}</span>
                        <span className="font-mono text-yellow-400">{item.electrificationRatePercent}%</span>
                      </div>
                      <div className="text-slate-400 mt-1 flex items-center gap-2">
                        <span>Clean Cooking: {item.cleanCookingAccessPercent}%</span>
                        <span aria-hidden="true">·</span>
                        <span>Daily Hours: {item.averageDailySupplyHours}h</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Access Detail */}
            <div className="lg:col-span-2 border border-slate-800 bg-slate-900/40 rounded-xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedAccess.entityName}</h2>
                  <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                    <span>Code: {selectedAccess.countryCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>Classification: {selectedAccess.ruralOrUrban.replace('_', ' ')}</span>
                    {selectedAccess.primaryOffGridSolution && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-yellow-400 capitalize">
                          Off-Grid: {selectedAccess.primaryOffGridSolution.replace(/_/g, ' ')}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-slate-500 uppercase tracking-wider block">
                    Electrification Rate
                  </span>
                  <span className="text-2xl font-bold font-mono text-yellow-400">
                    {selectedAccess.electrificationRatePercent}%
                  </span>
                </div>
              </div>

              {/* 4 Core Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Clean Cooking Access</span>
                  <span className="text-lg font-bold font-mono text-slate-100">
                    {selectedAccess.cleanCookingAccessPercent}%
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Non-solid fuels</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Daily Supply Hours</span>
                  <span className="text-lg font-bold font-mono text-emerald-400">
                    {selectedAccess.averageDailySupplyHours} h
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Average availability</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Outages Per Month</span>
                  <span className="text-lg font-bold font-mono text-amber-400">
                    {selectedAccess.unplannedOutagesPerMonth}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Unplanned blackouts</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Energy Poverty (&gt;10%)</span>
                  <span className="text-lg font-bold font-mono text-rose-400">
                    {selectedAccess.energyPovertyExpenditurePercent}%
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Household share</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-300 space-y-2">
                <div className="font-semibold text-slate-200 flex items-center gap-2">
                  <Info className="w-4 h-4 text-yellow-400" />
                  Energy Justice & Reliability Assessment
                </div>
                <p className="leading-relaxed text-slate-400">
                  Grid connection status alone does not guarantee energy security. A household with intermittent power ({selectedAccess.averageDailySupplyHours} hours/day) and frequent unplanned outages experiences diminished refrigeration, healthcare device failure, and productivity loss. Sustainable development requires reliable, continuous, and clean energy.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GENERATION MIX & CAPACITY VS GWH */}
      {activeTab === 'generation' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Generation Facilities: Installed Capacity (MW) vs Actual Generation (GWh)
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Preserving the critical distinction between nameplate installed capacity, annual actual generation, capacity factor %, and lifecycle emissions.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300 font-mono">
                <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800 uppercase tracking-wider text-[11px] font-sans">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Complex / Facility</th>
                    <th className="py-3 px-4 font-semibold">Primary Source</th>
                    <th className="py-3 px-4 font-semibold">Country</th>
                    <th className="py-3 px-4 font-semibold text-right">Installed (MW)</th>
                    <th className="py-3 px-4 font-semibold text-right">Actual Generation (GWh/yr)</th>
                    <th className="py-3 px-4 font-semibold text-right">Capacity Factor (%)</th>
                    <th className="py-3 px-4 font-semibold text-right">Lifecycle (g CO₂e/kWh)</th>
                    <th className="py-3 px-4 font-semibold text-right">Water (L/kWh)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {BENCHMARK_GENERATION_FACILITIES.map((fac) => (
                    <tr key={fac.facilityId} className="hover:bg-slate-800/30 transition-colors">
                      <td className="py-3 px-4 font-sans font-medium text-white">{fac.name}</td>
                      <td className="py-3 px-4 font-sans capitalize text-yellow-400">{fac.energySource.replace(/_/g, ' ')}</td>
                      <td className="py-3 px-4 font-sans text-slate-400">{fac.countryCode}</td>
                      <td className="py-3 px-4 text-right text-slate-100 font-bold">{fac.installedCapacityMw.toLocaleString()} MW</td>
                      <td className="py-3 px-4 text-right text-emerald-400 font-bold">{fac.actualGenerationAnnualGwh.toLocaleString()} GWh</td>
                      <td className="py-3 px-4 text-right text-cyan-400 font-bold">{fac.capacityFactorPercent.toFixed(1)}%</td>
                      <td className="py-3 px-4 text-right text-slate-300">{fac.lifecycleEmissionsGCo2ePerKwh} g</td>
                      <td className="py-3 px-4 text-right text-slate-400">{fac.waterWithdrawalLitersPerKwh.toFixed(1)} L</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: STORAGE */}
      {activeTab === 'storage' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Grid-Scale Energy Storage & Battery Systems
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Utility-scale chemical and pumped storage facilities evaluated for round-trip efficiency, cycle life, and lifecycle recycling plans.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_GRID_STORAGE.map((store) => (
                <div key={store.storageId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                      {store.technologyType.replace(/_/g, ' ')}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{store.countryCode}</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{store.name}</h3>
                    <div className="text-xs text-slate-400 mt-1 capitalize">Role: {store.gridApplication.replace(/_/g, ' ')}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Rated Power:</span>
                      <span className="text-slate-100 font-bold">{store.ratedPowerMw} MW</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Energy Capacity:</span>
                      <span className="text-yellow-400 font-bold">{store.energyCapacityMwh} MWh</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Round-Trip Efficiency:</span>
                      <span className="text-emerald-400 font-bold">{store.roundTripEfficiencyPercent}%</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Recycling Plan:</span>
                      <span className="text-cyan-400 font-bold">{store.endOfLifeRecyclingPlanApproved ? 'Approved' : 'Pending'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: GRID RELIABILITY */}
      {activeTab === 'grid' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Electricity Infrastructure, Transmission Losses & SAIDI
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              National transmission control area performance measuring technical losses, renewable curtailment, and annual outage durations.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_GRID_INFRASTRUCTURE.map((grid, idx) => (
                <div key={idx} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{grid.gridRegion}</span>
                    <span className="text-xs text-slate-400 font-mono">{grid.countryCode}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Transmission Lines:</span>
                      <span className="text-slate-100 font-bold">{grid.transmissionLineLengthKm.toLocaleString()} km</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Technical Loss:</span>
                      <span className="text-amber-400 font-bold">{grid.transmissionLossPercent}%</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Renewable Curtailment:</span>
                      <span className="text-cyan-400 font-bold">{grid.renewableInfeedCurtailmentPercent}%</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Annual SAIDI Outage:</span>
                      <span className="text-slate-100 font-bold">{grid.annualSaidiOutageDurationMinutes} min</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: EMERGING CLEAN TECH */}
      {activeTab === 'emerging' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Emerging Energy Research & Technology Readiness Levels (TRL)
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Research-stage technologies are clearly labeled with Technology Readiness Levels (TRL 1–9) and projected levelized costs.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_EMERGING_ENERGY.map((tech) => (
                <div key={tech.projectId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-yellow-950 text-yellow-400 border border-yellow-800">
                      TRL Level {tech.technologyReadinessLevel}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{tech.countryCode}</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{tech.name}</h3>
                    <div className="text-xs text-slate-400 mt-1">{tech.leadConsortium}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Projected LCOE:</span>
                      <span className="text-emerald-400 font-bold">${tech.projectedLevelizedCostUsdPerMwh} / MWh</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Environmental Safeguards:</span>
                      <span className="text-cyan-400 font-bold">{tech.environmentalSafeguardsValidated ? 'Validated' : 'Pending'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: CROSS-PILLAR SYNERGIES */}
      {activeTab === 'synergies' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Energy Intelligence: Cross-Pillar Interconnections
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Empirical quantitative links showing how clean energy generation underpins public health cold-chains, water purification, and global emissions mitigation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {energySynergies.map((syn, idx) => (
                <div key={idx} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-yellow-400">
                      Linkage → {syn.targetPillar.replace(/_/g, ' ')}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">{syn.metricTitle}</span>
                  </div>

                  <div className="p-3 bg-slate-950/60 rounded border border-slate-800 text-xs text-slate-400 space-y-1.5">
                    <div>
                      <span className="text-slate-300 font-medium">Empirical Nexus: </span>
                      {syn.empiricalNexusObservation}
                    </div>
                    <div>
                      <span className="text-slate-300 font-medium">Quantitative Ground Truth: </span>
                      {syn.quantitativeSynergyDataPoint}
                    </div>
                    <div className="text-emerald-400 pt-1 border-t border-slate-800/80">
                      <span className="font-medium">Policy / Tech Intervention: </span>
                      {syn.policyOrTechnologicalIntervention}
                    </div>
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
