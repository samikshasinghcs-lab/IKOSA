/**
 * IKOSA — Segment 16: Scenario Intelligence View
 * 
 * Global scenario simulation, cross-pillar cascade exploration, sensitivity analysis,
 * and baseline vs Scenario A/B comparisons across all 10 required scenario categories.
 * 
 * Epistemological Standard:
 * - Scenarios are decision-support projections, NEVER certain predictions.
 * - Explores cascading dependencies using the Knowledge Graph.
 * - Honest refusal if data is insufficient.
 */

import React, { useState } from 'react';
import {
  Compass,
  Layers,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Sliders,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  GitBranch,
  Info,
  Maximize2
} from 'lucide-react';
import { BENCHMARK_SCENARIOS } from '../data/batch4Data';
import { ScenarioCategory, ScenarioParameterDefinition, ScenarioSimulationResult } from '../types/batch4';

export const Segment16ScenarioView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeScenarioId, setActiveScenarioId] = useState<string>('scen_01_drought');
  const [severityFilter, setSeverityFilter] = useState<'moderate' | 'severe' | 'extreme' | 'catastrophic'>('extreme');
  const [horizonYears, setHorizonYears] = useState<number>(3);

  const activeScenario =
    BENCHMARK_SCENARIOS.find((s) => s.scenarioId === activeScenarioId) || BENCHMARK_SCENARIOS[0];
  // Catalogue entries are illustrative fixtures. No executable, validated scenario model is wired yet.
  const simulationResult: ScenarioSimulationResult | null = null;

  const filteredScenarios =
    selectedCategory === 'all'
      ? BENCHMARK_SCENARIOS
      : BENCHMARK_SCENARIOS.filter((s) => s.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
                COMPUTATIONAL CORE · SEGMENT 16
              </span>
              <span className="text-xs text-slate-400">Decision-Support Scenario Intelligence</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
              <Compass className="w-6 h-6 text-amber-400" />
              Global Scenario Intelligence & Cascade Modeling
            </h1>
            <p className="text-sm text-slate-400 max-w-3xl">
              Simulates stress events across 10 global hazard categories, evaluates assumptions, explores
              cross-pillar compounding consequences via the Knowledge Graph, and compares policy scenarios.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs">
            <div>
              <div className="text-slate-500 font-medium">Scenario Categories</div>
              <div className="text-lg font-bold text-amber-400">10 Standardised</div>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <div className="text-slate-500 font-medium">Epistemic Status</div>
              <div className="text-lg font-bold text-cyan-400">Illustrative Decision-Support</div>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-amber-800/60 bg-amber-950/30 p-3 text-xs text-amber-200">
          Catalogue records below are illustrative scenario definitions, not live events or verified observations. No simulation has been executed. The API correctly returns insufficient-data until validated, region-matched inputs and a versioned model are configured.
        </div>

        {/* Category & Parameter Selector Bar */}
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 mt-6 pt-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-500">Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 font-mono text-xs focus:outline-none"
            >
              <option value="all">All 10 Categories</option>
              <option value="severe_drought">1. Severe Drought</option>
              <option value="flooding">2. Flooding</option>
              <option value="extreme_heatwave">3. Extreme Heatwave</option>
              <option value="food_supply_disruption">4. Food Supply Disruption</option>
              <option value="energy_shortage">5. Energy Shortage</option>
              <option value="infectious_disease_outbreak">6. Disease Outbreak</option>
              <option value="wildfire">7. Wildfire</option>
              <option value="water_contamination">8. Water Contamination</option>
              <option value="ecosystem_degradation">9. Ecosystem Degradation</option>
              <option value="employment_disruption">10. Employment Disruption</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-500">Severity:</span>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as any)}
              className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 font-mono text-xs focus:outline-none uppercase"
            >
              <option value="moderate">Moderate</option>
              <option value="severe">Severe</option>
              <option value="extreme">Extreme</option>
              <option value="catastrophic">Catastrophic</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-500">Temporal Horizon:</span>
            <select
              value={horizonYears}
              onChange={(e) => setHorizonYears(Number(e.target.value))}
              className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 font-mono text-xs focus:outline-none"
            >
              <option value={1}>1 Year Horizon</option>
              <option value={2}>2 Year Horizon</option>
              <option value={3}>3 Year Multi-Season</option>
              <option value={5}>5 Year Structural</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid: Scenario Selector vs Cascade & Outcomes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Scenario Catalogue (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-slate-200">Catalogued Scenarios ({filteredScenarios.length})</span>
            <span className="text-[11px] font-mono text-slate-500">Select to simulate</span>
          </div>

          <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1">
            {filteredScenarios.map((scen) => (
              <div
                key={scen.scenarioId}
                onClick={() => setActiveScenarioId(scen.scenarioId)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                  activeScenario.scenarioId === scen.scenarioId
                    ? 'bg-amber-950/40 border-amber-500 shadow-sm'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider">
                      {scen.category.replace(/_/g, ' ')}
                    </span>
                    <h4 className="font-semibold text-slate-100 text-xs mt-0.5">{scen.title}</h4>
                  </div>
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded font-mono uppercase ${
                      scen.severityLevel === 'catastrophic'
                        ? 'bg-rose-950 text-rose-300 border border-rose-800'
                        : 'bg-amber-950 text-amber-300 border border-amber-800'
                    }`}
                  >
                    {scen.severityLevel}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 mt-1.5">{scen.description}</p>
                <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-500 font-mono">
                  <span>Scope: {scen.geographicScopeLevel.replace(/_/g, ' ')}</span>
                  <span>·</span>
                  <span>{scen.countryCodes.join(', ')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Simulation Results & Cascade Trace (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Active Scenario Overview Card */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono uppercase bg-amber-950 text-amber-300 border border-amber-800 px-2 py-0.5 rounded">
                    {activeScenario.category.replace(/_/g, ' ')}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Scope: {activeScenario.targetRegionName}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-100 mt-1">{activeScenario.title}</h3>
              </div>
              <span className="text-xs font-mono text-slate-400">Duration: {activeScenario.durationMonths} Months</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-center">
              <div>
                <div className="text-slate-500 text-[10px]">Pop. Exposed</div>
                <div className="text-slate-200 font-bold">{(activeScenario.affectedPopulationEstimate / 1e6).toFixed(1)}M</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">Infra Units</div>
                <div className="text-amber-400 font-bold">{activeScenario.affectedInfrastructureCount} Sites</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">Ecosystem Area</div>
                <div className="text-emerald-400 font-bold">{(activeScenario.criticalEcosystemHectares / 1e6).toFixed(1)}M ha</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">Uncertainty</div>
                <div className="text-cyan-400 font-bold uppercase">{activeScenario.uncertaintyRating}</div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded border border-slate-800/80">
              <span className="font-semibold text-slate-200">Starting Conditions:</span> {activeScenario.startingConditionsSummary}
            </p>
          </div>

          {/* Scenario A vs Scenario B Comparison */}
          {simulationResult && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900/40 border border-rose-900/60 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-400" />
                    {simulationResult.scenarioA_Outcome.name}
                  </h4>
                  <span className="text-[10px] bg-rose-950 text-rose-300 px-2 py-0.5 rounded font-mono">
                    Unmitigated
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {simulationResult.scenarioA_Outcome.description}
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-2.5 rounded border border-slate-800 font-mono">
                  <div>
                    <div className="text-slate-500 text-[10px]">Wellbeing Delta</div>
                    <div className="text-rose-400 font-bold">{simulationResult.scenarioA_Outcome.humanWellbeingScoreDelta} pts</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Est. Economic Loss</div>
                    <div className="text-slate-200 font-bold">${simulationResult.scenarioA_Outcome.economicLossUsdMillions}M</div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/40 border border-emerald-900/60 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    {simulationResult.scenarioB_Outcome.name}
                  </h4>
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded font-mono">
                    Anticipatory
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {simulationResult.scenarioB_Outcome.description}
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-2.5 rounded border border-slate-800 font-mono">
                  <div>
                    <div className="text-slate-500 text-[10px]">Wellbeing Delta</div>
                    <div className="text-emerald-400 font-bold">{simulationResult.scenarioB_Outcome.humanWellbeingScoreDelta} pts</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Est. Economic Loss</div>
                    <div className="text-slate-200 font-bold">${simulationResult.scenarioB_Outcome.economicLossUsdMillions}M</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Cross-Pillar Cascade Trace */}
          {simulationResult && (
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-cyan-400" />
                  Knowledge Graph Cross-Pillar Cascade Trace
                </h4>
                <span className="text-[11px] font-mono text-slate-500">
                  {simulationResult.cascadeTrace.length} Compounding Links
                </span>
              </div>

              <div className="space-y-2.5">
                {simulationResult.cascadeTrace.map((step, idx) => (
                  <div key={idx} className="bg-slate-950 p-3 rounded-lg border border-slate-800/80 flex items-start gap-3 text-xs">
                    <div className="w-6 h-6 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center font-mono font-bold text-cyan-400 shrink-0 text-[11px]">
                      {idx + 1}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-100 uppercase text-[11px] tracking-wider font-mono">
                          Pillar: {step.pillar}
                        </span>
                        <span className="font-mono text-[10px] text-amber-400 font-semibold">{step.quantifiedMetric}</span>
                      </div>
                      <p className="text-slate-300 text-[11px]">{step.impactSummary}</p>
                      <div className="flex items-center justify-between pt-1 text-[10px] text-slate-500 font-mono">
                        <span>Evidence: {step.evidenceStatus}</span>
                        <span className="text-emerald-400">Opportunity: {step.mitigationOpportunity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
