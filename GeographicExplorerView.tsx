/**
 * IKOSA — Global Geographic Intelligence Explorer (Segment 01)
 * Decouples political administrative hierarchies (Country / State / Province / Canton / County)
 * from natural biophysical boundaries (River Basins, Marine Ecoregions, Biomes, Agro-Ecological Zones).
 * Zero hardcoded single-country assumptions.
 */

import React, { useState } from 'react';
import { GLOBAL_COUNTRY_REGISTRY } from '../services/standardisationEngine';
import { Dataset, StandardisedObservation } from '../types/intelligence';
import { Globe, MapPin, Layers, Trees, Droplet, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

interface GeographicExplorerViewProps {
  datasets: Dataset[];
  onInspectProvenance: (obs: StandardisedObservation) => void;
}

export const GeographicExplorerView: React.FC<GeographicExplorerViewProps> = ({
  datasets,
  onInspectProvenance
}) => {
  const [selectedIso, setSelectedIso] = useState<string>('KEN');
  const [activeGeoView, setActiveGeoView] = useState<'administrative' | 'biophysical'>('administrative');

  const allObservations = datasets.flatMap((d) => d.sampleObservations);

  const countries = Object.values(GLOBAL_COUNTRY_REGISTRY);
  const currentCountry = GLOBAL_COUNTRY_REGISTRY[selectedIso] || countries[0];

  const countryObservations = allObservations.filter(
    (o) => o.geographicHierarchy.countryCode === selectedIso
  );

  const ECOLOGICAL_BASINS = [
    {
      id: 'basin_amazon',
      name: 'Amazon River Basin & Tropical Rainforest Biome',
      type: 'River Basin & Terrestrial Biome',
      countries: ['BRA', 'COL', 'PER', 'BOL'],
      areaKm2: '6,300,000 km²',
      pillars: ['water', 'habitat', 'climate'],
      description: 'World\'s largest freshwater discharge system; stores ~150-200 billion tonnes of biogenic carbon.'
    },
    {
      id: 'basin_rhine',
      name: 'Rhine River Basin & Alpine Headwaters',
      type: 'River Basin',
      countries: ['DEU', 'CHE', 'FRA', 'NLD'],
      areaKm2: '185,000 km²',
      pillars: ['water', 'energy', 'circular'],
      description: 'Major Western European hydrological artery supporting 58 million inhabitants and transboundary navigation.'
    },
    {
      id: 'basin_lake_victoria',
      name: 'Lake Victoria Basin & Upper Nile Headwaters',
      type: 'Watershed & Freshwater Ecosystem',
      countries: ['KEN', 'UGA', 'TZA'],
      areaKm2: '184,000 km²',
      pillars: ['water', 'food', 'health'],
      description: 'Africa\'s largest freshwater body, regulating regional microclimates and sustaining artisanal fisheries.'
    },
    {
      id: 'basin_coral_triangle',
      name: 'Coral Triangle Marine Ecoregion',
      type: 'Marine Ecoregion',
      countries: ['IDN', 'MYS', 'PHL', 'PNG', 'SLB', 'TLS'],
      areaKm2: '6,000,000 km²',
      pillars: ['habitat', 'food'],
      description: 'Global epicentre of marine biodiversity holding 76% of all known coral species and coastal mangroves.'
    },
    {
      id: 'basin_murray_darling',
      name: 'Murray-Darling Hydrographic Basin',
      type: 'River Basin & Semi-Arid Ecosystem',
      countries: ['AUS'],
      areaKm2: '1,061,000 km²',
      pillars: ['water', 'food'],
      description: 'Australia\'s primary agricultural basin spanning 14% of the continent, vulnerable to decadal drought.'
    },
    {
      id: 'basin_mackenzie',
      name: 'Mackenzie River Basin & Boreal Shield',
      type: 'Sub-Arctic Basin',
      countries: ['CAN'],
      areaKm2: '1,805,000 km²',
      pillars: ['climate', 'water', 'habitat'],
      description: 'North America\'s largest northward-flowing river basin, monitoring permafrost thaw and carbon flux.'
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Global Geographic Intelligence
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Decoupled spatial architecture: flexible sovereign administrative tiers and non-political biophysical basins.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="flex items-center gap-2 p-1 bg-slate-900 border border-slate-800 rounded-lg w-fit">
        <button
          onClick={() => setActiveGeoView('administrative')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeGeoView === 'administrative'
              ? 'bg-slate-800 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>Sovereign Administrative Hierarchies</span>
        </button>
        <button
          onClick={() => setActiveGeoView('biophysical')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeGeoView === 'biophysical'
              ? 'bg-slate-800 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Droplet className="w-3.5 h-3.5" />
          <span>Non-Political Biophysical Basins</span>
        </button>
      </div>

      {activeGeoView === 'administrative' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Country Selector Column */}
          <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-5 space-y-3">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Configured Sovereign Territories
            </h2>
            <div className="space-y-1.5">
              {countries.map((c) => {
                const isSelected = selectedIso === c.iso3;
                const obsForCountry = allObservations.filter(
                  (o) => o.geographicHierarchy.countryCode === c.iso3
                ).length;

                return (
                  <button
                    key={c.iso3}
                    onClick={() => setSelectedIso(c.iso3)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-cyan-500 bg-slate-950 text-white'
                        : 'border-slate-800/80 bg-slate-900/30 text-slate-300 hover:bg-slate-800/40'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-semibold">{c.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono">
                        {c.continent} · ISO {c.iso3}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400">
                      {obsForCountry > 0 ? `${obsForCountry} obs` : 'Registered'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hierarchy Details Column */}
          <div className="lg:col-span-2 border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-6">
            <div className="flex items-start justify-between pb-4 border-b border-slate-800">
              <div>
                <div className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                  {currentCountry.continent} · ISO 3166-1 alpha-3: {currentCountry.iso3}
                </div>
                <h2 className="text-xl font-bold text-white mt-1">{currentCountry.name}</h2>
                <div className="text-xs text-slate-400 mt-0.5">
                  Decoupled administrative configuration for sovereign regional tiers.
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-mono text-emerald-400 font-semibold block">
                  STANDARDISED
                </span>
                <span className="text-[10px] text-slate-500">ISO-3166 Compliant</span>
              </div>
            </div>

            {/* Administrative Hierarchy Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg space-y-1">
                <span className="text-slate-500 text-[10px] font-mono uppercase block">
                  Admin Level 0 (Nation)
                </span>
                <span className="font-semibold text-slate-100">{currentCountry.name}</span>
                <span className="text-[11px] text-slate-400 block font-mono">Code: {currentCountry.iso3}</span>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg space-y-1">
                <span className="text-slate-500 text-[10px] font-mono uppercase block">
                  Admin Level 1 (Regional)
                </span>
                <span className="font-semibold text-cyan-300">{currentCountry.adminLevel1Type}</span>
                <span className="text-[11px] text-slate-400 block">Sovereign regional tier</span>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg space-y-1">
                <span className="text-slate-500 text-[10px] font-mono uppercase block">
                  Admin Level 2 (Municipal/Local)
                </span>
                <span className="font-semibold text-cyan-300">{currentCountry.adminLevel2Type}</span>
                <span className="text-[11px] text-slate-400 block">Municipal / District tier</span>
              </div>
            </div>

            {/* Verified Ingested Observations for this Country */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-white uppercase tracking-wider">
                  Verified Ingested Observations ({countryObservations.length})
                </h3>
                <span className="text-[10px] text-slate-500 font-mono">
                  Honest Coverage (No Fabricated Stats)
                </span>
              </div>

              {countryObservations.length > 0 ? (
                <div className="border border-slate-800 rounded-lg overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                      <tr>
                        <th className="py-2 px-3">Division</th>
                        <th className="py-2 px-3">Metric</th>
                        <th className="py-2 px-3 text-right">Raw</th>
                        <th className="py-2 px-3 text-right text-cyan-400">SI Value</th>
                        <th className="py-2 px-3 text-right">Provenance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {countryObservations.map((obs) => (
                        <tr key={obs.id} className="hover:bg-slate-800/40">
                          <td className="py-2 px-3 font-sans">
                            {obs.geographicHierarchy.adminLevel1Value || currentCountry.adminLevel1Type}
                          </td>
                          <td className="py-2 px-3 text-slate-300 font-sans">{obs.dimension}</td>
                          <td className="py-2 px-3 text-right text-slate-400">
                            {obs.originalValue} {obs.originalUnit}
                          </td>
                          <td className="py-2 px-3 text-right text-cyan-300 font-semibold">
                            {obs.standardisedValue.toLocaleString()} {obs.standardisedUnit}
                          </td>
                          <td className="py-2 px-3 text-right">
                            <button
                              onClick={() => onInspectProvenance(obs)}
                              className="px-2 py-0.5 text-[11px] text-cyan-400 hover:text-cyan-300 bg-cyan-950/40 rounded transition-colors"
                            >
                              Lineage
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="border border-slate-800/80 rounded-lg p-6 text-center text-xs text-slate-400 space-y-1">
                  <div>No data ingested yet for this territory in current test fixtures.</div>
                  <div className="text-[11px] text-slate-500">
                    Use the Ingestion Pipeline to upload or trigger real observations.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeGeoView === 'biophysical' && (
        <div className="space-y-4">
          <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-5 space-y-2">
            <h2 className="text-sm font-semibold text-white">
              Transboundary Ecological & Hydrological Basins
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed max-w-4xl">
              Natural environmental systems do not respect political administrative borders. IKOSA models
              watersheds, river basins, marine upwelling zones, and terrestrial biomes as first-class geographic
              entities with multi-country jurisdiction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ECOLOGICAL_BASINS.map((basin) => (
              <div
                key={basin.id}
                className="border border-slate-800 bg-slate-900/40 rounded-lg p-5 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-semibold text-cyan-400">{basin.type}</span>
                    <span className="font-mono text-[11px]">{basin.areaKm2}</span>
                  </div>

                  <h3 className="text-sm font-semibold text-slate-100">{basin.name}</h3>

                  <p className="text-xs text-slate-400 leading-relaxed">{basin.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 text-xs space-y-2">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <span className="text-slate-500 font-medium">Riparian States:</span>
                    <span className="font-mono text-slate-300">
                      {basin.countries.join(' · ')}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-[11px] text-slate-400 capitalize">
                    <span className="text-slate-500">Pillars:</span>
                    {basin.pillars.join(' · ')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
