/**
 * IKOSA — Dataset Catalogue View (Segment 01)
 * High-density dataset explorer with dual original vs SI standardised representations,
 * non-political geographic scope, and deep provenance inspection.
 */

import React, { useState } from 'react';
import { Dataset, IkosaPillar, StandardisedObservation } from '../types/intelligence';
import { Search, Filter, ShieldCheck, ArrowUpRight, Database, Globe, Calendar, Hash } from 'lucide-react';

interface DatasetCatalogueViewProps {
  datasets: Dataset[];
  selectedDataset: Dataset | null;
  onSelectDataset: (dataset: Dataset | null) => void;
  onInspectProvenance: (obs: StandardisedObservation) => void;
}

export const DatasetCatalogueView: React.FC<DatasetCatalogueViewProps> = ({
  datasets,
  selectedDataset,
  onSelectDataset,
  onInspectProvenance
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [pillarFilter, setPillarFilter] = useState<string>('all');

  const filteredDatasets = datasets.filter((ds) => {
    const matchesSearch =
      ds.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ds.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ds.primaryMetric.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ds.geographicScope.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPillar = pillarFilter === 'all' || ds.pillar === pillarFilter;

    return matchesSearch && matchesPillar;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Global Dataset Catalogue
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Standardised multi-pillar datasets adhering to SI units, verifiable metadata, and open licenses.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-lg p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search datasets by title, metric, description, or geographic scope..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-md pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={pillarFilter}
            onChange={(e) => setPillarFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 rounded px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All 9 Pillars</option>
            <option value="water">Water Intelligence</option>
            <option value="food">Food Intelligence</option>
            <option value="energy">Energy Intelligence</option>
            <option value="health">Health Intelligence</option>
            <option value="climate">Climate Intelligence</option>
            <option value="habitat">Habitat Intelligence</option>
            <option value="circular">Circular Intelligence</option>
            <option value="employment">Employment Intelligence</option>
            <option value="education">Education Intelligence</option>
          </select>
        </div>
      </div>

      {/* Grid of Datasets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDatasets.map((ds) => {
          const isSelected = selectedDataset?.id === ds.id;

          return (
            <div
              key={ds.id}
              onClick={() => onSelectDataset(ds)}
              className={`border rounded-lg p-5 cursor-pointer transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-cyan-500 bg-slate-900/90 shadow-md shadow-cyan-950/30'
                  : 'border-slate-800 bg-slate-900/40 hover:bg-slate-900/70'
              }`}
            >
              <div className="space-y-3">
                {/* Clean unboxed metadata line */}
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5 capitalize text-cyan-400 font-semibold">
                    <span>{ds.pillar} Intelligence</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">{ds.version}</span>
                </div>

                <h3 className="text-base font-semibold text-slate-100 leading-snug">{ds.title}</h3>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {ds.description}
                </p>

                <div className="bg-slate-950/70 rounded p-2.5 space-y-1 font-mono text-[11px] text-slate-400">
                  <div className="truncate">
                    <span className="text-slate-500">Metric:</span> {ds.primaryMetric}
                  </div>
                  <div>
                    <span className="text-slate-500">Standard SI Unit:</span>{' '}
                    <span className="text-cyan-300 font-semibold">{ds.siUnit}</span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 space-y-1">
                  <div className="flex items-center gap-1.5 truncate">
                    <Globe className="w-3 h-3 text-slate-500 shrink-0" />
                    <span className="truncate">{ds.geographicScope}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-slate-500 shrink-0" />
                    <span>Coverage: {ds.temporalCoverage}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-mono text-[11px]">
                  {ds.validationRate}% Validated
                </span>
                <span className="text-cyan-400 font-medium inline-flex items-center gap-1">
                  <span>Inspect Dataset</span>
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dataset Drawer / Inspector (when a dataset is selected) */}
      {selectedDataset && (
        <div className="border border-slate-800 bg-slate-900/90 rounded-xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                <span>{selectedDataset.pillar} Intelligence</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-400 font-mono">{selectedDataset.version}</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-400">{selectedDataset.validationRate}% Validated</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white mt-1">
                {selectedDataset.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-4xl">
                {selectedDataset.description}
              </p>
            </div>

            <button
              onClick={() => onSelectDataset(null)}
              className="text-xs text-slate-400 hover:text-slate-200 border border-slate-700 rounded-md px-3 py-1.5 self-start"
            >
              Close Drawer
            </button>
          </div>

          {/* Dataset Specifications Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
            <div className="bg-slate-950 p-3 rounded border border-slate-800/80">
              <span className="text-slate-500 block">Primary Metric</span>
              <span className="text-slate-200 font-semibold">{selectedDataset.primaryMetric}</span>
            </div>
            <div className="bg-slate-950 p-3 rounded border border-slate-800/80">
              <span className="text-slate-500 block">Standardised SI Unit</span>
              <span className="text-cyan-300 font-bold">{selectedDataset.siUnit}</span>
            </div>
            <div className="bg-slate-950 p-3 rounded border border-slate-800/80">
              <span className="text-slate-500 block">Observations Recorded</span>
              <span className="text-slate-200 tabular-nums">{selectedDataset.totalObservations}</span>
            </div>
            <div className="bg-slate-950 p-3 rounded border border-slate-800/80">
              <span className="text-slate-500 block">Attribution & License</span>
              <span className="text-slate-300 truncate block">{selectedDataset.license}</span>
            </div>
          </div>

          {/* Dual Value Table (Original Source Value vs Standardised SI Value) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Observation Stream & Dual Representation
                </h3>
                <p className="text-xs text-slate-400">
                  Preserves original source measurements alongside mathematically verified SI conversions.
                </p>
              </div>
              <span className="text-[11px] text-slate-500 font-mono">
                Zero Overwriting · 100% Traceable
              </span>
            </div>

            <div className="border border-slate-800 rounded-lg overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 font-medium">
                  <tr>
                    <th className="py-2.5 px-3">Timestamp (UTC)</th>
                    <th className="py-2.5 px-3">Geographic Entity & Basin</th>
                    <th className="py-2.5 px-3">Dimension</th>
                    <th className="py-2.5 px-3 text-right">Original Value</th>
                    <th className="py-2.5 px-3 text-right text-cyan-400">Standardised SI</th>
                    <th className="py-2.5 px-3">Classification</th>
                    <th className="py-2.5 px-3 text-right">Provenance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {selectedDataset.sampleObservations.map((obs) => (
                    <tr key={obs.id} className="hover:bg-slate-800/40">
                      <td className="py-2.5 px-3 text-slate-400 whitespace-nowrap">
                        {new Date(obs.timestamp).toISOString().replace('T', ' ').slice(0, 19)}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span className="text-slate-200 font-sans font-medium">
                          {obs.geographicHierarchy.countryName || obs.geographicHierarchy.countryCode}
                        </span>
                        {obs.geographicHierarchy.adminLevel1Value && (
                          <span className="text-slate-400 font-sans text-[11px]">
                            {' '}· {obs.geographicHierarchy.adminLevel1Value}
                          </span>
                        )}
                        {obs.geographicHierarchy.ecologicalName && (
                          <div className="text-[10px] text-slate-500 font-sans truncate max-w-[200px]">
                            {obs.geographicHierarchy.ecologicalName}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-slate-300 font-sans">{obs.dimension}</td>
                      <td className="py-2.5 px-3 text-right text-slate-400 whitespace-nowrap">
                        {typeof obs.originalValue === 'number'
                          ? obs.originalValue.toLocaleString()
                          : obs.originalValue}{' '}
                        <span className="text-slate-500">{obs.originalUnit}</span>
                      </td>
                      <td className="py-2.5 px-3 text-right text-cyan-300 font-semibold whitespace-nowrap">
                        {obs.standardisedValue.toLocaleString()}{' '}
                        <span className="text-cyan-400">{obs.standardisedUnit}</span>
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span className="text-[11px] font-sans capitalize text-slate-300">
                          {obs.classification.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <button
                          onClick={() => onInspectProvenance(obs)}
                          className="px-2.5 py-1 text-[11px] text-cyan-400 hover:text-cyan-300 bg-cyan-950/40 hover:bg-cyan-900/40 rounded transition-colors inline-flex items-center gap-1 font-sans font-medium"
                        >
                          <Hash className="w-3 h-3" />
                          <span>Trace Hash</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
