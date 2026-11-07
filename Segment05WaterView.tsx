/**
 * IKOSA — Segment 05: Water Intelligence View
 * 
 * Flagship domain module addressing global freshwater availability,
 * drinking water safety (WHO/UNICEF JMP), in-situ water quality telemetry,
 * GRACE subsurface aquifer depletion, critical infrastructure, planetary risk radar,
 * and 10 cross-pillar linkages spanning human wellbeing, animal life, and biosphere regeneration.
 */

import React, { useState } from 'react';
import {
  BENCHMARK_WATER_AVAILABILITY,
  BENCHMARK_DRINKING_WATER_ACCESS,
  BENCHMARK_WATER_QUALITY,
  BENCHMARK_GROUNDWATER_AQUIFERS,
  BENCHMARK_WATER_INFRASTRUCTURE,
  BENCHMARK_WATER_RISKS,
  BENCHMARK_WATER_CROSS_PILLAR_LINKAGES
} from '../data/batch1Data';
import {
  WaterAvailabilityRecord,
  DrinkingWaterAccessRecord,
  WaterQualityParameterRecord,
  GroundwaterAquiferRecord,
  WaterInfrastructureFacility,
  WaterRiskAssessment,
  WaterCrossPillarLinkage
} from '../types/batch1';
import {
  Droplets,
  Activity,
  Layers,
  ShieldCheck,
  AlertTriangle,
  Building2,
  TrendingDown,
  TrendingUp,
  Gauge,
  Compass,
  ArrowRight,
  Filter,
  CheckCircle2,
  AlertCircle,
  Share2,
  Info
} from 'lucide-react';

export const Segment05WaterView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'availability' | 'access' | 'quality' | 'aquifers' | 'infrastructure' | 'risks' | 'linkages'
  >('availability');

  const [selectedBasinId, setSelectedBasinId] = useState<string>('basin_lake_victoria');
  const [selectedQualityStation, setSelectedQualityStation] = useState<string>('wq_ken_naivasha_01');
  const [selectedAquiferId, setSelectedAquiferId] = useState<string>('aq_rift_valley_central');
  const [selectedRiskRegion, setSelectedRiskRegion] = useState<string>('basin_lake_victoria');

  const selectedAvailability =
    BENCHMARK_WATER_AVAILABILITY.find((a) => a.basinId === selectedBasinId) ||
    BENCHMARK_WATER_AVAILABILITY[0];

  const selectedStation =
    BENCHMARK_WATER_QUALITY.find((s) => s.stationId === selectedQualityStation) ||
    BENCHMARK_WATER_QUALITY[0];

  const selectedAquifer =
    BENCHMARK_GROUNDWATER_AQUIFERS.find((a) => a.aquiferId === selectedAquiferId) ||
    BENCHMARK_GROUNDWATER_AQUIFERS[0];

  const selectedRisk =
    BENCHMARK_WATER_RISKS.find((r) => r.regionId === selectedRiskRegion) ||
    BENCHMARK_WATER_RISKS[0];

  // Helper for water stress badge color
  const getStressBadge = (stressIndex: number) => {
    if (stressIndex >= 60) {
      return { label: 'Severe Stress', color: 'text-rose-400 bg-rose-950/40 border-rose-800/60' };
    }
    if (stressIndex >= 40) {
      return { label: 'Stressed', color: 'text-amber-400 bg-amber-950/40 border-amber-800/60' };
    }
    if (stressIndex >= 20) {
      return { label: 'Moderate', color: 'text-yellow-400 bg-yellow-950/40 border-yellow-800/60' };
    }
    return { label: 'Sufficient', color: 'text-emerald-400 bg-emerald-950/40 border-emerald-800/60' };
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs uppercase tracking-wider text-cyan-400 font-semibold">
            IKOSA Platform · Segment 05
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Droplets className="w-7 h-7 text-cyan-400" />
            Water Intelligence Domain
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Planetary hydrological intelligence tracking freshwater availability, drinking water equity,
            high-resolution chemical and microbiological water quality, NASA GRACE subsurface aquifer depletion,
            critical infrastructure resilience, and multi-system cross-pillar impacts.
          </p>
        </div>

        {/* Global Summary Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80 text-xs">
          <div>
            <span className="text-slate-500 block">Monitored Basins</span>
            <span className="font-mono text-base font-bold text-slate-200">
              {BENCHMARK_WATER_AVAILABILITY.length} Global Catchments
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Water Quality Stations</span>
            <span className="font-mono text-base font-bold text-cyan-400">
              {BENCHMARK_WATER_QUALITY.length} In-Situ Sensors
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Transboundary Aquifers</span>
            <span className="font-mono text-base font-bold text-blue-400">
              {BENCHMARK_GROUNDWATER_AQUIFERS.length} Subsurface Systems
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Cross-Pillar Linkages</span>
            <span className="font-mono text-base font-bold text-emerald-400">
              10 Interconnected Domains
            </span>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto pb-px text-sm">
        <button
          onClick={() => setActiveTab('availability')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'availability'
              ? 'border-cyan-400 text-cyan-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Activity className="w-4 h-4" />
          Freshwater Availability & Stress
        </button>
        <button
          onClick={() => setActiveTab('access')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'access'
              ? 'border-cyan-400 text-cyan-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          Drinking Water Equity (JMP)
        </button>
        <button
          onClick={() => setActiveTab('quality')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'quality'
              ? 'border-cyan-400 text-cyan-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Gauge className="w-4 h-4" />
          Water Quality & Sensor Telemetry
        </button>
        <button
          onClick={() => setActiveTab('aquifers')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'aquifers'
              ? 'border-cyan-400 text-cyan-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="w-4 h-4" />
          Groundwater & GRACE Aquifers
        </button>
        <button
          onClick={() => setActiveTab('infrastructure')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'infrastructure'
              ? 'border-cyan-400 text-cyan-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Building2 className="w-4 h-4" />
          Critical Facilities & Treatment
        </button>
        <button
          onClick={() => setActiveTab('risks')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'risks'
              ? 'border-cyan-400 text-cyan-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          Planetary Risk Radar
        </button>
        <button
          onClick={() => setActiveTab('linkages')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'linkages'
              ? 'border-cyan-400 text-cyan-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Share2 className="w-4 h-4" />
          10 Cross-Pillar Linkages
        </button>
      </div>

      {/* TAB 1: FRESHWATER AVAILABILITY & STRESS */}
      {activeTab === 'availability' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Catchment Basin Selector */}
            <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                Select Hydrological Catchment
              </h3>
              <div className="space-y-2">
                {BENCHMARK_WATER_AVAILABILITY.map((item) => {
                  const badge = getStressBadge(item.waterStressIndexPercent);
                  const isSelected = item.basinId === selectedBasinId;
                  return (
                    <button
                      key={item.basinId}
                      onClick={() => setSelectedBasinId(item.basinId)}
                      className={`w-full text-left p-3 rounded-lg border transition-all text-xs ${
                        isSelected
                          ? 'border-cyan-500 bg-cyan-950/30'
                          : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-slate-200">
                        <span>{item.basinName}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded border ${badge.color}`}>
                          {badge.label}
                        </span>
                      </div>
                      <div className="text-slate-400 mt-1 flex items-center gap-2">
                        <span>Country: {item.countryCode}</span>
                        <span aria-hidden="true">·</span>
                        <span>Stress: {item.waterStressIndexPercent}%</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* In-Depth Availability Metrics */}
            <div className="lg:col-span-2 border border-slate-800 bg-slate-900/40 rounded-xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedAvailability.basinName}</h2>
                  <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                    <span>Sovereign Code: {selectedAvailability.countryCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>Observation: {new Date(selectedAvailability.timestamp).toLocaleDateString()}</span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize text-cyan-400">
                      Variability: {selectedAvailability.seasonalVariabilityStatus.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-slate-500 uppercase tracking-wider block">
                    Water Stress Index (SDG 6.4.2)
                  </span>
                  <span className="text-2xl font-bold font-mono text-cyan-400">
                    {selectedAvailability.waterStressIndexPercent}%
                  </span>
                </div>
              </div>

              {/* 4 Core Quantitative Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Surface Water Volume</span>
                  <span className="text-lg font-bold font-mono text-slate-100">
                    {(selectedAvailability.surfaceWaterVolumeM3 / 1e9).toFixed(1)} B m³
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Hydrological storage</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">River Discharge</span>
                  <span className="text-lg font-bold font-mono text-cyan-400">
                    {selectedAvailability.riverDischargeM3PerSec.toLocaleString()} m³/s
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Downstream flow rate</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Reservoir Storage</span>
                  <span className="text-lg font-bold font-mono text-emerald-400">
                    {selectedAvailability.reservoirStoragePercent}%
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Current impoundment</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Renewable Per Capita</span>
                  <span className="text-lg font-bold font-mono text-blue-400">
                    {selectedAvailability.renewableResourcesPerCapitaM3.toLocaleString()} m³
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Annual / person</span>
                </div>
              </div>

              {/* Falkenmark Analysis & Operational Insight */}
              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-300 space-y-2">
                <div className="font-semibold text-slate-200 flex items-center gap-2">
                  <Info className="w-4 h-4 text-cyan-400" />
                  Hydrological Evaluation & Seasonal Fluctuation
                </div>
                <p className="leading-relaxed text-slate-400">
                  Groundwater static table is recorded at{' '}
                  <span className="text-slate-200 font-mono font-medium">
                    {selectedAvailability.groundwaterDepthMeters} meters
                  </span>{' '}
                  below ground surface. Sustainable Falkenmark threshold recommends a minimum of 1,700 m³ per capita per year;
                  regions below 1,000 m³ experience chronic scarcity impacting economic growth and human wellbeing.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DRINKING WATER EQUITY (JMP) */}
      {activeTab === 'access' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Global Drinking Water Equity & JMP Standards
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Evaluation according to the WHO/UNICEF Joint Monitoring Programme (JMP) criteria:
              water accessible on premises, available when needed (hours/day), and free from fecal or chemical contaminants.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Jurisdiction / Entity</th>
                    <th className="py-3 px-4 font-semibold">Classification</th>
                    <th className="py-3 px-4 font-semibold text-right">Safely Managed (%)</th>
                    <th className="py-3 px-4 font-semibold text-right">Basic Access (%)</th>
                    <th className="py-3 px-4 font-semibold text-right">Continuity (Hrs/Day)</th>
                    <th className="py-3 px-4 font-semibold">Chemical Hazard Risk</th>
                    <th className="py-3 px-4 font-semibold text-right">Affordability Index</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {BENCHMARK_DRINKING_WATER_ACCESS.map((access, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                      <td className="py-3 px-4 font-sans font-medium text-white">
                        {access.entityName} ({access.countryCode})
                      </td>
                      <td className="py-3 px-4 font-sans capitalize text-slate-400">
                        {access.ruralOrUrban.replace('_', ' ')}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-cyan-400">
                        {access.safelyManagedWaterPercent.toFixed(1)}%
                      </td>
                      <td className="py-3 px-4 text-right text-slate-200">
                        {access.basicWaterAccessPercent.toFixed(1)}%
                      </td>
                      <td className="py-3 px-4 text-right text-emerald-400">
                        {access.serviceContinuityHoursPerDay.toFixed(1)} h
                      </td>
                      <td className="py-3 px-4 font-sans">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-medium border ${
                            access.arsenicOrFluorideRisk === 'high'
                              ? 'text-rose-400 bg-rose-950/40 border-rose-800/50'
                              : access.arsenicOrFluorideRisk === 'moderate'
                              ? 'text-amber-400 bg-amber-950/40 border-amber-800/50'
                              : 'text-emerald-400 bg-emerald-950/40 border-emerald-800/50'
                          }`}
                        >
                          {access.arsenicOrFluorideRisk.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right text-slate-400">
                        {access.affordabilityIndex.toFixed(1)}% of income
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: WATER QUALITY & SENSOR TELEMETRY */}
      {activeTab === 'quality' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Station List */}
            <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-cyan-400" />
                Monitoring Stations
              </h3>
              <div className="space-y-2">
                {BENCHMARK_WATER_QUALITY.map((station) => {
                  const isSelected = station.stationId === selectedQualityStation;
                  return (
                    <button
                      key={station.stationId}
                      onClick={() => setSelectedQualityStation(station.stationId)}
                      className={`w-full text-left p-3 rounded-lg border transition-all text-xs ${
                        isSelected
                          ? 'border-cyan-500 bg-cyan-950/30'
                          : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="font-semibold text-slate-200">{station.stationName}</div>
                      <div className="text-slate-400 mt-1 flex items-center gap-2">
                        <span>{station.waterBodyName}</span>
                      </div>
                      <div className="mt-2 text-[10px] font-mono text-cyan-400">
                        {station.overallQualityGrade.replace(/_/g, ' ')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Station In-Depth Telemetry */}
            <div className="lg:col-span-2 border border-slate-800 bg-slate-900/40 rounded-xl p-6 space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white">{selectedStation.stationName}</h2>
                  <span className="px-2.5 py-1 rounded text-xs font-semibold bg-cyan-950/60 text-cyan-300 border border-cyan-800">
                    {selectedStation.overallQualityGrade.replace(/_/g, ' ')}
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                  <span>Water Body: {selectedStation.waterBodyName}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Coordinates: {selectedStation.coordinates.latitude.toFixed(4)},{' '}
                    {selectedStation.coordinates.longitude.toFixed(4)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Attribution: {selectedStation.sourceAttribution}</span>
                </div>
              </div>

              {/* 7 Core Chemical/Microbial Parameters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg">
                  <span className="text-[11px] text-slate-500 block">Dissolved Oxygen</span>
                  <span className="text-base font-bold font-mono text-emerald-400">
                    {selectedStation.dissolvedOxygenMgPerL} mg/L
                  </span>
                  <span className="text-[10px] text-slate-400 block">Target &gt; 5.0 mg/L</span>
                </div>

                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg">
                  <span className="text-[11px] text-slate-500 block">pH Level</span>
                  <span className="text-base font-bold font-mono text-slate-200">
                    {selectedStation.pH.toFixed(1)}
                  </span>
                  <span className="text-[10px] text-slate-400 block">Optimal 6.5–8.5</span>
                </div>

                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg">
                  <span className="text-[11px] text-slate-500 block">Coliform Pathogens</span>
                  <span className="text-base font-bold font-mono text-amber-400">
                    {selectedStation.microbialColiformCFUPer100ml} CFU/100ml
                  </span>
                  <span className="text-[10px] text-slate-400 block">Potable ceiling &lt; 1</span>
                </div>

                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg">
                  <span className="text-[11px] text-slate-500 block">Turbidity</span>
                  <span className="text-base font-bold font-mono text-slate-200">
                    {selectedStation.turbidityNTU} NTU
                  </span>
                  <span className="text-[10px] text-slate-400 block">WHO safe &lt; 5 NTU</span>
                </div>

                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg">
                  <span className="text-[11px] text-slate-500 block">Nitrates (NO₃⁻)</span>
                  <span className="text-base font-bold font-mono text-blue-400">
                    {selectedStation.nitratesMgPerL} mg/L
                  </span>
                  <span className="text-[10px] text-slate-400 block">Eutrophic ceiling &lt; 50</span>
                </div>

                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg">
                  <span className="text-[11px] text-slate-500 block">Heavy Metal (Lead)</span>
                  <span className="text-base font-bold font-mono text-slate-200">
                    {selectedStation.leadPpb} ppb
                  </span>
                  <span className="text-[10px] text-slate-400 block">Action limit &lt; 10 ppb</span>
                </div>

                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg">
                  <span className="text-[11px] text-slate-500 block">Total Salinity</span>
                  <span className="text-base font-bold font-mono text-slate-200">
                    {selectedStation.salinityPpm} ppm
                  </span>
                  <span className="text-[10px] text-slate-400 block">Dissolved solids</span>
                </div>

                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg">
                  <span className="text-[11px] text-slate-500 block">Telemetry Status</span>
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 mt-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Calibrated
                  </span>
                  <span className="text-[10px] text-slate-400 block">UTC Monitored</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-300">
                <span className="font-semibold text-slate-200 block mb-1">
                  Sampling Protocol & Analytical Methodology:
                </span>
                <p className="text-slate-400 leading-relaxed font-mono">
                  {selectedStation.samplingMethodology}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: GROUNDWATER & GRACE AQUIFERS */}
      {activeTab === 'aquifers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Aquifer List */}
            <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                Subsurface Aquifer Systems
              </h3>
              <div className="space-y-2">
                {BENCHMARK_GROUNDWATER_AQUIFERS.map((aquifer) => {
                  const isSelected = aquifer.aquiferId === selectedAquiferId;
                  return (
                    <button
                      key={aquifer.aquiferId}
                      onClick={() => setSelectedAquiferId(aquifer.aquiferId)}
                      className={`w-full text-left p-3 rounded-lg border transition-all text-xs ${
                        isSelected
                          ? 'border-cyan-500 bg-cyan-950/30'
                          : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="font-semibold text-slate-200">{aquifer.aquiferName}</div>
                      <div className="text-slate-400 mt-1 flex items-center gap-2">
                        <span>Riparian: {aquifer.riparianCountries.join(', ')}</span>
                      </div>
                      <div className="mt-2 text-[10px] font-mono text-cyan-400 capitalize">
                        Status: {aquifer.vulnerabilityStatus.replace('_', ' ')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Aquifer In-Depth View */}
            <div className="lg:col-span-2 border border-slate-800 bg-slate-900/40 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedAquifer.aquiferName}</h2>
                  <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                    <span>Riparian States: {selectedAquifer.riparianCountries.join(' · ')}</span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize text-cyan-400 font-semibold">
                      {selectedAquifer.vulnerabilityStatus.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>

              {/* GRACE-FO Gravity Anomaly & Extraction Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-lg">
                  <span className="text-[11px] text-slate-500 block">NASA GRACE Anomaly</span>
                  <span
                    className={`text-xl font-bold font-mono ${
                      selectedAquifer.gravimetricAnomalyCmWater < 0 ? 'text-amber-400' : 'text-emerald-400'
                    }`}
                  >
                    {selectedAquifer.gravimetricAnomalyCmWater > 0 ? '+' : ''}
                    {selectedAquifer.gravimetricAnomalyCmWater} cm
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-1">Water equivalent thickness</span>
                </div>

                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-lg">
                  <span className="text-[11px] text-slate-500 block">Natural Recharge</span>
                  <span className="text-xl font-bold font-mono text-slate-200">
                    {selectedAquifer.rechargeRateMmPerYear} mm/yr
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-1">Hydrological replenishment</span>
                </div>

                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-lg">
                  <span className="text-[11px] text-slate-500 block">Current Extraction</span>
                  <span className="text-xl font-bold font-mono text-cyan-400">
                    {selectedAquifer.extractionRateMmPerYear} mm/yr
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-1">Agricultural & municipal</span>
                </div>

                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-lg">
                  <span className="text-[11px] text-slate-500 block">Decadal Trend</span>
                  <span
                    className={`text-xl font-bold font-mono ${
                      selectedAquifer.depletionTrendPercentPerDecade > 3
                        ? 'text-rose-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    -{selectedAquifer.depletionTrendPercentPerDecade}%
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-1">Loss rate per 10 years</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-300">
                <span className="font-semibold text-slate-200 block mb-1">
                  Aquifer Conservation & Sustainable Yield Assessment
                </span>
                <p className="text-slate-400 leading-relaxed">
                  {selectedAquifer.extractionRateMmPerYear > selectedAquifer.rechargeRateMmPerYear ? (
                    <span className="text-amber-400">
                      Warning: Groundwater extraction rate ({selectedAquifer.extractionRateMmPerYear} mm/yr) exceeds natural recharge rate ({selectedAquifer.rechargeRateMmPerYear} mm/yr). Ongoing overdraft threatens future baseflow to riparian ecosystems.
                    </span>
                  ) : (
                    <span className="text-emerald-400">
                      Sustainable Balance: Natural recharge exceeds extraction. Subsurface storage volume remains resilient against decadal droughts.
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: CRITICAL FACILITIES & TREATMENT */}
      {activeTab === 'infrastructure' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Critical Water Infrastructure Registry
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Inventory of major dams, reverse osmosis desalination, and advanced wastewater reclamation plants.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {BENCHMARK_WATER_INFRASTRUCTURE.map((facility) => (
                <div
                  key={facility.id}
                  className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-400 border border-cyan-800">
                        {facility.facilityType.replace(/_/g, ' ')}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        Est. {facility.commissionYear}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-white">{facility.name}</h3>
                    <div className="text-xs text-slate-400">
                      <span>{facility.adminRegion}, {facility.countryCode}</span>
                    </div>

                    <div className="pt-2 border-t border-slate-800 space-y-1.5 text-xs font-mono">
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-sans">Capacity:</span>
                        <span className="text-slate-200">
                          {facility.designCapacityM3PerDay.toLocaleString()} m³/day
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-sans">Throughput:</span>
                        <span className="text-cyan-400">
                          {facility.currentThroughputM3PerDay.toLocaleString()} m³/day
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-sans">Population:</span>
                        <span className="text-emerald-400">
                          {facility.servicedPopulation.toLocaleString()} citizens
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded border border-slate-800">
                    <span className="text-slate-300 font-semibold block mb-0.5">Technology:</span>
                    {facility.technologyType}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: PLANETARY RISK RADAR */}
      {activeTab === 'risks' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Risk Region Selector */}
            <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                Select Risk Assessment Region
              </h3>
              <div className="space-y-2">
                {BENCHMARK_WATER_RISKS.map((risk) => {
                  const isSelected = risk.regionId === selectedRiskRegion;
                  return (
                    <button
                      key={risk.regionId}
                      onClick={() => setSelectedRiskRegion(risk.regionId)}
                      className={`w-full text-left p-3 rounded-lg border transition-all text-xs ${
                        isSelected
                          ? 'border-amber-500 bg-amber-950/30'
                          : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="font-semibold text-slate-200">{risk.regionName}</div>
                      <div className="text-slate-400 mt-1 flex items-center justify-between">
                        <span>Country: {risk.countryCode}</span>
                        <span className="font-mono font-bold text-amber-400">
                          Score: {risk.compositeVulnerabilityIndex.toFixed(1)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Risk Breakdown Detail */}
            <div className="lg:col-span-2 border border-slate-800 bg-slate-900/40 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedRisk.regionName}</h2>
                  <div className="text-xs text-slate-400 mt-1">
                    Risk Category:{' '}
                    <span className="font-bold uppercase text-amber-400">
                      {selectedRisk.riskCategory}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-slate-500 uppercase tracking-wider block">
                    Composite Vulnerability
                  </span>
                  <span className="text-2xl font-bold font-mono text-amber-400">
                    {selectedRisk.compositeVulnerabilityIndex.toFixed(1)} / 100
                  </span>
                </div>
              </div>

              {/* Multi-Hazard Scores */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg text-center">
                  <span className="text-[10px] text-slate-500 uppercase block">Drought Exposure</span>
                  <span className="text-lg font-bold font-mono text-amber-400 mt-1 block">
                    {selectedRisk.droughtExposureScore}
                  </span>
                </div>
                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg text-center">
                  <span className="text-[10px] text-slate-500 uppercase block">Flood Disruption</span>
                  <span className="text-lg font-bold font-mono text-cyan-400 mt-1 block">
                    {selectedRisk.floodDisruptionScore}
                  </span>
                </div>
                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg text-center">
                  <span className="text-[10px] text-slate-500 uppercase block">Chemical Hazard</span>
                  <span className="text-lg font-bold font-mono text-slate-200 mt-1 block">
                    {selectedRisk.chemicalContaminationScore}
                  </span>
                </div>
                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg text-center">
                  <span className="text-[10px] text-slate-500 uppercase block">Groundwater Stress</span>
                  <span className="text-lg font-bold font-mono text-blue-400 mt-1 block">
                    {selectedRisk.groundwaterDepletionScore}
                  </span>
                </div>
                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg text-center">
                  <span className="text-[10px] text-slate-500 uppercase block">Eco Degradation</span>
                  <span className="text-lg font-bold font-mono text-rose-400 mt-1 block">
                    {selectedRisk.ecosystemDegradationScore}
                  </span>
                </div>
              </div>

              {/* Alert Observations */}
              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 text-xs space-y-2">
                <span className="font-semibold text-slate-200 block">
                  Ground Sensor & Satellite Alert Observations:
                </span>
                <ul className="space-y-1.5 text-slate-400">
                  {selectedRisk.alertObservations.map((obs, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{obs}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: 10 CROSS-PILLAR LINKAGES */}
      {activeTab === 'linkages' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Water Domain: 10 Cross-Pillar Linkages
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Water is the foundational medium of the biosphere. These empirical linkages map how freshwater
              governance directly impacts food security, energy generation, human disease vectors, climate stability,
              biodiversity habitats, circular economies, employment, education, animal welfare, and ecosystem restoration.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_WATER_CROSS_PILLAR_LINKAGES.map((linkage, idx) => (
                <div
                  key={idx}
                  className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                      Linkage → {linkage.targetPillar.replace('_', ' ')}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {linkage.linkageType}
                    </span>
                  </div>

                  <div className="text-xs text-slate-300 font-semibold">
                    Metric: {linkage.metricName}
                  </div>

                  <div className="p-3 bg-slate-950/60 rounded border border-slate-800 text-xs text-slate-400 space-y-1.5">
                    <div>
                      <span className="text-slate-300 font-medium">Measured Impact: </span>
                      {linkage.measuredCorrelationOrImpact}
                    </div>
                    <div>
                      <span className="text-slate-300 font-medium">Empirical Ground Truth: </span>
                      {linkage.dataPointSummary}
                    </div>
                    <div className="text-emerald-400 pt-1 border-t border-slate-800/80">
                      <span className="font-medium">Intervention Synergy: </span>
                      {linkage.interventionSynergy}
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
