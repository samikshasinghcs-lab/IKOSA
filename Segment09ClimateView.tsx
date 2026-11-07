/**
 * IKOSA — Segment 09: Climate Intelligence View
 * 
 * Global climate observations, extreme-weather tracking (heatwaves, droughts, cyclones),
 * strict separation of Hazard vs Exposure vs Vulnerability, sectoral GHG inventories,
 * nature-based adaptation projects, direct mitigation, and cross-pillar links.
 */

import React, { useState } from 'react';
import {
  BENCHMARK_CLIMATE_OBSERVATIONS,
  BENCHMARK_EXTREME_WEATHER,
  BENCHMARK_SECTORAL_EMISSIONS,
  BENCHMARK_ADAPTATION_PROJECTS,
  BENCHMARK_BATCH2_SYNERGIES
} from '../data/batch2Data';
import {
  CloudSun,
  Activity,
  AlertTriangle,
  Flame,
  ShieldCheck,
  Share2,
  Wind,
  Droplets,
  MapPin,
  TrendingUp,
  Info
} from 'lucide-react';

export const Segment09ClimateView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'observations' | 'extremes' | 'emissions' | 'adaptation' | 'risk' | 'synergies'
  >('observations');

  const [selectedStationId, setSelectedStationId] = useState<string>('wmo_ken_nakuru_met');
  const [selectedEventId, setSelectedEventId] = useState<string>('event_drought_hoa_2026');

  const selectedObservation =
    BENCHMARK_CLIMATE_OBSERVATIONS.find((o) => o.stationId === selectedStationId) ||
    BENCHMARK_CLIMATE_OBSERVATIONS[0];

  const selectedEvent =
    BENCHMARK_EXTREME_WEATHER.find((e) => e.eventId === selectedEventId) ||
    BENCHMARK_EXTREME_WEATHER[0];

  const climateSynergies = BENCHMARK_BATCH2_SYNERGIES.filter((s) => s.sourceSegment === '09_climate');

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs uppercase tracking-wider text-sky-400 font-semibold">
            IKOSA Platform · Segment 09
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <CloudSun className="w-7 h-7 text-sky-400" />
            Climate Intelligence Domain
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Planetary climate observations, empirical extreme-weather tracking, national sectoral greenhouse gas inventories,
            nature-based ecosystem adaptation, and strict analytical separation between hazard frequency, physical exposure, and community vulnerability.
          </p>
        </div>

        {/* Global Summary Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80 text-xs">
          <div>
            <span className="text-slate-500 block">WMO Stations</span>
            <span className="font-mono text-base font-bold text-slate-200">
              {BENCHMARK_CLIMATE_OBSERVATIONS.length} Calibrated Observatories
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Active Extreme Events</span>
            <span className="font-mono text-base font-bold text-amber-400">
              {BENCHMARK_EXTREME_WEATHER.length} Multi-Hazard Clusters
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">National Inventories</span>
            <span className="font-mono text-base font-bold text-cyan-400">
              {BENCHMARK_SECTORAL_EMISSIONS.length} UNFCCC Audits
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Nature Adaptations</span>
            <span className="font-mono text-base font-bold text-emerald-400">
              {BENCHMARK_ADAPTATION_PROJECTS.length} Basin Defenses
            </span>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto pb-px text-sm">
        <button
          onClick={() => setActiveTab('observations')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'observations'
              ? 'border-sky-400 text-sky-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Activity className="w-4 h-4" />
          Atmospheric & Ocean Observations
        </button>
        <button
          onClick={() => setActiveTab('extremes')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'extremes'
              ? 'border-sky-400 text-sky-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          Extreme Weather Tracking
        </button>
        <button
          onClick={() => setActiveTab('emissions')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'emissions'
              ? 'border-sky-400 text-sky-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Flame className="w-4 h-4" />
          Sectoral GHG Inventories
        </button>
        <button
          onClick={() => setActiveTab('adaptation')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'adaptation'
              ? 'border-sky-400 text-sky-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          Ecosystem-Based Adaptation
        </button>
        <button
          onClick={() => setActiveTab('synergies')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'synergies'
              ? 'border-sky-400 text-sky-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Share2 className="w-4 h-4" />
          Cross-Pillar Links
        </button>
      </div>

      {/* TAB 1: OBSERVATIONS */}
      {activeTab === 'observations' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Observatory Selector */}
            <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-400" />
                Select Calibrated Station
              </h3>
              <div className="space-y-2">
                {BENCHMARK_CLIMATE_OBSERVATIONS.map((item) => {
                  const isSelected = item.stationId === selectedStationId;
                  return (
                    <button
                      key={item.stationId}
                      onClick={() => setSelectedStationId(item.stationId)}
                      className={`w-full text-left p-3 rounded-lg border transition-all text-xs ${
                        isSelected
                          ? 'border-sky-500 bg-sky-950/30'
                          : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-slate-200">
                        <span>{item.stationName}</span>
                        <span className="font-mono text-sky-400">{item.countryCode}</span>
                      </div>
                      <div className="text-slate-400 mt-1 flex items-center gap-2">
                        <span>Temp Anomaly: +{item.surfaceTemperatureAnomalyCelsius}°C</span>
                        <span aria-hidden="true">·</span>
                        <span>CO₂: {item.atmosphericCo2Ppm} ppm</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Observatory Detail */}
            <div className="lg:col-span-2 border border-slate-800 bg-slate-900/40 rounded-xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedObservation.stationName}</h2>
                  <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                    <span>Coordinates: {selectedObservation.coordinates.latitude.toFixed(4)}, {selectedObservation.coordinates.longitude.toFixed(4)}</span>
                    <span aria-hidden="true">·</span>
                    <span>Elevation: {selectedObservation.elevationMeters}m</span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize text-sky-400">{selectedObservation.observationInstrumentType.replace(/_/g, ' ')}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-slate-500 uppercase tracking-wider block">
                    Surface Temp Anomaly
                  </span>
                  <span className="text-2xl font-bold font-mono text-rose-400">
                    +{selectedObservation.surfaceTemperatureAnomalyCelsius}°C
                  </span>
                  <span className="text-[10px] text-slate-400 block">vs 1951–1980 baseline</span>
                </div>
              </div>

              {/* 4 Core Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Surface Temperature</span>
                  <span className="text-lg font-bold font-mono text-slate-100">
                    {selectedObservation.surfaceTemperatureCelsius}°C
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Calibrated thermometry</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Monthly Precipitation</span>
                  <span className="text-lg font-bold font-mono text-cyan-400">
                    {selectedObservation.precipitationMmMonthly} mm
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Gauge accumulation</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Atmospheric CO₂</span>
                  <span className="text-lg font-bold font-mono text-amber-400">
                    {selectedObservation.atmosphericCo2Ppm} ppm
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Mauna Loa standard</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Atmospheric CH₄</span>
                  <span className="text-lg font-bold font-mono text-rose-400">
                    {selectedObservation.atmosphericCh4Ppb} ppb
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Methane concentration</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-300 space-y-2">
                <div className="font-semibold text-slate-200 flex items-center gap-2">
                  <Info className="w-4 h-4 text-sky-400" />
                  Preserving Temporal Resolution & Direct Observations
                </div>
                <p className="leading-relaxed text-slate-400">
                  Climate observations maintain exact sensor attribution without interpolating missing values from unverified external proxies. Calibrated in-situ telemetry is synchronized to UTC.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EXTREME WEATHER */}
      {activeTab === 'extremes' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Extreme Weather Tracking & Hazard Classification
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Empirical event tracking keeping Hazard Severity, Population Exposed, and Infrastructure Disruption strictly distinct. Uses regional terminology and probabilistic attribution likelihood ratios.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_EXTREME_WEATHER.map((evt) => (
                <div key={evt.eventId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800">
                      Severity Index: {evt.hazardSeverityIndex} / 5
                    </span>
                    <span className="text-xs text-slate-400 font-mono capitalize">{evt.status.replace(/_/g, ' ')}</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{evt.eventNameOrCode}</h3>
                    <div className="text-xs text-slate-400 mt-1 capitalize">
                      Category: {evt.eventType.replace(/_/g, ' ')} · Countries: {evt.impactedCountries.join(', ')}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Exposed Population:</span>
                      <span className="text-slate-100 font-bold">{(evt.estimatedPopulationExposed / 1e6).toFixed(1)} M citizens</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Disruption Level:</span>
                      <span className="text-amber-400 font-bold capitalize">{evt.economicOrInfrastructureDisruptionLevel.replace(/_/g, ' ')}</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Climate Attribution:</span>
                      <span className="text-cyan-400 font-bold">{evt.climateAttributionLikelihoodRatio}× Likelihood</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Onset Date:</span>
                      <span className="text-slate-300 font-bold">{evt.startDate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SECTORAL EMISSIONS */}
      {activeTab === 'emissions' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              National Sectoral Greenhouse Gas Inventories (UNFCCC)
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Official emissions reporting across Energy, Agriculture/Land-Use (AFOLU), Industrial Processes, and Waste. Preserves accounting boundaries without equating carbon offsets to direct emissions reductions.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300 font-mono">
                <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800 uppercase tracking-wider text-[11px] font-sans">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Nation</th>
                    <th className="py-3 px-4 font-semibold text-right">Total (Mt CO₂e)</th>
                    <th className="py-3 px-4 font-semibold text-right">Energy Sector</th>
                    <th className="py-3 px-4 font-semibold text-right">Agri & Land Use</th>
                    <th className="py-3 px-4 font-semibold text-right">Industrial</th>
                    <th className="py-3 px-4 font-semibold text-right">Waste</th>
                    <th className="py-3 px-4 font-semibold text-right">Per Capita (t)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {BENCHMARK_SECTORAL_EMISSIONS.map((emi) => (
                    <tr key={emi.countryCode} className="hover:bg-slate-800/30 transition-colors">
                      <td className="py-3 px-4 font-sans font-medium text-white">{emi.countryName} ({emi.countryCode})</td>
                      <td className="py-3 px-4 text-right font-bold text-sky-400">{emi.totalGhgEmissionsMtCo2e.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-slate-100">{emi.energySectorMtCo2e.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-amber-400 font-bold">{emi.agricultureAndLandUseMtCo2e.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-slate-300">{emi.industrialProcessesMtCo2e.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-slate-400">{emi.wasteSectorMtCo2e.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-rose-400 font-bold">{emi.perCapitaEmissionsTonnesCo2e.toFixed(2)} t</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ADAPTATION */}
      {activeTab === 'adaptation' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Ecosystem-Based Climate Adaptation & Resilience
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Nature-based interventions designed to attenuate flood peaks, sequester moisture in soils, and mitigate urban thermal stress.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_ADAPTATION_PROJECTS.map((proj) => (
                <div key={proj.projectId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                      Score: {proj.adaptationEffectivenessScore} / 100
                    </span>
                    <span className="text-xs text-slate-400 font-mono capitalize">{proj.implementationStage.replace(/_/g, ' ')}</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{proj.projectName}</h3>
                    <div className="text-xs text-slate-400 mt-1 capitalize">
                      Type: {proj.interventionType.replace(/_/g, ' ')} · Country: {proj.countryCode}
                    </div>
                  </div>

                  <div className="text-xs text-slate-300 bg-slate-950/60 p-3 rounded border border-slate-800 leading-relaxed">
                    <span className="text-slate-400 font-medium block mb-1">Ecosystem Co-Benefits:</span>
                    {proj.ecosystemCoBenefitsDescription}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: CROSS-PILLAR SYNERGIES */}
      {activeTab === 'synergies' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Climate Intelligence: Cross-Pillar Interconnections
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Empirical quantitative links showing how extreme climate trends impact urban habitats, food security, and water balances.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {climateSynergies.map((syn, idx) => (
                <div key={idx} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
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
