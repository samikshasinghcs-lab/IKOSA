/**
 * IKOSA — Segment 08: Health Intelligence View
 * 
 * Public-interest health intelligence covering healthcare access, population health,
 * epidemiological surveillance (strictly non-autonomous diagnostic, authority-verified),
 * environmental health (PM2.5 & extreme heat), veterinary zoonotic surveillance,
 * and strict privacy compliance with Segment 04.
 */

import React, { useState } from 'react';
import {
  BENCHMARK_HEALTHCARE_ACCESS,
  BENCHMARK_PUBLIC_HEALTH_INDICATORS,
  BENCHMARK_DISEASE_SURVEILLANCE,
  BENCHMARK_ENVIRONMENTAL_HEALTH,
  BENCHMARK_VETERINARY_ZOONOTIC,
  BENCHMARK_BATCH2_SYNERGIES
} from '../data/batch2Data';
import {
  HeartPulse,
  Activity,
  ShieldCheck,
  AlertOctagon,
  Wind,
  ShieldAlert,
  Share2,
  Lock,
  MapPin,
  CheckCircle2,
  Info
} from 'lucide-react';

export const Segment08HealthView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'access' | 'indicators' | 'surveillance' | 'environmental' | 'zoonotic' | 'synergies'
  >('access');

  const [selectedCountryCode, setSelectedCountryCode] = useState<string>('KEN');

  const selectedAccess =
    BENCHMARK_HEALTHCARE_ACCESS.find((a) => a.countryCode === selectedCountryCode) ||
    BENCHMARK_HEALTHCARE_ACCESS[0];

  const healthSynergies = BENCHMARK_BATCH2_SYNERGIES.filter((s) => s.sourceSegment === '08_health');

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs uppercase tracking-wider text-rose-400 font-semibold">
            IKOSA Platform · Segment 08
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <HeartPulse className="w-7 h-7 text-rose-400" />
            Health Intelligence Domain
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Population-level health intelligence tracking healthcare facility access equity, DALY disease burden,
            epidemiological disease surveillance, environmental PM2.5 and extreme heat exposure, and veterinary zoonotic spillover prevention.
          </p>
          <div className="pt-2 text-xs text-rose-300 flex items-center gap-2 font-mono">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>NON-DIAGNOSTIC SYSTEM: Statistical intelligence only. Does not diagnose individuals or replace public-health authorities.</span>
          </div>
        </div>

        {/* Global Summary Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80 text-xs">
          <div>
            <span className="text-slate-500 block">Monitored Countries</span>
            <span className="font-mono text-base font-bold text-slate-200">
              {BENCHMARK_HEALTHCARE_ACCESS.length} Jurisdictions
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Disease Surveillance</span>
            <span className="font-mono text-base font-bold text-rose-400">
              {BENCHMARK_DISEASE_SURVEILLANCE.length} Signal Clusters
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Environmental Stations</span>
            <span className="font-mono text-base font-bold text-cyan-400">
              {BENCHMARK_ENVIRONMENTAL_HEALTH.length} AQ & Heat Monitors
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Zoonotic Programs</span>
            <span className="font-mono text-base font-bold text-emerald-400">
              {BENCHMARK_VETERINARY_ZOONOTIC.length} WOAH Protocols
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
              ? 'border-rose-400 text-rose-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Activity className="w-4 h-4" />
          Healthcare Access & UHC
        </button>
        <button
          onClick={() => setActiveTab('indicators')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'indicators'
              ? 'border-rose-400 text-rose-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          Public Health Indicators & DALYs
        </button>
        <button
          onClick={() => setActiveTab('surveillance')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'surveillance'
              ? 'border-rose-400 text-rose-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <AlertOctagon className="w-4 h-4" />
          Disease Surveillance Signals
        </button>
        <button
          onClick={() => setActiveTab('environmental')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'environmental'
              ? 'border-rose-400 text-rose-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Wind className="w-4 h-4" />
          Environmental Health Exposure
        </button>
        <button
          onClick={() => setActiveTab('zoonotic')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'zoonotic'
              ? 'border-rose-400 text-rose-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          Veterinary & Zoonotic Health
        </button>
        <button
          onClick={() => setActiveTab('synergies')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'synergies'
              ? 'border-rose-400 text-rose-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Share2 className="w-4 h-4" />
          Cross-Pillar Links
        </button>
      </div>

      {/* TAB 1: HEALTHCARE ACCESS */}
      {activeTab === 'access' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Nation Selector */}
            <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-400" />
                Select Nation
              </h3>
              <div className="space-y-2">
                {BENCHMARK_HEALTHCARE_ACCESS.map((item) => {
                  const isSelected = item.countryCode === selectedCountryCode;
                  return (
                    <button
                      key={item.countryCode}
                      onClick={() => setSelectedCountryCode(item.countryCode)}
                      className={`w-full text-left p-3 rounded-lg border transition-all text-xs ${
                        isSelected
                          ? 'border-rose-500 bg-rose-950/30'
                          : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-slate-200">
                        <span>{item.entityName}</span>
                        <span className="font-mono text-rose-400">UHC: {item.universalHealthCoverageIndex}</span>
                      </div>
                      <div className="text-slate-400 mt-1 flex items-center gap-2">
                        <span>Physicians/10k: {item.physiciansPer10000Population}</span>
                        <span aria-hidden="true">·</span>
                        <span>Out-of-Pocket: {item.outOfPocketHealthSpendingPercent}%</span>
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
                    <span>Country Code: {selectedAccess.countryCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>SDG 3.8 Universal Health Coverage Index</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-slate-500 uppercase tracking-wider block">
                    UHC Service Coverage Index
                  </span>
                  <span className="text-2xl font-bold font-mono text-rose-400">
                    {selectedAccess.universalHealthCoverageIndex} / 100
                  </span>
                </div>
              </div>

              {/* 4 Core Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Physicians / 10k Pop</span>
                  <span className="text-lg font-bold font-mono text-slate-100">
                    {selectedAccess.physiciansPer10000Population}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">WHO standard</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Nurses / Midwives 10k</span>
                  <span className="text-lg font-bold font-mono text-cyan-400">
                    {selectedAccess.nursesAndMidwivesPer10000}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Frontline density</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Emergency Travel Time</span>
                  <span className="text-lg font-bold font-mono text-amber-400">
                    {selectedAccess.medianTravelTimeMinutesToEmergencyCare} min
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Median to trauma care</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Out-of-Pocket Share</span>
                  <span className="text-lg font-bold font-mono text-rose-400">
                    {selectedAccess.outOfPocketHealthSpendingPercent}%
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Financial hardship risk</span>
                </div>
              </div>

              {/* Segment 04 Privacy Guarantee Banner */}
              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-300 space-y-2">
                <div className="font-semibold text-rose-400 flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Health Data Governance & Zero Individual Profiling
                </div>
                <p className="leading-relaxed text-slate-400">
                  In compliance with IKOSA Segment 04 (Privacy & Data Governance), health intelligence is strictly limited to aggregate epidemiological indicators and system accessibility metrics. No patient-identifiable records, individual diagnoses, or private genetic data are collected or stored.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PUBLIC HEALTH INDICATORS & DALYS */}
      {activeTab === 'indicators' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Public Health Outcomes, Life Expectancy & DALY Burden
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Population-level health outcomes evaluated through WHO Global Health Observatory indicators. Preserves exact definitions and data methodologies.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300 font-mono">
                <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800 uppercase tracking-wider text-[11px] font-sans">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Nation</th>
                    <th className="py-3 px-4 font-semibold text-right">Life Expectancy (Yrs)</th>
                    <th className="py-3 px-4 font-semibold text-right">Under-5 Mortality (/1k)</th>
                    <th className="py-3 px-4 font-semibold text-right">Maternal Mortality (/100k)</th>
                    <th className="py-3 px-4 font-semibold text-right">DALY Lost (/100k)</th>
                    <th className="py-3 px-4 font-semibold text-right">Vaccination Rate (%)</th>
                    <th className="py-3 px-4 font-semibold text-right">NCD Premature Death (%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {BENCHMARK_PUBLIC_HEALTH_INDICATORS.map((ind) => (
                    <tr key={ind.countryCode} className="hover:bg-slate-800/30 transition-colors">
                      <td className="py-3 px-4 font-sans font-medium text-white">{ind.countryName} ({ind.countryCode})</td>
                      <td className="py-3 px-4 text-right font-bold text-rose-400">{ind.lifeExpectancyAtBirthYears.toFixed(1)} y</td>
                      <td className="py-3 px-4 text-right text-slate-200">{ind.underFiveMortalityRatePer1000LiveBirths.toFixed(1)}</td>
                      <td className="py-3 px-4 text-right text-amber-400 font-bold">{ind.maternalMortalityRatioPer100000LiveBirths}</td>
                      <td className="py-3 px-4 text-right text-cyan-400 font-bold">{ind.dalyLostPer100000Population.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-emerald-400 font-bold">{ind.routineChildhoodVaccinationCoveragePercent.toFixed(1)}%</td>
                      <td className="py-3 px-4 text-right text-slate-400">{ind.nonCommunicableDiseasePrematureMortalityPercent.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DISEASE SURVEILLANCE */}
      {activeTab === 'surveillance' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Epidemiological Surveillance & Early-Warning Monitoring
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Early warning signals compared against historical medians. Invariant: model signals are never presented as confirmed outbreaks without health ministry verification.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_DISEASE_SURVEILLANCE.map((dis) => (
                <div key={dis.diseaseId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800">
                      {dis.earlyWarningSignalStatus.replace(/_/g, ' ')}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{dis.observationPeriod}</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{dis.diseaseName}</h3>
                    <div className="text-xs text-slate-400 mt-1">{dis.surveillanceRegion}, {dis.countryCode}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Incident Cases:</span>
                      <span className="text-rose-400 font-bold">{dis.incidentCasesReported}</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Historical Baseline:</span>
                      <span className="text-slate-100 font-bold">{dis.baselineHistoricalMedianCases}</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Anomaly Ratio:</span>
                      <span className="text-amber-400 font-bold">{dis.anomalyRatio}×</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Authority Confirmed:</span>
                      <span className="text-emerald-400 font-bold">{dis.officialHealthAuthorityConfirmed ? 'Verified Official' : 'Unconfirmed'}</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded border border-slate-800">
                    <span className="text-slate-300 font-medium block">Reporting Authority:</span>
                    {dis.reportingAuthority}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ENVIRONMENTAL HEALTH */}
      {activeTab === 'environmental' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Environmental Health: Particulate Exposure & Extreme Heat
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Tracking physical environmental determinants of human disease: PM2.5 atmospheric pollution, heatwave morbidity, and geological water contaminants.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_ENVIRONMENTAL_HEALTH.map((env) => (
                <div key={env.stationId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{env.stationName}</span>
                    <span className="text-xs text-slate-400 font-mono">{env.countryCode}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Ambient PM2.5:</span>
                      <span className={`font-bold ${env.ambientPm25AnnualMicrogramPerM3 > 15 ? 'text-rose-400' : 'text-emerald-400'}`}>
                        {env.ambientPm25AnnualMicrogramPerM3} µg/m³
                      </span>
                      <span className="text-[9px] text-slate-500 font-sans block">WHO Guideline &lt; 5</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Days &gt; 38°C:</span>
                      <span className="text-amber-400 font-bold">{env.extremeHeatDaysAbove38CelsiusCount} days</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Heat Morbidity Index:</span>
                      <span className="text-slate-100 font-bold">{env.heatRelatedMorbidityIndex}</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Fluoride Exposed Pop:</span>
                      <span className="text-cyan-400 font-bold">{env.potableFluorideOrArsenicExposurePopulation.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: VETERINARY & ZOONOTIC */}
      {activeTab === 'zoonotic' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Veterinary & Zoonotic Disease Surveillance (One-Health)
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Surveillance of zoonotic pathogen reservoirs across domestic livestock and wild animals in collaboration with the World Organisation for Animal Health (WOAH).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_VETERINARY_ZOONOTIC.map((vet) => (
                <div key={vet.surveillanceId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                      Spillover Risk: {vet.crossSpeciesSpilloverRisk.toUpperCase()}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{vet.countryCode}</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{vet.targetPathogen}</h3>
                    <div className="text-xs text-slate-400 mt-1">Host: {vet.animalHostSpecies} · {vet.region}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Samples Tested:</span>
                      <span className="text-slate-100 font-bold">{vet.activeSurveillanceSamplesTested.toLocaleString()}</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Seroprevalence:</span>
                      <span className="text-amber-400 font-bold">{vet.positiveSeroprevalencePercent}%</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Wildlife Buffer:</span>
                      <span className="text-slate-100 font-bold">{vet.wildlifeBufferDistanceKm} km</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">WOAH WAHIS Status:</span>
                      <span className="text-emerald-400 font-bold">{vet.woahWapisCertified ? 'Certified' : 'Pending'}</span>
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
              Health Intelligence: Cross-Pillar Interconnections
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Empirical quantitative links showing how healthcare access interacts with water sanitation, climate extremes, and veterinary disease management.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {healthSynergies.map((syn, idx) => (
                <div key={idx} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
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
