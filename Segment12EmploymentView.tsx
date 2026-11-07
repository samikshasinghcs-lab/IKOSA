/**
 * IKOSA — Segment 12: Employment Intelligence View
 * 
 * Global labour market dynamics, skills demand, explainable matching,
 * workforce forecasting, green jobs transition, and fair employment standards.
 * 
 * Invariants:
 * - Strictly forbids automated blind rejection of candidates based on AI scores
 * - Demands explicit human review and explainable bridge-training paths
 * - Preserves differences between national statistical definitions (ILO vs Household)
 * - Tracks living wage coverage ratios alongside statutory minimums
 */

import React, { useState } from 'react';
import {
  Briefcase,
  TrendingUp,
  UserCheck,
  Compass,
  Award,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  CheckCircle2,
  Users,
  Search
} from 'lucide-react';
import {
  BENCHMARK_LABOUR_MARKETS,
  BENCHMARK_SKILLS_INTELLIGENCE,
  BENCHMARK_SKILLS_MATCHING_SCENARIOS,
  BENCHMARK_WORKFORCE_FORECASTS,
  BENCHMARK_GREEN_JOBS,
  BENCHMARK_FAIR_EMPLOYMENT
} from '../data/batch3Data';
import { SkillsMatchingResult } from '../types/batch3';

type SubTab =
  | 'labour_market'
  | 'skills_demand'
  | 'skills_matching'
  | 'forecasting'
  | 'green_jobs'
  | 'fair_work';

export const Segment12EmploymentView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('labour_market');
  const [selectedMatch, setSelectedMatch] = useState<SkillsMatchingResult>(
    BENCHMARK_SKILLS_MATCHING_SCENARIOS[0]
  );
  const [skillSearchQuery, setSkillSearchQuery] = useState('');

  const filteredSkills = BENCHMARK_SKILLS_INTELLIGENCE.filter(
    (s) =>
      s.occupationTitle.toLowerCase().includes(skillSearchQuery.toLowerCase()) ||
      s.sectorName.toLowerCase().includes(skillSearchQuery.toLowerCase()) ||
      s.occupationCode.toLowerCase().includes(skillSearchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
                PILLAR 08 · SEGMENT 12
              </span>
              <span className="text-xs text-slate-400">ILOSTAT & Cedefop Aligned</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
              <Briefcase className="w-6 h-6 text-sky-400" />
              Employment Intelligence & Workforce Systems
            </h1>
            <p className="text-sm text-slate-400 max-w-3xl">
              Tracks global labour force participation, green employment expansion, occupational demand shifts,
              explainable competency matching with mandatory human review, and living-wage equity.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs">
            <div>
              <div className="text-slate-500 font-medium">Global Green Jobs Tracked</div>
              <div className="text-lg font-bold text-emerald-400">21.0M</div>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <div className="text-slate-500 font-medium">AI Decision Invariant</div>
              <div className="text-lg font-bold text-sky-400">Zero Blind Reject</div>
            </div>
          </div>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center gap-1 overflow-x-auto border-t border-slate-800/80 mt-6 pt-3 text-xs font-medium">
          <button
            onClick={() => setActiveSubTab('labour_market')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'labour_market'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Labour Market Indicators
          </button>
          <button
            onClick={() => setActiveSubTab('skills_demand')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'skills_demand'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Skills Demand & Shortages
          </button>
          <button
            onClick={() => setActiveSubTab('skills_matching')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'skills_matching'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            Explainable Matching (Human-in-Loop)
          </button>
          <button
            onClick={() => setActiveSubTab('forecasting')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'forecasting'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Workforce 2030 Projections
          </button>
          <button
            onClick={() => setActiveSubTab('green_jobs')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'green_jobs'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            Green Jobs & Certifications
          </button>
          <button
            onClick={() => setActiveSubTab('fair_work')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'fair_work'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Fair Employment Standards
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: LABOUR MARKET */}
      {activeSubTab === 'labour_market' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENCHMARK_LABOUR_MARKETS.map((m) => (
              <div key={m.regionId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-mono text-cyan-400">{m.countryCode} · {m.reportingQuarter}</span>
                    <h3 className="font-semibold text-slate-100 text-sm mt-0.5">{m.regionName}</h3>
                  </div>
                  <span className="text-[10px] bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded font-mono">
                    {m.statisticalDefinitionStandard}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs bg-slate-950 p-3 rounded-lg border border-slate-800/80 font-mono text-center">
                  <div>
                    <div className="text-slate-500 text-[10px]">Headline Unemp.</div>
                    <div className="font-bold text-slate-200 text-sm">{m.headlineUnemploymentRatePercent}%</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Youth Unemp.</div>
                    <div className="font-bold text-amber-400 text-sm">{m.youthUnemploymentRatePercent}%</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Informal Share</div>
                    <div className="font-bold text-rose-400 text-sm">{m.informalEmploymentSharePercent}%</div>
                  </div>
                </div>

                <div className="text-xs space-y-1.5 text-slate-400">
                  <div className="flex justify-between">
                    <span>Labour Force Participation:</span>
                    <span className="font-mono text-slate-200">{m.labourForceParticipationRatePercent}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Extended Underemployment:</span>
                    <span className="font-mono text-amber-300">{m.extendedUnderemploymentRatePercent}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Real Wage Growth (Annual):</span>
                    <span className={`font-mono ${m.realWageGrowthAnnualPercent >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {m.realWageGrowthAnnualPercent > 0 ? '+' : ''}{m.realWageGrowthAnnualPercent}%
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-800/80 truncate">
                    Source: {m.sourceInstitution}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SKILLS DEMAND */}
      {activeSubTab === 'skills_demand' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search occupations, ISCO codes, sectors..."
                value={skillSearchQuery}
                onChange={(e) => setSkillSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <span className="text-xs text-slate-500 font-mono">
              {filteredSkills.length} Occupations Calibrated
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSkills.map((s) => (
              <div key={s.occupationCode} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[11px] font-mono text-sky-400">{s.occupationCode} · {s.sectorName}</span>
                    <h4 className="font-semibold text-slate-100 text-sm mt-0.5">{s.occupationTitle}</h4>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded uppercase font-mono ${
                      s.shortageSeverity === 'critical_scarcity'
                        ? 'bg-rose-950 text-rose-300 border border-rose-800'
                        : 'bg-amber-950 text-amber-300 border border-amber-800'
                    }`}
                  >
                    {s.shortageSeverity.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs bg-slate-950 p-2.5 rounded border border-slate-800 font-mono text-center">
                  <div>
                    <div className="text-slate-500 text-[10px]">Market Demand</div>
                    <div className="text-emerald-400 font-bold">{s.marketDemandIndex}/100</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Supply Index</div>
                    <div className="text-amber-400 font-bold">{s.marketSupplyIndex}/100</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Green Transition</div>
                    <div className="text-cyan-400 font-bold">{s.greenTransitionRelevanceScore}/100</div>
                  </div>
                </div>

                <div className="text-xs space-y-1">
                  <div className="text-slate-400 font-medium">Core Required Competencies:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {s.topKeyCompetencies.map((c, idx) => (
                      <span key={idx} className="bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded text-[11px] border border-slate-700">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: EXPLAINABLE MATCHING (HUMAN-IN-THE-LOOP) */}
      {activeSubTab === 'skills_matching' && (
        <div className="space-y-4">
          <div className="bg-sky-950/30 border border-sky-800/60 rounded-xl p-4 text-xs text-sky-200 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-slate-100">IKOSA Ethical Matching Governance:</span> Algorithmic scores
              are strictly non-exclusionary. Missing skills generate accredited bridge-training pathways rather than
              automated disqualifications. Whenever a candidate is borderline, human review is automatically enforced.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENCHMARK_SKILLS_MATCHING_SCENARIOS.map((m) => (
              <div
                key={m.matchId}
                onClick={() => setSelectedMatch(m)}
                className={`cursor-pointer bg-slate-900/40 border rounded-xl p-5 space-y-3 transition-colors ${
                  selectedMatch.matchId === m.matchId
                    ? 'border-sky-500 bg-slate-900/80 shadow-sm'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-start">
                  <h4 className="font-semibold text-slate-100 text-sm">{m.targetRoleTitle}</h4>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-800">
                    Match: {m.competencyMatchScore}%
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Verified Matched: {m.matchedSkillsList.join(', ')}</span>
                  </div>

                  {m.missingCompetencyGaps.length > 0 ? (
                    <div className="flex items-center gap-1.5 text-amber-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Skill Gaps: {m.missingCompetencyGaps.join(', ')}</span>
                    </div>
                  ) : (
                    <div className="text-slate-500">No skill gaps identified.</div>
                  )}

                  <div className="flex justify-between pt-2 border-t border-slate-800 text-[11px]">
                    <span className="text-slate-400">Human Review Protocol:</span>
                    <span className={m.humanReviewRequired ? 'text-amber-400 font-semibold' : 'text-slate-400'}>
                      {m.humanReviewRequired ? 'MANDATORY (Borderline)' : 'Direct Pathway'}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-400">
                  <div className="text-slate-500 font-medium mb-1">Explainability Trace:</div>
                  <p>{m.explanationDetails}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: WORKFORCE FORECASTING */}
      {activeSubTab === 'forecasting' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENCHMARK_WORKFORCE_FORECASTS.map((f) => (
              <div key={f.forecastId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[11px] font-mono text-cyan-400">
                      Baseline {f.baselineYear} ➔ Target Horizon {f.targetHorizonYear}
                    </span>
                    <h4 className="font-semibold text-slate-100 text-sm mt-0.5">{f.sector}</h4>
                  </div>
                  <span className="text-[10px] bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded font-mono">
                    {f.driverOfChange.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-3 rounded border border-slate-800 font-mono">
                  <div>
                    <div className="text-slate-500">Net Employment Delta</div>
                    <div className="text-emerald-400 font-bold text-sm">+{f.netEmploymentDeltaThousands.toLocaleString()}k Jobs</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Annual Growth Rate</div>
                    <div className="text-cyan-400 font-bold text-sm">+{f.growthRateAnnualPercent}%/yr</div>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <div className="text-emerald-400 font-medium">Emerging Occupational Roles:</div>
                    <div className="text-slate-300 text-[11px]">{f.emergingRoles.join(' · ')}</div>
                  </div>
                  <div>
                    <div className="text-rose-400 font-medium">Declining / Sunset Roles:</div>
                    <div className="text-slate-400 text-[11px]">{f.decliningRoles.join(' · ')}</div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-800">
                  Confidence Interval: [{f.confidenceIntervalPercent[0]}%, {f.confidenceIntervalPercent[1]}%] · {f.methodologyDescription}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 5: GREEN JOBS */}
      {activeSubTab === 'green_jobs' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENCHMARK_GREEN_JOBS.map((g, idx) => (
              <div key={idx} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[11px] font-mono text-emerald-400">GLOBAL ECOSYSTEM TRANSITION</span>
                    <h4 className="font-semibold text-slate-100 text-sm mt-0.5">{g.subsector.replace(/_/g, ' ')}</h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-200">
                    ${g.medianAnnualWageUsdEquivalent.toLocaleString()}/yr
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-3 rounded border border-slate-800 font-mono">
                  <div>
                    <div className="text-slate-500">Current Workforce</div>
                    <div className="text-slate-200 font-bold">{(g.currentWorkforceCount / 1e6).toFixed(1)}M</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Projected 2030</div>
                    <div className="text-emerald-400 font-bold">{(g.projectedWorkforceCount2030 / 1e6).toFixed(1)}M</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Female Inclusion</div>
                    <div className="text-cyan-400 font-bold">{g.genderInclusionRatioPercent}%</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Union / Labour Std.</div>
                    <div className="text-slate-300 font-bold">{g.unionOrLabourStandardsProtectionPercent}%</div>
                  </div>
                </div>

                <div className="text-xs space-y-1">
                  <div className="text-slate-400 font-medium">Recognised Certifications:</div>
                  <div className="text-slate-300 text-[11px] font-mono">{g.accreditedCertifications.join(' · ')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 6: FAIR WORK */}
      {activeSubTab === 'fair_work' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENCHMARK_FAIR_EMPLOYMENT.map((f, idx) => (
              <div key={idx} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[11px] font-mono text-sky-400">{f.countryCode}</span>
                    <h4 className="font-semibold text-slate-100 text-sm mt-0.5">{f.sectorName}</h4>
                  </div>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                    {f.regulatoryEnforcementCapacity.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-3 rounded border border-slate-800 font-mono">
                  <div>
                    <div className="text-slate-500">Statutory Min Wage</div>
                    <div className="text-slate-200 font-bold">${f.statutoryMinimumWageUsdMonthly}/mo</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Living Wage Benchmark</div>
                    <div className="text-slate-200 font-bold">${f.livingWageBenchmarkUsdMonthly}/mo</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Living Wage Coverage</div>
                    <div className={`font-bold ${f.livingWageCoverageRatio >= 1.0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {(f.livingWageCoverageRatio * 100).toFixed(0)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Injury Rate</div>
                    <div className="text-amber-400 font-bold">{f.occupationalFatalInjuriesPer100kWorkers} /100k</div>
                  </div>
                </div>

                <div className="text-xs space-y-1 text-slate-400">
                  <div className="flex justify-between">
                    <span>Collective Bargaining Coverage:</span>
                    <span className="font-mono text-slate-200">{f.collectiveBargainingCoveragePercent}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Social Security Enrolment:</span>
                    <span className="font-mono text-slate-200">{f.socialSecurityEnrolmentRatePercent}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Gender Wage Gap:</span>
                    <span className="font-mono text-rose-400">{f.genderWageGapPercent}%</span>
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
