/**
 * IKOSA — Segment 20: Accountability & Impact Intelligence View
 * 
 * Central accountability framework linking community reporting, financial resource traceability,
 * institutional oversight, five-dimensional impact assessments, and failed intervention records.
 * 
 * Critical Safeguards:
 * - An anomaly is NOT proof of corruption. IKOSA never automatically blacklists or accuses individuals.
 * - Reporter confidentiality is strictly protected to prevent retaliation.
 * - Activities and expenditures are never confused with actual on-the-ground impact.
 */

import React, { useState } from 'react';
import {
  FileText,
  DollarSign,
  Users,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Award,
  Lock,
  MessageSquare,
  Search,
  ExternalLink,
  HelpCircle,
  Info
} from 'lucide-react';
import {
  BENCHMARK_COMMUNITY_REPORTS,
  BENCHMARK_FINANCIAL_CHAINS,
  BENCHMARK_FIVE_DIMENSIONAL_IMPACTS,
  BENCHMARK_FAILED_INTERVENTIONS
} from '../data/batch4Data';

type SubTab = 'community' | 'financial' | 'impact_framework' | 'failures';

export const Segment20AccountabilityView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('financial');
  const [reports] = useState<any[]>([]);
  const [newReportText, setNewReportText] = useState('');
  const [newReportCategory, setNewReportCategory] = useState<'water_leakage_or_pollution' | 'illegal_deforestation' | 'animal_cruelty_or_strays'>('water_leakage_or_pollution');
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="rounded-lg border border-amber-800/60 bg-amber-950/30 p-3 text-xs text-amber-200">
        Financial chains, impact assessments and failed-project examples are illustrative benchmark fixtures, not live transactions or independently verified outcomes. Community reporting is disabled until secure storage, authentication and confidentiality controls are deployed.
      </div>
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
                ACCOUNTABILITY & IMPACT · SEGMENT 20
              </span>
              <span className="text-xs text-slate-400">Traceable Lifecycle Governance</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-cyan-400" />
              Accountability, Community & Impact Intelligence
            </h1>
            <p className="text-sm text-slate-400 max-w-3xl">
              Connects grassroots community reporting, public fund traceability, and 5-dimensional impact
              audits. Verifies whether money spent actually yielded on-the-ground human, animal, and ecological improvements.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs">
            <div>
              <div className="text-slate-500 font-medium">Audit Integrity</div>
              <div className="text-lg font-bold text-amber-300">Ledger not configured</div>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <div className="text-slate-500 font-medium">Anomaly Safeguard</div>
              <div className="text-lg font-bold text-cyan-400">Flag $\neq$ Accusation</div>
            </div>
          </div>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center gap-1 overflow-x-auto border-t border-slate-800/80 mt-6 pt-3 text-xs font-medium">
          <button
            onClick={() => setActiveSubTab('financial')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'financial'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            Financial Traceability & Risk Flags
          </button>
          <button
            onClick={() => setActiveSubTab('community')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'community'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Community Reporting & Grievances
          </button>
          <button
            onClick={() => setActiveSubTab('impact_framework')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'impact_framework'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            5-Dimensional Impact Framework
          </button>
          <button
            onClick={() => setActiveSubTab('failures')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'failures'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Failed Interventions & Lessons
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: FINANCIAL TRACEABILITY */}
      {activeSubTab === 'financial' && (
        <div className="space-y-4">
          <div className="bg-slate-900/30 border border-slate-800/80 rounded-lg p-3 text-xs text-slate-400 flex items-start gap-2">
            <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-200 font-medium">Traceable Lifecycle Flow:</span> Funding Institution ➔
              Allocation ➔ Project Contract ➔ Procurement ➔ Payments ➔ Goods/Services Delivered ➔ Independent Inspection ➔
              Ground Outcome. Anomaly flags require technical investigation, NOT autonomous accusations.
            </div>
          </div>

          <div className="space-y-3">
            {BENCHMARK_FINANCIAL_CHAINS.map((chain) => (
              <div
                key={chain.transactionId}
                className={`bg-slate-900/40 border rounded-xl p-5 space-y-4 ${
                  chain.anomalyFlag ? 'border-amber-800/80 bg-amber-950/10' : 'border-slate-800'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-cyan-400">{chain.projectContractId}</span>
                      <span className="text-xs text-slate-400 font-mono">Source: {chain.sourceFundingInstitution}</span>
                    </div>
                    <h4 className="font-semibold text-slate-100 text-sm mt-0.5">
                      Recipient: {chain.recipientOrganisation}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-slate-400">Disbursed:</span>
                    <span className="text-slate-100 font-bold">${(chain.paymentDisbursedUsd / 1e6).toFixed(2)}M</span>
                    <span className="text-slate-500">/ ${(chain.approvedBudgetUsd / 1e6).toFixed(2)}M</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-center">
                  <div>
                    <div className="text-slate-500 text-[10px]">Tender Process</div>
                    <div className="text-slate-300 font-bold truncate">{chain.procurementTenderDetails}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Delivery Verified</div>
                    <div className={chain.goodsOrServicesDeliveryConfirmed ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                      {chain.goodsOrServicesDeliveryConfirmed ? 'Delivered' : 'Pending Verification'}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Independent Inspector</div>
                    <div className={chain.independentInspectorSignOff ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                      {chain.independentInspectorSignOff ? 'Signed Off' : 'Not Signed Off'}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Ground Status</div>
                    <div className="text-cyan-400 font-bold">{chain.outcomeVerificationStatus.replace(/_/g, ' ')}</div>
                  </div>
                </div>

                {chain.anomalyFlag && (
                  <div className="p-3 bg-amber-950/40 rounded-lg border border-amber-800 text-xs text-amber-200 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-amber-300">Technical Audit Flag: </span>
                      {chain.anomalyReason}
                    </div>
                  </div>
                )}

                <div className="text-[11px] text-slate-500 font-mono truncate">
                  Cryptographic Audit Hash: {chain.cryptographicAuditHash}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: COMMUNITY REPORTING */}
      {activeSubTab === 'community' && (
        <div className="space-y-6">
          {/* Submission Form */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3">
            <h3 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              Submit Grassroots Community Observation or Grievance
            </h3>
            <p className="text-xs text-amber-200">
              Demonstration interface only. Reports are not securely persisted or transmitted in this build. Do not enter personal, confidential or sensitive allegations.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Issue Category:</label>
                  <select
                    value={newReportCategory}
                    onChange={(e) => setNewReportCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 font-mono text-xs focus:outline-none"
                  >
                    <option value="water_leakage_or_pollution">Water Infrastructure Leakage / Pollution</option>
                    <option value="illegal_deforestation">Illegal Deforestation / Logging</option>
                    <option value="animal_cruelty_or_strays">Animal Distress / Wildlife Conflict</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Confidentiality Guard:</label>
                  <div className="flex items-center gap-2 p-2 bg-slate-950 rounded-lg border border-slate-800 text-emerald-400 font-mono">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Confidentiality controls not yet operational — do not submit sensitive details.</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Observation Evidence / Description:</label>
                <textarea
                  rows={2}
                  value={newReportText}
                  onChange={(e) => setNewReportText(e.target.value)}
                  placeholder="Describe location, observations, and community impact..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  disabled
                  className="px-4 py-2 bg-slate-700 text-slate-400 font-medium rounded-lg text-xs cursor-not-allowed"
                >
                  Submission disabled pending secure backend
                </button>
                {submissionSuccess && (
                  <span className="text-emerald-400 font-mono text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Report Logged & Triaged
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* Existing Reports List */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-300">Active Community Reports ({reports.length})</h4>
            {reports.map((rep) => (
              <div key={rep.reportId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 space-y-2 text-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase">
                      {rep.submissionChannel.replace(/_/g, ' ')} · {rep.countryCode} ({rep.districtOrLocality})
                    </span>
                    <h5 className="font-semibold text-slate-100 text-xs mt-0.5">
                      {rep.issueCategory.replace(/_/g, ' ')}
                    </h5>
                  </div>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono uppercase">
                    {rep.verificationStatus.replace(/_/g, ' ')}
                  </span>
                </div>
                <p className="text-slate-300 text-[11px] bg-slate-950 p-2.5 rounded border border-slate-800/80">
                  {rep.evidenceDetails}
                </p>
                <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono pt-1">
                  <span>Assigned Authority: {rep.assignedAuthority}</span>
                  <span>{rep.communityFeedbackRating ? `Community Rating: ${rep.communityFeedbackRating} ★` : 'Awaiting feedback'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: 5-DIMENSIONAL IMPACT FRAMEWORK */}
      {activeSubTab === 'impact_framework' && (
        <div className="space-y-4">
          <div className="bg-slate-900/30 border border-slate-800/80 rounded-lg p-3 text-xs text-slate-400 flex items-start gap-2">
            <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-200 font-medium">5-Dimensional Framework:</span> Every intervention is evaluated
              simultaneously across: 1. Human Wellbeing, 2. Animal Wellbeing, 3. Planetary Wellbeing, 4. Financial Integrity,
              and 5. Rights & Accountability. Activities and money spent are never confused with verified impact.
            </div>
          </div>

          <div className="space-y-4">
            {BENCHMARK_FIVE_DIMENSIONAL_IMPACTS.map((imp) => (
              <div key={imp.evaluationId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-xs font-mono text-cyan-400">Independent Audit: {imp.independentAuditAgency}</span>
                    <h4 className="font-bold text-slate-100 text-sm mt-0.5">{imp.interventionTitle}</h4>
                  </div>
                </div>

                {/* 5-Dimensional Scores Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center font-mono text-xs">
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                    <div className="text-[10px] text-slate-500">1. Human</div>
                    <div className="text-cyan-400 font-bold text-sm">{imp.humanWellbeingScore}/100</div>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                    <div className="text-[10px] text-slate-500">2. Animal</div>
                    <div className="text-amber-400 font-bold text-sm">{imp.animalWellbeingScore}/100</div>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                    <div className="text-[10px] text-slate-500">3. Planetary</div>
                    <div className="text-emerald-400 font-bold text-sm">{imp.planetaryWellbeingScore}/100</div>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                    <div className="text-[10px] text-slate-500">4. Financial</div>
                    <div className="text-slate-200 font-bold text-sm">{imp.financialIntegrityScore}/100</div>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-800 col-span-2 sm:col-span-1">
                    <div className="text-[10px] text-slate-500">5. Rights</div>
                    <div className="text-purple-400 font-bold text-sm">{imp.rightsAndAccountabilityScore}/100</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-950 rounded border border-slate-800/80 space-y-1">
                    <div className="text-slate-400 font-semibold">Measurable Ground Outcomes:</div>
                    <p className="text-slate-300 text-[11px]">{imp.measurableOutcomesAchieved}</p>
                  </div>
                  <div className="p-3 bg-slate-950 rounded border border-slate-800/80 space-y-1">
                    <div className="text-slate-400 font-semibold">Long-Term Planetary Impact:</div>
                    <p className="text-slate-300 text-[11px]">{imp.longTermImpactObserved}</p>
                  </div>
                </div>

                <div className="text-[11px] text-amber-300/90 bg-amber-950/20 p-2.5 rounded border border-amber-900/40">
                  <span className="font-semibold text-amber-200">Disclosed Trade-off: </span>
                  {imp.explicitTradeOffNotes}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: FAILED INTERVENTIONS */}
      {activeSubTab === 'failures' && (
        <div className="space-y-4">
          <div className="bg-rose-950/20 border border-rose-800/60 rounded-lg p-3 text-xs text-rose-200 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-rose-100">Honest Failure Reporting Invariant:</span> IKOSA does not
              only track successful PR announcements. Documenting failed projects, root causes, and corrective actions is
              essential to prevent recurring waste of public resources.
            </div>
          </div>

          <div className="space-y-3">
            {BENCHMARK_FAILED_INTERVENTIONS.map((fail) => (
              <div key={fail.failureId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3 text-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono text-rose-400 uppercase">
                      Failure Cause: {fail.failureRootCause.replace(/_/g, ' ')}
                    </span>
                    <h4 className="font-bold text-slate-100 text-sm mt-0.5">{fail.interventionTitle}</h4>
                    <span className="text-[11px] text-slate-400 font-mono">Location: {fail.location} · Expended: ${(fail.budgetExpendedUsd / 1e6).toFixed(2)}M USD</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                  <div className="text-slate-300 font-semibold">Stated Objective:</div>
                  <p className="text-slate-400 text-[11px]">{fail.statedObjective}</p>
                </div>

                <div className="p-3 bg-rose-950/20 rounded-lg border border-rose-900/40 space-y-1">
                  <div className="text-rose-300 font-semibold">Documented Lessons Learned:</div>
                  <p className="text-slate-300 text-[11px]">{fail.documentedLessonsLearned}</p>
                </div>

                <div className="p-3 bg-emerald-950/20 rounded-lg border border-emerald-900/40 space-y-1">
                  <div className="text-emerald-300 font-semibold">Corrective Actions Taken:</div>
                  <p className="text-slate-300 text-[11px]">{fail.correctiveActionsTaken}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
