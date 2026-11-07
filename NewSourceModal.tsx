/**
 * IKOSA — Register New Global Source Modal (Segment 01)
 * Allows administrators and researchers to configure and register new global,
 * regional, or national data providers with full schema and licensing metadata.
 */

import React, { useState } from 'react';
import { DataSource, IkosaPillar, SourceCategory, ReliabilityGrade } from '../types/intelligence';
import { Plus, X } from 'lucide-react';

interface NewSourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveSource: (source: DataSource) => void;
}

export const NewSourceModal: React.FC<NewSourceModalProps> = ({
  isOpen,
  onClose,
  onSaveSource
}) => {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [acronym, setAcronym] = useState('');
  const [category, setCategory] = useState<SourceCategory>('international_organization');
  const [geoDescription, setGeoDescription] = useState('Global Coverage (Multi-Region)');
  const [isoCountries, setIsoCountries] = useState('GLB');
  const [supportedPillars, setSupportedPillars] = useState<IkosaPillar[]>(['water']);
  const [endpoint, setEndpoint] = useState('https://');
  const [authType, setAuthType] = useState<any>('none');
  const [dataFormat, setDataFormat] = useState<any>('JSON');
  const [updateFrequency, setUpdateFrequency] = useState<any>('monthly');
  const [license, setLicense] = useState('Creative Commons Attribution (CC-BY 4.0)');
  const [attribution, setAttribution] = useState('');
  const [reliabilityGrade, setReliabilityGrade] = useState<ReliabilityGrade>('A');

  if (!isOpen) return null;

  const handleTogglePillar = (p: IkosaPillar) => {
    if (supportedPillars.includes(p)) {
      if (supportedPillars.length > 1) {
        setSupportedPillars(supportedPillars.filter((item) => item !== p));
      }
    } else {
      setSupportedPillars([...supportedPillars, p]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !organization || !acronym) {
      alert('Please fill out all required fields.');
      return;
    }

    const newSource: DataSource = {
      id: `src_custom_${Date.now()}`,
      name,
      organization,
      acronym,
      category,
      geographicCoverage: {
        description: geoDescription,
        scopeType: isoCountries.includes('GLB') ? 'global' : 'country',
        isoCountries: isoCountries.split(',').map((c) => c.trim().toUpperCase())
      },
      supportedPillars,
      crossCuttingDimensions: ['ecosystem_health', 'community_wellbeing'],
      endpoint,
      authType,
      dataFormat,
      updateFrequency,
      license,
      attribution: attribution || `${organization} (${acronym})`,
      geographicResolution: 'Sovereign Administrative / Regional Grid',
      temporalResolution: 'Periodic Series',
      lastSuccessfulRetrieval: null,
      reliabilityGrade,
      integrationStatus: 'configured',
      validationStatus: 'pending',
      errorHistoryCount: 0,
      activeDatasetCount: 1,
      notes: 'Dynamically registered source through IKOSA Segment 01 registry console.'
    };

    onSaveSource(newSource);
    onClose();
  };

  const PILLARS_LIST: IkosaPillar[] = [
    'water',
    'food',
    'energy',
    'health',
    'climate',
    'habitat',
    'circular',
    'employment',
    'education'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 space-y-6 shadow-2xl">
        <div className="flex items-start justify-between pb-3 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white">Register New Global Data Source</h2>
            <p className="text-xs text-slate-400">
              Add a new international body, scientific institution, or national statistical office.
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-slate-300 font-medium block mb-1">Source / Registry Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Earth Institute / Columbia Hydrology"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Governing Organization *</label>
              <input
                type="text"
                required
                placeholder="e.g. Columbia University"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-slate-300 font-medium block mb-1">Acronym *</label>
              <input
                type="text"
                required
                placeholder="e.g. EIC"
                value={acronym}
                onChange={(e) => setAcronym(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Source Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as SourceCategory)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="international_organization">International Organization</option>
                <option value="scientific_institution">Scientific Institution</option>
                <option value="national_statistical_office">National Statistical Office</option>
                <option value="environmental_authority">Environmental Authority</option>
                <option value="health_ministry">Health Ministry</option>
                <option value="research_university">Research University</option>
                <option value="accredited_sensor_network">Accredited Sensor Network</option>
                <option value="authorized_citizen_science">Authorized Citizen Science</option>
              </select>
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Reliability Grade</label>
              <select
                value={reliabilityGrade}
                onChange={(e) => setReliabilityGrade(e.target.value as ReliabilityGrade)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="A">Grade A (Tier-1 Intergov/National)</option>
                <option value="B">Grade B (Peer-Reviewed Scientific)</option>
                <option value="C">Grade C (Accredited Regulatory Body)</option>
                <option value="D">Grade D (Calibrated Sensor Grid)</option>
                <option value="E">Grade E (Audited Community Report)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-slate-300 font-medium block mb-1">Geographic Coverage Description</label>
              <input
                type="text"
                value={geoDescription}
                onChange={(e) => setGeoDescription(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">ISO 3166-1 Alpha-3 Codes (comma-separated)</label>
              <input
                type="text"
                placeholder="e.g. GLB or KEN, BRA, DEU"
                value={isoCountries}
                onChange={(e) => setIsoCountries(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Pillars Multi-Select */}
          <div>
            <label className="text-slate-300 font-medium block mb-1">Supported IKOSA Pillars</label>
            <div className="flex flex-wrap gap-2 pt-1">
              {PILLARS_LIST.map((p) => {
                const isSelected = supportedPillars.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handleTogglePillar(p)}
                    className={`px-2.5 py-1 text-xs rounded border capitalize transition-colors ${
                      isSelected
                        ? 'bg-cyan-950/60 border-cyan-500 text-cyan-300 font-semibold'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-slate-300 font-medium block mb-1">API Endpoint / Location</label>
              <input
                type="text"
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Data Format</label>
              <select
                value={dataFormat}
                onChange={(e) => setDataFormat(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="REST_API">REST API</option>
                <option value="JSON">JSON</option>
                <option value="CSV">CSV</option>
                <option value="GeoJSON">GeoJSON</option>
                <option value="NetCDF">NetCDF</option>
              </select>
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Authentication</label>
              <select
                value={authType}
                onChange={(e) => setAuthType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="none">None (Public Open Data)</option>
                <option value="api_key">API Key</option>
                <option value="bearer_token">Bearer Token</option>
                <option value="oauth2">OAuth 2.0</option>
                <option value="institutional_m2m">Institutional M2M</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-slate-300 font-medium block mb-1">License</label>
              <input
                type="text"
                value={license}
                onChange={(e) => setLicense(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Attribution Statement</label>
              <input
                type="text"
                placeholder="e.g. Data provided by Earth Institute under Open License"
                value={attribution}
                onChange={(e) => setAttribution(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-semibold rounded-lg transition-colors"
            >
              Save Source to Registry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
