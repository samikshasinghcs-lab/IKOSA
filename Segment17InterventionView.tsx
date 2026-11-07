/**
 * IKOSA — Segment 17: Intervention & Optimisation Intelligence View
 * 
 * Compares multi-objective policy and engineering interventions across all 11 domains.
 * Exposes Pareto trade-offs across Human Wellbeing, Animal Wellbeing, and Planetary Health.
 * 
 * Invariants:
 * - Human decision-makers retain exclusive authority. Zero autonomous fund allocations.
 * - Non-negotiable rights (privacy, safety, indigenous land tenure) cannot be traded away.
 * - Preserves price-year and currency metadata without fabricated benefits.
 */

import React, { useState } from 'react';
import {
  Sliders,
  DollarSign,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Award,
  Users,
  Compass,
  FileCheck,
  Scale
} from 'lucide-react';
import {
  BENCHMARK_INTERVENTIONS,
  BENCHMARK_MULTI_OBJECTIVE_PARETO
} from '../data/batch4Data';
import { InterventionDefinition } from '../types/batch4';

export const Segment17InterventionView: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [activeInterventionId, setActiveInterventionId] = useState<string>('int_wat_sand_dams');
  const [interventionsList, setInterventionsList] = useState<InterventionDefinition[]>(BENCHMARK_INTERVENTIONS);

  const activeIntervention =
    interventionsList.find((i) => i.interventionId === activeInterventionId) || interventionsList[0];

  const filteredInterventions =
    selectedDomain === 'all'
      ? interventionsList
      : interventionsList.filter((i) => i.domain === selectedDomain);

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="rounded-lg border border-amber-800/60 bg-amber-950/30 p-3 text-xs text-amber-200">
        Intervention entries and optimisation values are illustrative benchmark fixtures, not verified live projects or computed recommendations. Rights safeguards require deployment-level controls and cannot be certified by this demo.
      </div>
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
                DECISION SUPPORT · SEGMENT 17
              </span>
              <span className="text-xs text-slate-400">Multi-Objective Pareto Optimisation</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
              <Scale className="w-6 h-6 text-emerald-400" />
              Intervention & Response Optimisation Intelligence
            </h1>
            <p className="text-sm text-slate-400 max-w-3xl">
              Assists authorized human decision-makers in evaluating and comparing responses. Exposes explicit
              trade-offs across human wellbeing, animal welfare, and planetary regeneration without autonomous fund dispersal.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs">
            <div>
              <div className="text-slate-500 font-medium">Human Authority</div>
              <div className="text-lg font-bold text-emerald-400">Strict Human Sign-off</div>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <div className="text-slate-500 font-medium">Non-Negotiable Rights</div>
              <div className="text-lg font-bold text-cyan-400">Zero Trade-Away</div>
            </div>
          </div>
        </div>

        {/* Domain Filter Bar */}
        <div className="flex items-center gap-2 border-t border-slate-800/80 mt-6 pt-4 text-xs overflow-x-auto">
          <span className="text-slate-500 shrink-0">Filter Domain:</span>
          {['all', 'water', 'energy', 'animal_life', 'food', 'climate', 'health'].map((dom) => (
            <button
              key={dom}
              onClick={() => setSelectedDomain(dom)}
              className={`px-3 py-1 rounded-lg font-mono text-xs capitalize transition-colors ${
                selectedDomain === dom
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  : 'text-slate-400 hover:text-slate-200 bg-slate-950'
              }`}
            >
              {dom.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Intervention Registry vs Detailed Assessment */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Registry (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-slate-200">Registered Interventions ({filteredInterventions.length})</span>
            <span className="text-[11px] font-mono text-slate-500">Select to inspect</span>
          </div>

          <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1">
            {filteredInterventions.map((item) => (
              <div
                key={item.interventionId}
                onClick={() => setActiveInterventionId(item.interventionId)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                  activeIntervention.interventionId === item.interventionId
                    ? 'bg-emerald-950/40 border-emerald-500 shadow-sm'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">
                      {item.domain.replace(/_/g, ' ')}
                    </span>
                    <h4 className="font-semibold text-slate-100 text-xs mt-0.5">{item.title}</h4>
                  </div>
                  <span className="font-mono text-xs text-slate-200 font-bold">
                    ${(item.estimatedCostUsd / 1e6).toFixed(1)}M
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 mt-1.5">{item.targetProblem}</p>
                <div className="flex items-center justify-between mt-2 text-[10px] text-slate-500 font-mono">
                  <span>Feasibility: {item.feasibilityScore}%</span>
                  <span
                    className={
                      item.humanApprovalStatus === 'approved_by_authorized_body'
                        ? 'text-emerald-400 font-semibold'
                        : 'text-amber-400 font-semibold'
                    }
                  >
                    {item.humanApprovalStatus.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Detailed Assessment & Human Approval Workflow (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono uppercase bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded">
                  {activeIntervention.domain.replace(/_/g, ' ')} · {activeIntervention.evidenceQualityGrade}
                </span>
                <h3 className="text-lg font-bold text-slate-100 mt-1">{activeIntervention.title}</h3>
                <div className="text-xs text-slate-400 font-mono mt-0.5">
                  Authority: {activeIntervention.responsibleInstitution} ({activeIntervention.targetCountryCodes.join(', ')})
                </div>
              </div>

              <div className="shrink-0 rounded-lg border border-amber-800/60 bg-amber-950/30 px-3 py-2 text-[11px] text-amber-200 max-w-xs">
                Approval is disabled in this development build. Authenticated institutional identity and reviewer authorisation are not configured.
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-center">
              <div>
                <div className="text-slate-500 text-[10px]">Estimated Budget</div>
                <div className="text-slate-100 font-bold">${(activeIntervention.estimatedCostUsd / 1e6).toFixed(2)}M</div>
                <div className="text-[9px] text-slate-500">{activeIntervention.priceYear} Price Year</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">Timeline</div>
                <div className="text-cyan-400 font-bold">{activeIntervention.implementationDurationMonths} Months</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">Feasibility Score</div>
                <div className="text-emerald-400 font-bold">{activeIntervention.feasibilityScore}/100</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">Rights Guard</div>
                <div className="text-amber-300 font-bold">Requires review</div>
              </div>
            </div>

            {/* Expected Multi-Dimensional Outcomes */}
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                <div className="text-slate-200 font-semibold flex items-center gap-1.5 text-cyan-400">
                  <Users className="w-3.5 h-3.5" />
                  Expected Human Wellbeing Impacts:
                </div>
                <ul className="list-disc list-inside text-slate-300 space-y-0.5">
                  {activeIntervention.expectedHumanWellbeingOutcomes.map((out, idx) => (
                    <li key={idx}>{out}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                <div className="text-slate-200 font-semibold flex items-center gap-1.5 text-amber-400">
                  <Award className="w-3.5 h-3.5" />
                  Expected Animal Welfare Implications:
                </div>
                <ul className="list-disc list-inside text-slate-300 space-y-0.5">
                  {activeIntervention.expectedAnimalWelfareImplications.map((out, idx) => (
                    <li key={idx}>{out}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                <div className="text-slate-200 font-semibold flex items-center gap-1.5 text-emerald-400">
                  <Compass className="w-3.5 h-3.5" />
                  Expected Planetary Ecosystem Implications:
                </div>
                <ul className="list-disc list-inside text-slate-300 space-y-0.5">
                  {activeIntervention.expectedPlanetaryImplications.map((out, idx) => (
                    <li key={idx}>{out}</li>
                  ))}
                </ul>
              </div>

              {/* Explicit Trade-off Disclosure */}
              <div className="p-3 bg-amber-950/20 rounded-lg border border-amber-800/60 text-amber-200 text-xs">
                <span className="font-semibold text-amber-300">Explicit Trade-off Disclosure: </span>
                {activeIntervention.tradeOffSummary}
              </div>
            </div>
          </div>

          {/* Pareto Alternatives Comparison Strip */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
            <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
              <Scale className="w-4 h-4 text-emerald-400" />
              Pareto Multi-Objective Optimization Trade-Offs
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_MULTI_OBJECTIVE_PARETO.map((p) => (
                <div key={p.paretoOptionId} className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 space-y-3 text-xs">
                  <div className="flex justify-between items-start">
                    <h5 className="font-bold text-slate-200">{p.title}</h5>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
                    <div className="bg-slate-900 p-1.5 rounded">
                      <div className="text-[10px] text-slate-500">Human</div>
                      <div className="text-cyan-400 font-bold">{p.humanWellbeingScore}/100</div>
                    </div>
                    <div className="bg-slate-900 p-1.5 rounded">
                      <div className="text-[10px] text-slate-500">Animal</div>
                      <div className="text-amber-400 font-bold">{p.animalWellbeingScore}/100</div>
                    </div>
                    <div className="bg-slate-900 p-1.5 rounded">
                      <div className="text-[10px] text-slate-500">Planetary</div>
                      <div className="text-emerald-400 font-bold">{p.planetaryImpactScore}/100</div>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400">{p.exposedTradeOffs[0]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
