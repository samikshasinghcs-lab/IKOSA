/**
 * IKOSA — Global Data Source Registry (Segment 01)
 * Configurable source registry supporting international organizations, scientific institutions,
 * and national statistical bureaus across all continents without country-specific bias.
 */

import React, { useState } from 'react';
import { DataSource, IkosaPillar, SourceCategory, IntegrationStatus } from '../types/intelligence';
import { Search, Plus, Filter, ExternalLink, Globe, CheckCircle2, Clock, AlertTriangle, ShieldCheck } from 'lucide-react';

interface SourceRegistryViewProps {
  sources: DataSource[];
  onAddNewSource: () => void;
  onTestConnection: (sourceId: string) => void;
  onSelectSource: (source: DataSource) => void;
}

export const SourceRegistryView: React.FC<SourceRegistryViewProps> = ({
  sources,
  onAddNewSource,
  onTestConnection,
  onSelectSource
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPillar, setSelectedPillar] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedSourceDetail, setSelectedSourceDetail] = useState<DataSource | null>(null);

  const filteredSources = sources.filter((src) => {
    const matchesSearch =
      src.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      src.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      src.acronym.toLowerCase().includes(searchTerm.toLowerCase()) ||
      src.geographicCoverage.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPillar =
      selectedPillar === 'all' || src.supportedPillars.includes(selectedPillar as IkosaPillar);

    const matchesCategory = selectedCategory === 'all' || src.category === selectedCategory;

    const matchesStatus = selectedStatus === 'all' || src.integrationStatus === selectedStatus;

    return matchesSearch && matchesPillar && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Global Data Source Registry
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Registered and configurable international, scientific, and sovereign national data providers.
          </p>
        </div>

        <button
          onClick={onAddNewSource}
          className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Source</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-lg p-4 space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by organization name, acronym, or geographic coverage..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-md pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Filter className="w-3.5 h-3.5" />
            <span>Filters:</span>
          </div>

          <select
            value={selectedPillar}
            onChange={(e) => setSelectedPillar(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 rounded px-2.5 py-1.5 focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All Pillars</option>
            <option value="water">Water</option>
            <option value="food">Food</option>
            <option value="energy">Energy</option>
            <option value="health">Health</option>
            <option value="climate">Climate</option>
            <option value="habitat">Habitat</option>
            <option value="circular">Circular</option>
            <option value="employment">Employment</option>
            <option value="education">Education</option>
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 rounded px-2.5 py-1.5 focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All Source Categories</option>
            <option value="international_organization">International Organization (UN, WHO, FAO)</option>
            <option value="scientific_institution">Scientific Institution (NASA, GBIF, IEA)</option>
            <option value="national_statistical_office">National Statistical Office (StatCan, Destatis, IBGE, Stats SA)</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 rounded px-2.5 py-1.5 focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All Statuses</option>
            <option value="connected_test">Connected (Verified Test Integration)</option>
            <option value="configured">Configured (Scheduled)</option>
            <option value="staged">Staged</option>
            <option value="disconnected">Disconnected</option>
          </select>

          {(searchTerm || selectedPillar !== 'all' || selectedCategory !== 'all' || selectedStatus !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedPillar('all');
                setSelectedCategory('all');
                setSelectedStatus('all');
              }}
              className="text-cyan-400 hover:text-cyan-300 underline font-medium ml-auto"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Sources Grid / Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredSources.map((src) => {
          return (
            <div
              key={src.id}
              className="border border-slate-800 bg-slate-900/40 hover:bg-slate-900/70 rounded-lg p-5 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Clean unboxed metadata line (Zero-Pill discipline) */}
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-cyan-400">{src.acronym}</span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize">{src.category.replace(/_/g, ' ')}</span>
                    <span aria-hidden="true">·</span>
                    <span>Tier {src.reliabilityGrade} Reliability</span>
                  </div>

                  <span
                    className={`font-mono text-[11px] ${
                      src.integrationStatus === 'connected_test'
                        ? 'text-emerald-400'
                        : src.integrationStatus === 'configured'
                        ? 'text-cyan-400'
                        : 'text-amber-400'
                    }`}
                  >
                    {src.integrationStatus === 'connected_test'
                      ? 'Connected Test'
                      : src.integrationStatus === 'configured'
                      ? 'Configured'
                      : 'Staged'}
                  </span>
                </div>

                {/* Source Name & Organization */}
                <div>
                  <h3 className="text-base font-semibold text-slate-100">{src.name}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{src.organization}</p>
                </div>

                {/* Geographic & Temporal Coverage */}
                <div className="text-xs text-slate-300 space-y-1">
                  <div className="flex items-start gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="text-slate-300">{src.geographicCoverage.description}</span>
                  </div>
                </div>

                {/* Supported Pillars (Clean inline text) */}
                <div className="text-xs text-slate-400">
                  <span className="text-slate-500 font-medium">Pillars: </span>
                  {src.supportedPillars.map((p, i) => (
                    <span key={p} className="capitalize">
                      {p}
                      {i < src.supportedPillars.length - 1 ? ' · ' : ''}
                    </span>
                  ))}
                </div>

                {/* Endpoint & Data Format specs */}
                <div className="bg-slate-950/70 rounded p-2.5 text-[11px] font-mono text-slate-400 space-y-1">
                  <div className="truncate">
                    <span className="text-slate-500">Endpoint:</span> {src.endpoint}
                  </div>
                  <div className="flex items-center gap-3">
                    <span>
                      <span className="text-slate-500">Format:</span> {src.dataFormat}
                    </span>
                    <span>
                      <span className="text-slate-500">Auth:</span> {src.authType}
                    </span>
                    <span>
                      <span className="text-slate-500">Cadence:</span> {src.updateFrequency}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-500 text-[11px]">
                  Last synced: {src.lastSuccessfulRetrieval ? new Date(src.lastSuccessfulRetrieval).toLocaleDateString() : 'Pending sync'}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onTestConnection(src.id)}
                    className="px-2.5 py-1 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded transition-colors"
                  >
                    Test Ping
                  </button>
                  <button
                    onClick={() => setSelectedSourceDetail(src)}
                    className="px-2.5 py-1 text-cyan-400 hover:text-cyan-300 bg-cyan-950/40 hover:bg-cyan-900/40 rounded transition-colors font-medium"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredSources.length === 0 && (
        <div className="border border-slate-800 rounded-lg p-12 text-center text-slate-400 text-sm">
          No sources match the selected filters.
        </div>
      )}

      {/* Source Detail Drawer/Modal */}
      {selectedSourceDetail && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs text-cyan-400 font-semibold tracking-wider uppercase">
                  {selectedSourceDetail.acronym} · {selectedSourceDetail.category.replace(/_/g, ' ')}
                </div>
                <h2 className="text-lg font-bold text-white mt-1">{selectedSourceDetail.name}</h2>
                <div className="text-xs text-slate-400">{selectedSourceDetail.organization}</div>
              </div>
              <button
                onClick={() => setSelectedSourceDetail(null)}
                className="text-slate-400 hover:text-slate-200 text-lg font-mono p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="space-y-1">
                <div className="font-semibold text-slate-200">Geographic Coverage & Resolution</div>
                <div className="text-slate-400">{selectedSourceDetail.geographicCoverage.description}</div>
                <div className="font-mono text-[11px] text-slate-500">
                  Resolution: {selectedSourceDetail.geographicResolution}
                </div>
              </div>

              <div className="space-y-1">
                <div className="font-semibold text-slate-200">License & Attribution Requirements</div>
                <div className="text-slate-300 font-mono text-[11px]">License: {selectedSourceDetail.license}</div>
                <div className="text-slate-400 italic">"Attribution: {selectedSourceDetail.attribution}"</div>
              </div>

              <div className="space-y-1">
                <div className="font-semibold text-slate-200">Technical Specifications</div>
                <div className="bg-slate-950 p-3 rounded font-mono text-[11px] space-y-1 text-slate-400">
                  <div>Endpoint: {selectedSourceDetail.endpoint}</div>
                  <div>Format: {selectedSourceDetail.dataFormat}</div>
                  <div>Auth: {selectedSourceDetail.authType}</div>
                  <div>Temporal Resolution: {selectedSourceDetail.temporalResolution}</div>
                  <div>Reliability Grade: Tier {selectedSourceDetail.reliabilityGrade}</div>
                </div>
              </div>

              {selectedSourceDetail.notes && (
                <div className="space-y-1">
                  <div className="font-semibold text-slate-200">Scientific Notes</div>
                  <div className="text-slate-400 leading-relaxed">{selectedSourceDetail.notes}</div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end gap-3 text-xs">
              <button
                onClick={() => setSelectedSourceDetail(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onTestConnection(selectedSourceDetail.id);
                  setSelectedSourceDetail(null);
                }}
                className="px-4 py-2 bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-semibold rounded-lg transition-colors"
              >
                Run Test Connection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
