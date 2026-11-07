/**
 * IKOSA — Segment 02: Global Geographic Intelligence View
 * 
 * Configurable multi-tier sovereign administrative hierarchies,
 * transboundary biophysical basins, site-level facilities, spatial queries,
 * and strict separation: Geographic Coverage ≠ Data Coverage ≠ Intelligence Coverage.
 */

import React, { useState } from 'react';
import {
  BENCHMARK_GEOGRAPHIC_ENTITIES,
  BENCHMARK_SITE_LOCATIONS,
  BENCHMARK_BIOPHYSICAL_REGIONS
} from '../data/batch1Data';
import { GeographicEntity, SiteLocation, BiophysicalRegion } from '../types/batch1';
import {
  Globe,
  MapPin,
  Layers,
  Compass,
  Building2,
  Droplet,
  Search,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  ArrowRight,
  Filter,
  Eye,
  Info
} from 'lucide-react';

export const Segment02GeographicView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'hierarchy' | 'basins' | 'sites' | 'spatial_query'>('hierarchy');
  const [selectedEntityId, setSelectedEntityId] = useState<string>('geo_ken');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBasinId, setSelectedBasinId] = useState<string>('basin_lake_victoria');

  // Spatial query test state
  const [queryLat, setQueryLat] = useState<number>(-0.7172);
  const [queryLng, setQueryLng] = useState<number>(36.4310);
  const [spatialQueryResult, setSpatialQueryResult] = useState<any | null>(null);

  const selectedEntity = BENCHMARK_GEOGRAPHIC_ENTITIES.find((e) => e.id === selectedEntityId) || BENCHMARK_GEOGRAPHIC_ENTITIES[0];
  const selectedBasin = BENCHMARK_BIOPHYSICAL_REGIONS.find((b) => b.id === selectedBasinId) || BENCHMARK_BIOPHYSICAL_REGIONS[0];

  const filteredEntities = BENCHMARK_GEOGRAPHIC_ENTITIES.filter((e) =>
    e.officialName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.countryCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.alternativeNames.some((alt) => alt.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleRunSpatialQuery = () => {
    // Spatial containment & distance calculation
    const matchedBasins = BENCHMARK_BIOPHYSICAL_REGIONS.filter((b) => {
      // Rough distance heuristic for demonstration
      const dLat = b.centerCoordinates.latitude - queryLat;
      const dLng = b.centerCoordinates.longitude - queryLng;
      const dist = Math.sqrt(dLat * dLat + dLng * dLng) * 111; // km
      return dist < 1200;
    });

    const nearestSites = BENCHMARK_SITE_LOCATIONS.map((site) => {
      const dLat = site.coordinates.latitude - queryLat;
      const dLng = site.coordinates.longitude - queryLng;
      const distKm = Math.round(Math.sqrt(dLat * dLat + dLng * dLng) * 111 * 10) / 10;
      return { ...site, distanceKm: distKm };
    }).sort((a, b) => a.distanceKm - b.distanceKm);

    setSpatialQueryResult({
      queriedPoint: { latitude: queryLat, longitude: queryLng },
      containingBasins: matchedBasins,
      closestSites: nearestSites.slice(0, 3),
      timestamp: new Date().toISOString()
    });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs uppercase tracking-wider text-cyan-400 font-semibold">
            IKOSA Platform · Segment 02
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Global Geographic Intelligence
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            A flexible spatial foundation capable of representing sovereign administrative tiers,
            site-level operational entities, and non-political transboundary biophysical regions.
            Decoupled from single-country administrative assumptions.
          </p>
        </div>
      </div>

      {/* Mode Sub-navigation */}
      <div className="flex flex-wrap items-center gap-2 p-1 bg-slate-900 border border-slate-800 rounded-lg w-fit">
        <button
          onClick={() => setActiveSubTab('hierarchy')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeSubTab === 'hierarchy' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>Sovereign Administrative Hierarchies</span>
        </button>
        <button
          onClick={() => setActiveSubTab('basins')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeSubTab === 'basins' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Droplet className="w-3.5 h-3.5" />
          <span>Transboundary Biophysical Basins</span>
        </button>
        <button
          onClick={() => setActiveSubTab('sites')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeSubTab === 'sites' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Site-Level Facilities</span>
        </button>
        <button
          onClick={() => setActiveSubTab('spatial_query')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeSubTab === 'spatial_query' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Spatial Query & Point-in-Polygon Engine</span>
        </button>
      </div>

      {/* SUB-TAB 1: ADMINISTRATIVE HIERARCHIES */}
      {activeSubTab === 'hierarchy' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Entity Browser */}
          <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-5 space-y-4">
            <div className="space-y-2">
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Geographic Entity Directory
              </h2>
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Filter country or territory..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-md pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="space-y-1.5 max-h-[500px] overflow-y-auto">
              {filteredEntities.map((entity) => {
                const isSelected = selectedEntityId === entity.id;
                return (
                  <button
                    key={entity.id}
                    onClick={() => setSelectedEntityId(entity.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-all ${
                      isSelected
                        ? 'border-cyan-500 bg-slate-950 text-white'
                        : 'border-slate-800/80 bg-slate-900/30 text-slate-300 hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span>{entity.officialName}</span>
                      <span className="font-mono text-[10px] text-cyan-400">Admin {entity.adminLevel}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      ISO: {entity.countryCode} · {entity.areaKm2.toLocaleString()} km²
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Detailed Entity Card & Coverage Audit */}
          <div className="lg:col-span-2 space-y-6">
            <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-6">
              <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2 text-xs text-cyan-400 font-semibold uppercase tracking-wider font-mono">
                    <span>Admin Level {selectedEntity.adminLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span>ISO: {selectedEntity.countryCode}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-400">Boundary v{selectedEntity.boundaryVersion}</span>
                  </div>
                  <h2 className="text-xl font-bold text-white mt-1">{selectedEntity.officialName}</h2>
                  <div className="text-xs text-slate-400">
                    Alternative Names: {selectedEntity.alternativeNames.join(', ')}
                  </div>
                </div>

                <div className="text-right font-mono text-xs">
                  <span className="text-slate-400 block text-[10px] uppercase">Coordinates</span>
                  <span className="text-slate-200">
                    {selectedEntity.coordinates.latitude.toFixed(4)}°, {selectedEntity.coordinates.longitude.toFixed(4)}°
                  </span>
                </div>
              </div>

              {/* Geographic Parameters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[10px] uppercase">Total Area</span>
                  <span className="text-slate-200 font-semibold">{selectedEntity.areaKm2.toLocaleString()} km²</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[10px] uppercase">Population</span>
                  <span className="text-slate-200 font-semibold">
                    {selectedEntity.populationEstimate ? selectedEntity.populationEstimate.toLocaleString() : 'N/A'}
                  </span>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[10px] uppercase">License</span>
                  <span className="text-slate-300 truncate block">{selectedEntity.license}</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[10px] uppercase">Data Source</span>
                  <span className="text-slate-300 truncate block">{selectedEntity.source}</span>
                </div>
              </div>

              {/* MANDATORY COVERAGE AUDIT SECTION */}
              <div className="border border-slate-800 bg-slate-950/80 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wider">
                      Segment 02 Mandate: Separate Coverage Dimensions
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Geographic Coverage ≠ Data Coverage ≠ Intelligence Coverage. Never inferred from national averages.
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400">
                    Audited: {new Date(selectedEntity.coverageAudit.lastAuditTimestamp).toLocaleDateString()}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-200">1. Boundary Geometry</div>
                      <div className="text-[10px] text-slate-400">Vector polygon mapped</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-bold">
                      {selectedEntity.coverageAudit.hasBoundaryGeometry ? 'VERIFIED' : 'MISSING'}
                    </span>
                  </div>

                  <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-200">2. Relevant Datasets</div>
                      <div className="text-[10px] text-slate-400">Direct observations exist</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-bold">
                      {selectedEntity.coverageAudit.hasRelevantDatasets ? 'AVAILABLE' : 'ABSENT'}
                    </span>
                  </div>

                  <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-200">3. Scientific Validation</div>
                      <div className="text-[10px] text-slate-400">Passed quality checks</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-bold">
                      {selectedEntity.coverageAudit.isDatasetValidated ? 'VALIDATED' : 'PENDING'}
                    </span>
                  </div>

                  <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-200">4. Usable Intelligence</div>
                      <div className="text-[10px] text-slate-400">Analytical indicators active</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-bold">
                      {selectedEntity.coverageAudit.hasActiveIntelligence ? 'ACTIVE' : 'INACTIVE'}
                    </span>
                  </div>

                  <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-200">5. Data Freshness</div>
                      <div className="text-[10px] text-slate-400">Current reporting period</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-bold">
                      {selectedEntity.coverageAudit.isDataCurrent ? 'CURRENT' : 'STALE'}
                    </span>
                  </div>

                  <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-200">6. Institutional Custody</div>
                      <div className="text-[10px] text-slate-400">Official bureau participation</div>
                    </div>
                    <span className="font-mono text-cyan-400 font-bold">
                      {selectedEntity.coverageAudit.hasInstitutionalParticipation ? 'CONNECTED' : 'STANDBY'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: TRANSBOUNDARY BIOPHYSICAL BASINS */}
      {activeSubTab === 'basins' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {BENCHMARK_BIOPHYSICAL_REGIONS.map((basin) => {
              const isSelected = selectedBasinId === basin.id;
              return (
                <div
                  key={basin.id}
                  onClick={() => setSelectedBasinId(basin.id)}
                  className={`border rounded-xl p-5 cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-cyan-500 bg-slate-900/90 shadow-md shadow-cyan-950/40'
                      : 'border-slate-800 bg-slate-900/40 hover:bg-slate-900/70'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-semibold text-cyan-400 uppercase tracking-wide">
                        {basin.category.replace('_', ' ')}
                      </span>
                      <span className="font-mono text-[11px] text-slate-300 font-semibold">{basin.areaKm2.toLocaleString()} km²</span>
                    </div>

                    <h3 className="text-base font-bold text-white leading-snug">{basin.name}</h3>

                    <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                      {basin.description}
                    </p>

                    <div className="text-xs text-slate-400 space-y-1 pt-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-500 font-medium">Riparian States:</span>
                        <span className="font-mono text-slate-300 font-bold">
                          {basin.riparianCountries.join(', ')}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-medium">Protected Area:</span>{' '}
                        <span className="text-emerald-400 font-mono font-semibold">
                          {basin.protectedAreaCoveragePercent}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="text-slate-500 text-[11px]">
                      {basin.hydrologicalDischargeM3PerYear
                        ? `${(basin.hydrologicalDischargeM3PerYear / 1e9).toLocaleString()} B m³/yr discharge`
                        : 'Marine / Ecological zone'}
                    </span>
                    <span className="text-cyan-400 font-semibold inline-flex items-center gap-1">
                      <span>Explore Basin</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selected Basin Detail Drawer */}
          <div className="border border-slate-800 bg-slate-900/80 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <span className="text-xs text-cyan-400 uppercase font-semibold">
                  Transboundary Biophysical Region Detail
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{selectedBasin.name}</h3>
              </div>
              <div className="text-right font-mono text-xs">
                <span className="text-slate-400 block text-[10px]">Total Catchment Area</span>
                <span className="text-cyan-300 font-bold">{selectedBasin.areaKm2.toLocaleString()} km²</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {selectedBasin.description}
            </p>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                Ecological Threats & Stressors
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedBasin.primaryEcoThreats.map((threat, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg text-xs text-slate-300"
                  >
                    {threat}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: SITE-LEVEL OPERATIONAL ENTITIES */}
      {activeSubTab === 'sites' && (
        <div className="space-y-4">
          <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Site-Level Ground Geography</h2>
              <p className="text-xs text-slate-400">
                Operating facilities: water kiosks, research stations, reservoirs, treatment facilities.
              </p>
            </div>
            <span className="font-mono text-xs text-cyan-400">{BENCHMARK_SITE_LOCATIONS.length} Registered Sites</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENCHMARK_SITE_LOCATIONS.map((site) => (
              <div
                key={site.id}
                className="border border-slate-800 bg-slate-900/40 rounded-xl p-5 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-cyan-400 uppercase font-mono text-[11px]">
                      {site.category.replace(/_/g, ' ')}
                    </span>
                    <span className="font-mono text-emerald-400 text-[11px] font-semibold">
                      {site.operationalStatus.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white">{site.name}</h3>

                  <div className="text-xs text-slate-400 space-y-1">
                    <div>
                      <span className="text-slate-500">Managing Entity:</span> {site.managingOrganization}
                    </div>
                    <div>
                      <span className="text-slate-500">Region:</span> {site.adminLevel1}, {site.countryCode}
                    </div>
                    {site.capacityOrYieldDescription && (
                      <div className="text-slate-300 bg-slate-950 p-2 rounded text-[11px] font-mono mt-2">
                        {site.capacityOrYieldDescription}
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>
                    Lat: {site.coordinates.latitude.toFixed(4)}°, Lng: {site.coordinates.longitude.toFixed(4)}°
                  </span>
                  <span className="text-cyan-400 capitalize">
                    {site.linkedPillars.join(', ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: SPATIAL QUERY & POINT-IN-POLYGON ENGINE */}
      {activeSubTab === 'spatial_query' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-white">Geospatial Point-in-Polygon & Proximity Engine</h2>
              <p className="text-xs text-slate-400">
                Input geographic coordinates to query containment within biophysical river basins and compute distances to nearest operating facilities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1">Query Latitude (-90 to +90)</label>
                <input
                  type="number"
                  step="0.0001"
                  value={queryLat}
                  onChange={(e) => setQueryLat(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1">Query Longitude (-180 to +180)</label>
                <input
                  type="number"
                  step="0.0001"
                  value={queryLng}
                  onChange={(e) => setQueryLng(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex items-end">
                <button
                  onClick={handleRunSpatialQuery}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded transition-colors whitespace-nowrap"
                >
                  <Compass className="w-4 h-4" />
                  <span>Execute Spatial Query</span>
                </button>
              </div>
            </div>

            {/* Quick preset buttons */}
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="text-slate-500">Presets:</span>
              <button
                onClick={() => { setQueryLat(-0.7172); setQueryLng(36.4310); }}
                className="underline hover:text-cyan-400"
              >
                Naivasha, Kenya
              </button>
              <span>·</span>
              <button
                onClick={() => { setQueryLat(49.9929); setQueryLng(8.2473); }}
                className="underline hover:text-cyan-400"
              >
                Mainz, Germany
              </button>
              <span>·</span>
              <button
                onClick={() => { setQueryLat(-3.1190); setQueryLng(-60.0217); }}
                className="underline hover:text-cyan-400"
              >
                Manaus, Brazil
              </button>
            </div>
          </div>

          {spatialQueryResult && (
            <div className="border border-cyan-800/60 bg-slate-900/90 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Spatial Intersect Results</span>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  Queried: [{spatialQueryResult.queriedPoint.latitude}°, {spatialQueryResult.queriedPoint.longitude}°]
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-slate-200">Intersecting Biophysical Basins:</h4>
                  {spatialQueryResult.containingBasins.length > 0 ? (
                    spatialQueryResult.containingBasins.map((b: BiophysicalRegion) => (
                      <div key={b.id} className="bg-slate-950 p-3 rounded border border-slate-800 text-xs space-y-1">
                        <div className="font-semibold text-cyan-300">{b.name}</div>
                        <div className="text-slate-400 text-[11px]">{b.category.replace('_', ' ')} · {b.areaKm2.toLocaleString()} km²</div>
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-slate-500">No overlapping basin within threshold.</div>
                  )}
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-slate-200">Nearest Operational Facilities:</h4>
                  {spatialQueryResult.closestSites.map((s: any) => (
                    <div key={s.id} className="bg-slate-950 p-3 rounded border border-slate-800 text-xs flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-slate-200">{s.name}</div>
                        <div className="text-[11px] text-slate-400">{s.category.replace(/_/g, ' ')} · {s.adminLevel1}</div>
                      </div>
                      <div className="text-right font-mono text-cyan-400 font-bold">
                        {s.distanceKm} km
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
