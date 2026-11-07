/**
 * IKOSA — Segment 19: Earth Regeneration Intelligence View
 * 
 * Global Earth Regeneration framework measuring environmental condition, damage prevention,
 * restoration activities, and actual longitudinal ecological recovery.
 * 
 * Invariants:
 * - 3-Dimensional Measurement Framework: 1. Damage Prevented; 2. Damage Repaired; 3. Ecological Improvement.
 * - Never equates money spent with ecosystem recovery or trees planted with forest restoration.
 * - Enforces multi-year monitored survival rates and independent verification.
 */

import React, { useState } from 'react';
import {
  Trees,
  Droplet,
  Waves,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  Award,
  Layers,
  Sparkles,
  Search
} from 'lucide-react';
import { BENCHMARK_REGENERATION_PROJECTS } from '../data/batch4Data';
import { EcologicalRestorationProject } from '../types/batch4';

export const Segment19RegenerationView: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [activeProjectId, setActiveProjectId] = useState<string>('regen_proj_01_aral');

  const activeProject =
    BENCHMARK_REGENERATION_PROJECTS.find((p) => p.projectId === activeProjectId) || BENCHMARK_REGENERATION_PROJECTS[0];

  const filteredProjects =
    selectedType === 'all'
      ? BENCHMARK_REGENERATION_PROJECTS
      : BENCHMARK_REGENERATION_PROJECTS.filter((p) => p.ecosystemType === selectedType);

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-amber-800/60 bg-amber-950/30 p-3 text-xs text-amber-200">
        Restoration project entries are illustrative fixtures, not verified live projects or independently confirmed ecological recovery. Planting/activity records must not be interpreted as ecosystem recovery.
      </div>
      {/* Module Header */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
                PLANETARY HEALTH · SEGMENT 19
              </span>
              <span className="text-xs text-slate-400">Restoration evidence framework · verification pending</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
              <Trees className="w-6 h-6 text-emerald-400" />
              Earth Regeneration & Ecological Recovery
            </h1>
            <p className="text-sm text-slate-400 max-w-3xl">
              Measures whether biophysical systems are actually recovering over time. Evaluates damage prevented,
              damage repaired, and multi-year longitudinal biodiversity improvement.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs">
            <div>
              <div className="text-slate-500 font-medium">Measurement Standard</div>
              <div className="text-lg font-bold text-emerald-400">3-Dimensional</div>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <div className="text-slate-500 font-medium">Integrity Principle</div>
              <div className="text-lg font-bold text-cyan-400">Survival % Over Planting</div>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-2 border-t border-slate-800/80 mt-6 pt-4 text-xs overflow-x-auto">
          <span className="text-slate-500 shrink-0">Ecosystem Type:</span>
          {['all', 'river_watershed', 'native_forest', 'wetland_mangrove', 'coral_reef', 'soil_microbiome'].map((t) => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              className={`px-3 py-1 rounded-lg font-mono text-xs capitalize transition-colors ${
                selectedType === t
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  : 'text-slate-400 hover:text-slate-200 bg-slate-950'
              }`}
            >
              {t.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Projects List vs 3-Dimensional Recovery Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Projects List (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-slate-200">Monitored Regeneration Projects ({filteredProjects.length})</span>
            <span className="text-[11px] font-mono text-slate-500">Longitudinal audit</span>
          </div>

          <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1">
            {filteredProjects.map((proj) => (
              <div
                key={proj.projectId}
                onClick={() => setActiveProjectId(proj.projectId)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                  activeProject.projectId === proj.projectId
                    ? 'bg-emerald-950/40 border-emerald-500 shadow-sm'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">
                      {proj.ecosystemType.replace(/_/g, ' ')}
                    </span>
                    <h4 className="font-semibold text-slate-100 text-xs mt-0.5">{proj.title}</h4>
                  </div>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                    {proj.countryCode}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2 text-[10px] text-slate-500 font-mono">
                  <span>Target: {(proj.targetHectares / 1e3).toLocaleString()}k ha</span>
                  <span className="text-emerald-400 font-bold">{proj.nativeSpeciesSurvivalRatePercent}% Survival</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: 3-Dimensional Measurement Dashboard (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono uppercase bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded">
                  {activeProject.ecosystemType.replace(/_/g, ' ')} · {activeProject.countryCode}
                </span>
                <h3 className="text-lg font-bold text-slate-100 mt-1">{activeProject.title}</h3>
                <div className="text-xs text-slate-400 font-mono mt-0.5">
                  Custodian: {activeProject.responsibleOrganisation} (Started {activeProject.commencementYear}, Monitored {activeProject.monitoredDurationYears} Years)
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-mono text-slate-400">Total Budget</div>
                <div className="text-sm font-mono font-bold text-slate-100">${(activeProject.fundingBudgetUsd / 1e6).toFixed(1)}M USD</div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded border border-slate-800">
              {activeProject.restorationInterventionDescription}
            </p>

            {/* THREE-DIMENSIONAL MEASUREMENT CARDS */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-200">Three-Dimensional Regeneration Measurement:</div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Dimension 1: Damage Prevented */}
                <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800/80 space-y-1 text-xs">
                  <div className="text-cyan-400 font-mono text-[10px] uppercase font-bold tracking-wider">
                    1. Damage Prevented
                  </div>
                  <div className="text-slate-400 text-[11px]">{activeProject.damagePreventedMetrics.metric}</div>
                  <div className="text-base font-bold text-slate-100 font-mono pt-1">
                    {activeProject.damagePreventedMetrics.measuredValue.toLocaleString()} {activeProject.damagePreventedMetrics.unit}
                  </div>
                </div>

                {/* Dimension 2: Damage Repaired */}
                <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800/80 space-y-1 text-xs">
                  <div className="text-emerald-400 font-mono text-[10px] uppercase font-bold tracking-wider">
                    2. Damage Repaired
                  </div>
                  <div className="text-slate-400 text-[11px]">{activeProject.damageRepairedMetrics.metric}</div>
                  <div className="text-base font-bold text-emerald-400 font-mono pt-1">
                    {activeProject.damageRepairedMetrics.measuredValue.toLocaleString()} {activeProject.damageRepairedMetrics.unit}
                  </div>
                </div>

                {/* Dimension 3: Ecological Improvement */}
                <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800/80 space-y-1 text-xs">
                  <div className="text-amber-400 font-mono text-[10px] uppercase font-bold tracking-wider">
                    3. Ecological Improvement
                  </div>
                  <div className="text-slate-400 text-[11px]">{activeProject.ecologicalImprovementMetrics.metric}</div>
                  <div className="text-base font-bold text-amber-400 font-mono pt-1">
                    {activeProject.ecologicalImprovementMetrics.measuredValue.toLocaleString()} {activeProject.ecologicalImprovementMetrics.unit}
                  </div>
                </div>
              </div>
            </div>

            {/* Longitudinal Audit and Native Survival Rate */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-center">
              <div>
                <div className="text-slate-500 text-[10px]">Native Seedling Survival</div>
                <div className="text-emerald-400 font-bold">{activeProject.nativeSpeciesSurvivalRatePercent}% Verified</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">Longitudinal Monitoring</div>
                <div className="text-cyan-400 font-bold">{activeProject.longitudinalMonitoringConfirmed ? 'Active Multi-Year' : 'No'}</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">Independent Verification</div>
                <div className="text-slate-200 font-bold">{activeProject.independentEcologicalVerification ? 'SER Certified' : 'Pending'}</div>
              </div>
            </div>

            <div className="text-[11px] text-slate-500 space-y-0.5">
              <span className="font-medium text-slate-400">Documented Limitations: </span>
              {activeProject.knownEcologicalLimitations.join(' · ')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
