/**
 * IKOSA — Segment 10: Habitat Intelligence View
 * 
 * Interconnected human settlements and natural biomes, housing quality,
 * critical urban infrastructure, natural ecosystems, wildlife corridors,
 * monitored ecological restoration, and cross-pillar links.
 */

import React, { useState } from 'react';
import {
  BENCHMARK_SETTLEMENT_HOUSING,
  BENCHMARK_URBAN_INFRASTRUCTURE,
  BENCHMARK_NATURAL_HABITATS,
  BENCHMARK_WILDLIFE_CORRIDORS,
  BENCHMARK_ECOLOGICAL_RESTORATION,
  BENCHMARK_BATCH2_SYNERGIES
} from '../data/batch2Data';
import {
  Trees,
  Building2,
  Compass,
  Layers,
  Activity,
  ShieldCheck,
  Share2,
  MapPin,
  TrendingDown,
  Info
} from 'lucide-react';

export const Segment10HabitatView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'housing' | 'infrastructure' | 'biomes' | 'corridors' | 'restoration' | 'synergies'
  >('housing');

  const [selectedSettlementId, setSelectedSettlementId] = useState<string>('settle_ken_nakuru');
  const [selectedBiomeId, setSelectedBiomeId] = useState<string>('hab_amazon_rainforest');

  const selectedSettlement =
    BENCHMARK_SETTLEMENT_HOUSING.find((s) => s.settlementId === selectedSettlementId) ||
    BENCHMARK_SETTLEMENT_HOUSING[0];

  const selectedBiome =
    BENCHMARK_NATURAL_HABITATS.find((b) => b.habitatId === selectedBiomeId) ||
    BENCHMARK_NATURAL_HABITATS[0];

  const habitatSynergies = BENCHMARK_BATCH2_SYNERGIES.filter((s) => s.sourceSegment === '10_habitat');

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
            IKOSA Platform · Segment 10
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Trees className="w-7 h-7 text-emerald-400" />
            Habitat Intelligence Domain
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Planetary habitat framework recognizing that human settlements and natural ecosystems are inseparable.
            Monitors housing access, infrastructure resilience, natural biome intactness, transboundary wildlife corridors,
            and auditable ecological restoration outcomes.
          </p>
        </div>

        {/* Global Summary Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80 text-xs">
          <div>
            <span className="text-slate-500 block">Monitored Settlements</span>
            <span className="font-mono text-base font-bold text-slate-200">
              {BENCHMARK_SETTLEMENT_HOUSING.length} Urban Centers
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Critical Urban Assets</span>
            <span className="font-mono text-base font-bold text-emerald-400">
              {BENCHMARK_URBAN_INFRASTRUCTURE.length} Key Facilities
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Protected Biomes</span>
            <span className="font-mono text-base font-bold text-cyan-400">
              {BENCHMARK_NATURAL_HABITATS.length} Global Biomes
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Migration Corridors</span>
            <span className="font-mono text-base font-bold text-yellow-400">
              {BENCHMARK_WILDLIFE_CORRIDORS.length} Transboundary Routes
            </span>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto pb-px text-sm">
        <button
          onClick={() => setActiveTab('housing')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'housing'
              ? 'border-emerald-400 text-emerald-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Building2 className="w-4 h-4" />
          Housing & Human Settlements
        </button>
        <button
          onClick={() => setActiveTab('infrastructure')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'infrastructure'
              ? 'border-emerald-400 text-emerald-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Compass className="w-4 h-4" />
          Critical Infrastructure
        </button>
        <button
          onClick={() => setActiveTab('biomes')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'biomes'
              ? 'border-emerald-400 text-emerald-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="w-4 h-4" />
          Natural Biomes & Forest Cover
        </button>
        <button
          onClick={() => setActiveTab('corridors')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'corridors'
              ? 'border-emerald-400 text-emerald-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Activity className="w-4 h-4" />
          Wildlife Corridors & Connectivity
        </button>
        <button
          onClick={() => setActiveTab('restoration')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'restoration'
              ? 'border-emerald-400 text-emerald-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          Monitored Ecological Restoration
        </button>
        <button
          onClick={() => setActiveTab('synergies')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'synergies'
              ? 'border-emerald-400 text-emerald-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Share2 className="w-4 h-4" />
          Cross-Pillar Links
        </button>
      </div>

      {/* TAB 1: HOUSING & SETTLEMENTS */}
      {activeTab === 'housing' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Settlement Selector */}
            <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                Select Human Settlement
              </h3>
              <div className="space-y-2">
                {BENCHMARK_SETTLEMENT_HOUSING.map((item) => {
                  const isSelected = item.settlementId === selectedSettlementId;
                  return (
                    <button
                      key={item.settlementId}
                      onClick={() => setSelectedSettlementId(item.settlementId)}
                      className={`w-full text-left p-3 rounded-lg border transition-all text-xs ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-950/30'
                          : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-slate-200">
                        <span>{item.settlementName}</span>
                        <span className="font-mono text-emerald-400">{item.countryCode}</span>
                      </div>
                      <div className="text-slate-400 mt-1 flex items-center gap-2">
                        <span>Type: {item.entityType.replace('_', ' ')}</span>
                        <span aria-hidden="true">·</span>
                        <span>Density: {item.populationDensityPerKm2}/km²</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Settlement Detail */}
            <div className="lg:col-span-2 border border-slate-800 bg-slate-900/40 rounded-xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedSettlement.settlementName}</h2>
                  <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                    <span>Country: {selectedSettlement.countryCode}</span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize text-emerald-400">{selectedSettlement.entityType.replace(/_/g, ' ')}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-slate-500 uppercase tracking-wider block">
                    Urban Heat Island Differential
                  </span>
                  <span className="text-2xl font-bold font-mono text-amber-400">
                    +{selectedSettlement.urbanHeatIslandPeakDifferentialCelsius}°C
                  </span>
                  <span className="text-[10px] text-slate-400 block">Peak thermal excess</span>
                </div>
              </div>

              {/* 4 Core Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Informal Housing Share</span>
                  <span className="text-lg font-bold font-mono text-amber-400">
                    {selectedSettlement.informalSettlementPopulationPercent}%
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Unregulated tenure</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Overcrowding Rate</span>
                  <span className="text-lg font-bold font-mono text-slate-100">
                    {selectedSettlement.housingOvercrowdingRatePercent}%
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">&gt; 3 persons / room</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Piped Water Coverage</span>
                  <span className="text-lg font-bold font-mono text-cyan-400">
                    {selectedSettlement.pipedWaterDirectConnectionPercent}%
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Direct tap access</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Solid Waste Collection</span>
                  <span className="text-lg font-bold font-mono text-emerald-400">
                    {selectedSettlement.solidWasteCollectionCoveragePercent}%
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Municipal service</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-300 space-y-2">
                <div className="font-semibold text-slate-200 flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-400" />
                  Urban Resilience & Climate Exposure Assessment
                </div>
                <p className="leading-relaxed text-slate-400">
                  Settlements with high informal housing ({selectedSettlement.informalSettlementPopulationPercent}%) and peak heat island differentials (+{selectedSettlement.urbanHeatIslandPeakDifferentialCelsius}°C) experience compound risk during heatwaves and intense storm events. Integrating green spaces and bioswales reduces heat load and stormwater runoff simultaneously.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CRITICAL INFRASTRUCTURE */}
      {activeTab === 'infrastructure' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Critical Urban Infrastructure & Transport Arteries
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Monitoring essential bridges, rail corridors, and wholesale hubs for physical condition, replacement value, and climate exposure.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_URBAN_INFRASTRUCTURE.map((infra) => (
                <div key={infra.facilityId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                      Condition: {infra.assetConditionRating.toUpperCase()}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{infra.countryCode}</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{infra.facilityName}</h3>
                    <div className="text-xs text-slate-400 mt-1 capitalize">Category: {infra.facilityCategory.replace(/_/g, ' ')}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Replacement Value:</span>
                      <span className="text-slate-100 font-bold">${infra.replacementValueUsdMillions}M USD</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Climate Vulnerability:</span>
                      <span className="text-amber-400 font-bold capitalize">{infra.climateExposureVulnerability}</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded border border-slate-800">
                    <span className="text-slate-300 font-medium block">Daily Throughput:</span>
                    {infra.servicedDailyThroughput}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: NATURAL BIOMES */}
      {activeTab === 'biomes' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Natural Biomes, Forest Canopies & Keystone Species
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Ecosystem intactness monitoring across tropical rainforests, wetland networks, and temperate grasslands.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_NATURAL_HABITATS.map((bio) => (
                <div key={bio.habitatId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                      {bio.protectedAreaDesignationStatus.replace(/_/g, ' ')}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      Riparian: {bio.riparianOrJurisdictionCountries.join(' · ')}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{bio.habitatName}</h3>
                    <div className="text-xs text-slate-400 mt-1 capitalize">Biome: {bio.biomeCategory.replace(/_/g, ' ')}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Total Extent:</span>
                      <span className="text-slate-100 font-bold">{(bio.totalExtentAreaKm2 / 1e3).toLocaleString()}k km²</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Canopy Intactness:</span>
                      <span className="text-emerald-400 font-bold">{bio.canopyOrCoverIntactnessPercent}%</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Annual Deforestation:</span>
                      <span className="text-rose-400 font-bold">-{bio.annualDeforestationOrLossRatePercent}%/yr</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Protection Status:</span>
                      <span className="text-cyan-400 font-bold">Strict</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded border border-slate-800">
                    <span className="text-slate-300 font-medium block">Keystone Species Sustained:</span>
                    {bio.keystoneSpeciesSustained.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: WILDLIFE CORRIDORS */}
      {activeTab === 'corridors' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Transboundary Wildlife Corridors & Ecological Connectivity
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Preserving unfragmented migration pathways across international borders to enable genetic exchange and species climate adaptation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_WILDLIFE_CORRIDORS.map((corr) => (
                <div key={corr.corridorId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                      Connectivity: {corr.ecologicalConnectivityHealthScore} / 100
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      Spanning: {corr.spanningCountries.join(' · ')}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{corr.corridorName}</h3>
                    <div className="text-xs text-slate-400 mt-1">
                      Anchors: {corr.ecologicalAnchorProtectedAreas.join(' ↔ ')}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Corridor Length:</span>
                      <span className="text-slate-100 font-bold">{corr.linearLengthKm} km</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Minimum Width:</span>
                      <span className="text-cyan-400 font-bold">{corr.minimumWidthMeters} m</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Movement Count:</span>
                      <span className="text-emerald-400 font-bold">{(corr.wildlifeMovementFrequencyObservationsPerYear / 1e6).toFixed(1)} M/yr</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Barriers:</span>
                      <span className="text-amber-400 font-bold">{corr.structuralFragmentationBarriers.length} Identified</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded border border-slate-800">
                    <span className="text-slate-300 font-medium block">Key Intervention:</span>
                    {corr.interventionRequired}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: MONITORED ECOLOGICAL RESTORATION */}
      {activeTab === 'restoration' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Monitored Ecological Restoration vs Recovery Invariants
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Restoration activity is never equated to guaranteed ecological recovery without verified multi-year outcome audits (survival rates, species reestablishment, and community stewardship).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_ECOLOGICAL_RESTORATION.map((resto) => (
                <div key={resto.projectId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                      {resto.monitoredEcologicalOutcomeGrade.replace(/_/g, ' ')}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{resto.countryCode}</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{resto.projectName}</h3>
                    <div className="text-xs text-slate-400 mt-1 capitalize">Target: {resto.ecosystemTarget.replace(/_/g, ' ')}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Target Hectares:</span>
                      <span className="text-slate-100 font-bold">{resto.targetRestorationHectares.toLocaleString()} ha</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Active Hectares:</span>
                      <span className="text-emerald-400 font-bold">{resto.activeHectaresUnderRestoration.toLocaleString()} ha</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Survival Rate:</span>
                      <span className="text-cyan-400 font-bold">{resto.seedlingSurvivalOrRecoveryRatePercent}%</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Active Years:</span>
                      <span className="text-slate-100 font-bold">{resto.yearsUnderActiveRegeneration} yrs</span>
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
              Habitat Intelligence: Cross-Pillar Interconnections
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Empirical quantitative links showing how ecological corridors protect wildlife and riparian wetland buffers filter agricultural contaminants.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {habitatSynergies.map((syn, idx) => (
                <div key={idx} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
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
