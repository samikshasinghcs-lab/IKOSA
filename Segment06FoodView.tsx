/**
 * IKOSA — Segment 06: Food Intelligence View
 * 
 * Global food security, crop agriculture, soil health, cold-chain distribution,
 * livestock welfare (distinct from economic yield), sustainable fisheries,
 * alternative protein research, and cross-pillar links.
 */

import React, { useState } from 'react';
import {
  BENCHMARK_FOOD_SECURITY,
  BENCHMARK_AGRICULTURAL_PRODUCTION,
  BENCHMARK_COLD_CHAIN,
  BENCHMARK_LIVESTOCK_WELFARE,
  BENCHMARK_FISHERIES,
  BENCHMARK_ALTERNATIVE_PROTEINS,
  BENCHMARK_BATCH2_SYNERGIES
} from '../data/batch2Data';
import {
  Wheat,
  Activity,
  Layers,
  ThermometerSnowflake,
  ShieldCheck,
  AlertTriangle,
  Fish,
  Dna,
  Share2,
  TrendingDown,
  TrendingUp,
  MapPin,
  CheckCircle2,
  Info
} from 'lucide-react';

export const Segment06FoodView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'security' | 'crops' | 'coldchain' | 'livestock' | 'fisheries' | 'altprotein' | 'synergies'
  >('security');

  const [selectedRegionId, setSelectedRegionId] = useState<string>('food_sec_ken_nakuru');
  const [selectedCropId, setSelectedCropId] = useState<string>('crop_ken_maize');

  const selectedSecurity =
    BENCHMARK_FOOD_SECURITY.find((s) => s.regionId === selectedRegionId) ||
    BENCHMARK_FOOD_SECURITY[0];

  const selectedCrop =
    BENCHMARK_AGRICULTURAL_PRODUCTION.find((c) => c.id === selectedCropId) ||
    BENCHMARK_AGRICULTURAL_PRODUCTION[0];

  const foodSynergies = BENCHMARK_BATCH2_SYNERGIES.filter((s) => s.sourceSegment === '06_food');

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
            IKOSA Platform · Segment 06
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Wheat className="w-7 h-7 text-amber-400" />
            Food Intelligence Domain
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Global food-system intelligence monitoring caloric availability, household food affordability,
            regenerative agricultural production, soil organic carbon, cold-chain post-harvest preservation,
            genuine livestock welfare standards, sustainable marine stock yields, and alternative protein innovation.
          </p>
        </div>

        {/* Global Summary Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80 text-xs">
          <div>
            <span className="text-slate-500 block">Assessed Regions</span>
            <span className="font-mono text-base font-bold text-slate-200">
              {BENCHMARK_FOOD_SECURITY.length} Global Basins
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Monitored Crops</span>
            <span className="font-mono text-base font-bold text-amber-400">
              {BENCHMARK_AGRICULTURAL_PRODUCTION.length} Staple Varieties
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Cold Storage Hubs</span>
            <span className="font-mono text-base font-bold text-cyan-400">
              {BENCHMARK_COLD_CHAIN.length} Facilities
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Welfare Audits</span>
            <span className="font-mono text-base font-bold text-emerald-400">
              {BENCHMARK_LIVESTOCK_WELFARE.length} Herds Audited
            </span>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto pb-px text-sm">
        <button
          onClick={() => setActiveTab('security')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'security'
              ? 'border-amber-400 text-amber-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Activity className="w-4 h-4" />
          Global Food Security & Affordability
        </button>
        <button
          onClick={() => setActiveTab('crops')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'crops'
              ? 'border-amber-400 text-amber-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="w-4 h-4" />
          Agricultural Yields & Soil Health
        </button>
        <button
          onClick={() => setActiveTab('coldchain')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'coldchain'
              ? 'border-amber-400 text-amber-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ThermometerSnowflake className="w-4 h-4" />
          Cold-Chain & Post-Harvest
        </button>
        <button
          onClick={() => setActiveTab('livestock')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'livestock'
              ? 'border-amber-400 text-amber-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          Livestock & Animal Welfare
        </button>
        <button
          onClick={() => setActiveTab('fisheries')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'fisheries'
              ? 'border-amber-400 text-amber-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Fish className="w-4 h-4" />
          Fisheries & Aquatic Health
        </button>
        <button
          onClick={() => setActiveTab('altprotein')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'altprotein'
              ? 'border-amber-400 text-amber-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Dna className="w-4 h-4" />
          Alternative Proteins
        </button>
        <button
          onClick={() => setActiveTab('synergies')}
          className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'synergies'
              ? 'border-amber-400 text-amber-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Share2 className="w-4 h-4" />
          Cross-Pillar Links
        </button>
      </div>

      {/* TAB 1: FOOD SECURITY & AFFORDABILITY */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Region Selector */}
            <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                Select Monitored Region
              </h3>
              <div className="space-y-2">
                {BENCHMARK_FOOD_SECURITY.map((item) => {
                  const isSelected = item.regionId === selectedRegionId;
                  return (
                    <button
                      key={item.regionId}
                      onClick={() => setSelectedRegionId(item.regionId)}
                      className={`w-full text-left p-3 rounded-lg border transition-all text-xs ${
                        isSelected
                          ? 'border-amber-500 bg-amber-950/30'
                          : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-slate-200">
                        <span>{item.regionName}</span>
                        <span className="font-mono text-amber-400">{item.countryCode}</span>
                      </div>
                      <div className="text-slate-400 mt-1 flex items-center gap-2">
                        <span>Undernourishment: {item.undernourishmentPrevalencePercent}%</span>
                        <span aria-hidden="true">·</span>
                        <span>Income on Food: {item.foodAffordabilityIndex}%</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Region Detail */}
            <div className="lg:col-span-2 border border-slate-800 bg-slate-900/40 rounded-xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedSecurity.regionName}</h2>
                  <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                    <span>Country: {selectedSecurity.countryCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>Observation: {new Date(selectedSecurity.timestamp).toLocaleDateString()}</span>
                    <span aria-hidden="true">·</span>
                    <span>Attribution: {selectedSecurity.dataAttribution}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-slate-500 uppercase tracking-wider block">
                    Food Affordability Index
                  </span>
                  <span className="text-2xl font-bold font-mono text-amber-400">
                    {selectedSecurity.foodAffordabilityIndex}%
                  </span>
                  <span className="text-[10px] text-slate-400 block">of household expenditure</span>
                </div>
              </div>

              {/* 4 Core Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Undernourishment (PoU)</span>
                  <span className="text-lg font-bold font-mono text-slate-100">
                    {selectedSecurity.undernourishmentPrevalencePercent}%
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">FAO benchmark</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Moderate/Severe FIES</span>
                  <span className="text-lg font-bold font-mono text-amber-400">
                    {selectedSecurity.moderateOrSevereInsecurityPercent}%
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Household survey</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Dietary Diversity</span>
                  <span className="text-lg font-bold font-mono text-emerald-400">
                    {selectedSecurity.dietaryDiversityScore} / 10
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Micronutrient adequacy</span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[11px] block">Daily Caloric Base</span>
                  <span className="text-lg font-bold font-mono text-blue-400">
                    {selectedSecurity.caloricAvailabilityKcalPerCapitaDay} kcal
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Per capita / day</span>
                </div>
              </div>

              {/* Analytical Note: Availability vs Actual Affordability */}
              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-300 space-y-2">
                <div className="font-semibold text-slate-200 flex items-center gap-2">
                  <Info className="w-4 h-4 text-amber-400" />
                  Mandatory Distinction: Food Availability vs Household Affordability
                </div>
                <p className="leading-relaxed text-slate-400">
                  Physical availability of calories ({selectedSecurity.caloricAvailabilityKcalPerCapitaDay} kcal/capita) does not guarantee household food security. When households expend {selectedSecurity.foodAffordabilityIndex}% of monthly income on basic nutrition, minor price volatility (+{selectedSecurity.priceVolatilityAnomalyPercent}% current anomaly) triggers micronutrient substitution and dietary deprivation.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AGRICULTURAL YIELDS & SOIL HEALTH */}
      {activeTab === 'crops' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Global Crop Production & Soil Organic Carbon
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Agricultural productivity evaluated alongside ecological soil health indicators. Yield is measured in kilograms per hectare (kg/ha) with soil organic carbon (SOC) thresholds.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300 font-mono">
                <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800 uppercase tracking-wider text-[11px] font-sans">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Crop & Variety</th>
                    <th className="py-3 px-4 font-semibold">Jurisdiction</th>
                    <th className="py-3 px-4 font-semibold text-right">Yield (kg/ha)</th>
                    <th className="py-3 px-4 font-semibold text-right">Soil Carbon (SOC %)</th>
                    <th className="py-3 px-4 font-semibold">Irrigation Mode</th>
                    <th className="py-3 px-4 font-semibold text-right">Fertiliser (kg N/ha)</th>
                    <th className="py-3 px-4 font-semibold">Regenerative Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {BENCHMARK_AGRICULTURAL_PRODUCTION.map((crop) => (
                    <tr key={crop.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="py-3 px-4 font-sans font-medium text-white">{crop.cropName}</td>
                      <td className="py-3 px-4 font-sans text-slate-400">{crop.adminRegion}, {crop.countryCode}</td>
                      <td className="py-3 px-4 text-right font-bold text-amber-400">{crop.yieldKgPerHectare.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-emerald-400 font-bold">{crop.soilOrganicCarbonPercent.toFixed(2)}%</td>
                      <td className="py-3 px-4 font-sans capitalize text-slate-300">{crop.irrigationMethod.replace('_', ' ')}</td>
                      <td className="py-3 px-4 text-right text-slate-400">{crop.nitrogenFertiliserKgPerHa} kg</td>
                      <td className="py-3 px-4 font-sans">
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-800/60">
                          {crop.sustainablePracticeCertified ? 'Certified Regenerative' : 'Standard'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: COLD-CHAIN & POST-HARVEST */}
      {activeTab === 'coldchain' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Food Distribution & Cold-Chain Logistics Hubs
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Post-harvest loss mitigation through continuous temperature-controlled storage and renewable energy integration.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_COLD_CHAIN.map((facility) => (
                <div key={facility.facilityId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-400 border border-cyan-800">
                      Cold Hub
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{facility.countryCode}</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{facility.facilityName}</h3>
                    <div className="text-xs text-slate-400 mt-1">Managed: {facility.primaryCropManaged}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="bg-slate-950/60 p-2.5 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Capacity:</span>
                      <span className="text-slate-100 font-bold">{facility.coldStorageCapacityM3.toLocaleString()} m³</span>
                    </div>
                    <div className="bg-slate-950/60 p-2.5 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Set Temp:</span>
                      <span className="text-cyan-400 font-bold">{facility.refrigerationTemperatureCelsius}°C</span>
                    </div>
                    <div className="bg-slate-950/60 p-2.5 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Post-Harvest Loss:</span>
                      <span className="text-emerald-400 font-bold">{facility.postHarvestLossPercent}%</span>
                    </div>
                    <div className="bg-slate-950/60 p-2.5 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Grid Power Uptime:</span>
                      <span className="text-amber-400 font-bold">{facility.gridPowerReliabilityPercent}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: LIVESTOCK & ANIMAL WELFARE */}
      {activeTab === 'livestock' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Livestock Health & Animal Welfare Standards
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Animal husbandry conditions evaluated through veterinary proximity, mortality rates, stocking densities, and ethical welfare audits. Economic productivity is not treated as a substitute for animal welfare.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_LIVESTOCK_WELFARE.map((herd) => (
                <div key={herd.herdId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                      {herd.welfareAuditGrade.replace(/_/g, ' ')}
                    </span>
                    <span className="text-xs text-slate-400 font-mono capitalize">{herd.species}</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white capitalize">{herd.husbandryType.replace(/_/g, ' ')} Husbandry</h3>
                    <div className="text-xs text-slate-400 mt-1">{herd.adminRegion}, {herd.countryCode}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Stocking Density:</span>
                      <span className="text-slate-100 font-bold">{herd.stockingDensityAnimalsPerHa} animals/ha</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Vet Access Proximity:</span>
                      <span className="text-slate-100 font-bold">{herd.veterinaryAccessDistanceKm} km</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Herd Mortality Rate:</span>
                      <span className="text-emerald-400 font-bold">{herd.mortalityRatePercent}%</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Zoonotic Vaccination:</span>
                      <span className="text-cyan-400 font-bold">{herd.zoonoticVaccinationRatePercent}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: FISHERIES & AQUATIC HEALTH */}
      {activeTab === 'fisheries' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Fisheries Production & Aquatic Ecosystem Health
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Monitoring marine pelagic and inland freshwater catches against Maximum Sustainable Yield (MSY) thresholds.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_FISHERIES.map((fish) => (
                <div key={fish.waterBodyId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                      {fish.stockConditionStatus.replace(/_/g, ' ')}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      Riparian: {fish.countryCodes.join(' · ')}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{fish.waterBodyName}</h3>
                    <div className="text-xs text-slate-400 mt-1 capitalize">{fish.category.replace(/_/g, ' ')}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Annual Catch:</span>
                      <span className="text-amber-400 font-bold">{fish.annualCatchOrYieldTonnes.toLocaleString()} t</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Max Sustainable Yield:</span>
                      <span className="text-slate-100 font-bold">{fish.maximumSustainableYieldTonnes.toLocaleString()} t</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Aquatic Health Score:</span>
                      <span className="text-emerald-400 font-bold">{fish.aquaticEcosystemHealthScore} / 100</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Bycatch Mitigation:</span>
                      <span className="text-cyan-400 font-bold">{fish.bycatchMitigationEnforced ? 'Enforced' : 'Unregulated'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: ALTERNATIVE PROTEINS */}
      {activeTab === 'altprotein' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Alternative Protein Research & Fermentation Technologies
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Precision fermentation, cellular agriculture, and novel protein architectures evaluated across lifecycle footprint reductions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_ALTERNATIVE_PROTEINS.map((alt) => (
                <div key={alt.initiativeId} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                      {alt.developmentStage.replace(/_/g, ' ')}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{alt.countryCode}</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{alt.initiativeName}</h3>
                    <div className="text-xs text-slate-400 mt-1">{alt.leadResearchInstitution}</div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs font-mono pt-2 border-t border-slate-800 text-center">
                    <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Water Footprint</span>
                      <span className="text-emerald-400 font-bold">-{alt.waterFootprintReductionPercent}%</span>
                    </div>
                    <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">Land Footprint</span>
                      <span className="text-emerald-400 font-bold">-{alt.landFootprintReductionPercent}%</span>
                    </div>
                    <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 font-sans block">GHG Intensity</span>
                      <span className="text-cyan-400 font-bold">{alt.lifecycleGhgIntensityKgCO2ePerKg} kg</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: CROSS-PILLAR SYNERGIES */}
      {activeTab === 'synergies' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-1">
              Food Intelligence: Cross-Pillar Interconnections
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Empirical quantitative links showing how sustainable food production interacts directly with water scarcity, energy grids, healthcare outcomes, and planetary regeneration.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {foodSynergies.map((syn, idx) => (
                <div key={idx} className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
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
