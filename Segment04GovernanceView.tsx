/**
 * IKOSA — Segment 04: Privacy & Data Governance View
 * 
 * 5-Tier Data Sensitivity Classification, Least-Privilege Access Controls,
 * Purpose Limitation, Privacy Impact Assessments (PIA), Individual Data Rights Workflows,
 * and Zero-Surveillance Architecture.
 */

import React, { useState } from 'react';
import {
  BENCHMARK_PRIVACY_IMPACT_ASSESSMENTS,
  BENCHMARK_DATA_RIGHTS_REQUESTS,
  BENCHMARK_GOVERNANCE_LOGS
} from '../data/batch1Data';
import { PrivacyImpactAssessment, DataRightsRequest, GovernanceAuditLog, UserRole } from '../types/batch1';
import {
  ShieldAlert,
  Lock,
  Eye,
  FileText,
  UserCheck,
  CheckCircle2,
  AlertOctagon,
  History,
  Key,
  ShieldCheck,
  Server
} from 'lucide-react';

export const Segment04GovernanceView: React.FC<{
  currentRole: UserRole;
  onChangeRole: (role: UserRole) => void;
}> = ({ currentRole, onChangeRole }) => {
  const [activeTab, setActiveTab] = useState<'classification' | 'permissions' | 'pia' | 'data_rights' | 'audit_logs'>('classification');

  const CLASSIFICATION_TIERS = [
    {
      tier: 'Tier 1: Public Information',
      color: 'text-emerald-400 border-emerald-900/50 bg-emerald-950/20',
      desc: 'Open atmospheric carbon flux, macro-river basin discharge, satellite land cover, and published scientific studies.',
      retention: 'Permanent archival',
      access: 'All authenticated & anonymous users'
    },
    {
      tier: 'Tier 2: Internal Operational Information',
      color: 'text-blue-400 border-blue-900/50 bg-blue-950/20',
      desc: 'Ingestion pipeline worker latency, API rate-limit logs, database health metrics, and automated cluster diagnostic traces.',
      retention: '90 days rolling',
      access: 'Platform administrators & operators'
    },
    {
      tier: 'Tier 3: Restricted Institutional Information',
      color: 'text-cyan-400 border-cyan-900/50 bg-cyan-950/20',
      desc: 'Pre-publication embargoed scientific surveys, sovereign ministry water intake volumes, and accredited institutional sharing.',
      retention: 'Custody agreement terms (1–5 years)',
      access: 'Accredited researchers & institutional custodians'
    },
    {
      tier: 'Tier 4: Sensitive Personal Information',
      color: 'text-amber-400 border-amber-900/50 bg-amber-950/20',
      desc: 'Community surveyor phone numbers, household WASH survey coordinates, and indigenous territory steward identities.',
      retention: 'Purpose limited (max 180 days, pseudonymised)',
      access: 'Data Protection Officer & verified coordinators only'
    },
    {
      tier: 'Tier 5: Highly Restricted Information',
      color: 'text-rose-400 border-rose-900/50 bg-rose-950/20',
      desc: 'Critical water reservoir structural stress telemetry, cryptographic private keys, security credentials, and API signing secrets.',
      retention: 'Encrypted at rest with HSM, zero client exposure',
      access: 'Hardware Security Module & System Security Officers'
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs uppercase tracking-wider text-cyan-400 font-semibold">
            IKOSA Platform · Segment 04
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Privacy & Data Governance
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Shared governance infrastructure protecting individuals, institutions, and sensitive ecosystems.
            IKOSA is designed from first principles with zero surveillance capabilities, purpose limitation,
            and federated custody.
          </p>
        </div>
      </div>

      {/* Anti-Surveillance Guarantee */}
      <div className="border border-rose-900/60 bg-rose-950/20 rounded-xl p-5 space-y-2">
        <div className="flex items-center gap-2 text-rose-400 text-xs font-semibold uppercase tracking-wider">
          <ShieldAlert className="w-4 h-4" />
          <span>Strict Anti-Surveillance & Purpose Limitation Mandate</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          IKOSA does not collect personally identifiable information without lawful basis and explicit consent.
          Biometric data, commercial tracking cookies, behavioral surveillance, and credit scoring integrations are strictly prohibited.
          Where data can remain with local institutional custodians, federated aggregated querying is mandated.
        </p>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1 bg-slate-900 border border-slate-800 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('classification')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeTab === 'classification' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>5-Tier Classification</span>
        </button>
        <button
          onClick={() => setActiveTab('permissions')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeTab === 'permissions' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>Least-Privilege Roles</span>
        </button>
        <button
          onClick={() => setActiveTab('pia')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeTab === 'pia' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Privacy Impact Assessments (PIA)</span>
        </button>
        <button
          onClick={() => setActiveTab('data_rights')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeTab === 'data_rights' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Key className="w-3.5 h-3.5" />
          <span>Individual Data Rights</span>
        </button>
        <button
          onClick={() => setActiveTab('audit_logs')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeTab === 'audit_logs' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          <span>Governance Audit Ledger</span>
        </button>
      </div>

      {/* SUB-TAB 1: 5-TIER DATA CLASSIFICATION */}
      {activeTab === 'classification' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3">
            {CLASSIFICATION_TIERS.map((tier, idx) => (
              <div key={idx} className={`border rounded-xl p-5 space-y-2 ${tier.color}`}>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{tier.tier}</span>
                  <span className="font-mono text-[11px] text-slate-300">Retention: {tier.retention}</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">{tier.desc}</p>
                <div className="text-[11px] text-slate-400 pt-1 font-mono">
                  Allowed Access: {tier.access}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: LEAST-PRIVILEGE ROLES */}
      {activeTab === 'permissions' && (
        <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h2 className="text-base font-semibold text-white">Active Session Role Simulator</h2>
              <p className="text-xs text-slate-400">
                Backend permission enforcement tests whether the active user role can access given data tiers.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400 font-medium">Simulate Role:</span>
              <select
                value={currentRole}
                onChange={(e) => onChangeRole(e.target.value as UserRole)}
                className="bg-slate-950 border border-slate-800 text-cyan-300 rounded px-2.5 py-1.5 font-semibold focus:outline-none focus:border-cyan-500"
              >
                <option value="public_observer">Public Observer</option>
                <option value="community_participant">Community Participant</option>
                <option value="scientific_researcher">Scientific Researcher</option>
                <option value="institutional_custodian">Institutional Custodian</option>
                <option value="government_auditor">Government Auditor</option>
                <option value="data_protection_officer">Data Protection Officer</option>
                <option value="platform_administrator">Platform Administrator</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Least-Privilege Resource Access Matrix
            </h3>
            <div className="border border-slate-800 rounded-lg overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-2.5 px-3">Resource Target</th>
                    <th className="py-2.5 px-3">Sensitivity Tier</th>
                    <th className="py-2.5 px-3">Purpose Limitation Requirement</th>
                    <th className="py-2.5 px-3 text-right">Access for Current Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  <tr>
                    <td className="py-2.5 px-3 font-sans font-medium text-slate-200">Global Freshwater Abstraction Telemetry</td>
                    <td className="py-2.5 px-3 text-emerald-400">Tier 1: Public</td>
                    <td className="py-2.5 px-3 text-slate-400 font-sans">Open planetary environmental observation</td>
                    <td className="py-2.5 px-3 text-right text-emerald-400 font-bold">ALLOWED</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-sans font-medium text-slate-200">Embargoed Hydrological Research Models</td>
                    <td className="py-2.5 px-3 text-cyan-400">Tier 3: Restricted Inst.</td>
                    <td className="py-2.5 px-3 text-slate-400 font-sans">Peer-reviewed academic research only</td>
                    <td className="py-2.5 px-3 text-right">
                      {['scientific_researcher', 'institutional_custodian', 'platform_administrator'].includes(currentRole) ? (
                        <span className="text-emerald-400 font-bold">ALLOWED</span>
                      ) : (
                        <span className="text-rose-400 font-bold">DENIED (Role Lacks Privilege)</span>
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-sans font-medium text-slate-200">Community Water Kiosk Household Contact Logs</td>
                    <td className="py-2.5 px-3 text-amber-400">Tier 4: Sensitive Personal</td>
                    <td className="py-2.5 px-3 text-slate-400 font-sans">Emergency infrastructure service outage outreach</td>
                    <td className="py-2.5 px-3 text-right">
                      {['data_protection_officer'].includes(currentRole) ? (
                        <span className="text-emerald-400 font-bold">ALLOWED (Audited)</span>
                      ) : (
                        <span className="text-rose-400 font-bold">DENIED (Strict Privacy Barrier)</span>
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-sans font-medium text-slate-200">Critical Dam Structural Failure Sensor Keys</td>
                    <td className="py-2.5 px-3 text-rose-400">Tier 5: Highly Restricted</td>
                    <td className="py-2.5 px-3 text-slate-400 font-sans">Emergency civil protection authority dispatch</td>
                    <td className="py-2.5 px-3 text-right">
                      <span className="text-rose-400 font-bold">LOCKED TO HSM ENCLAVE</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: PRIVACY IMPACT ASSESSMENTS (PIA) */}
      {activeTab === 'pia' && (
        <div className="space-y-4">
          {BENCHMARK_PRIVACY_IMPACT_ASSESSMENTS.map((pia) => (
            <div key={pia.id} className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
              <div className="flex items-start justify-between pb-3 border-b border-slate-800">
                <div>
                  <div className="text-xs text-cyan-400 font-mono uppercase">Privacy Impact Assessment #{pia.id}</div>
                  <h3 className="text-base font-bold text-white mt-0.5">{pia.initiativeName}</h3>
                </div>
                <span className="font-mono text-xs text-emerald-400 font-bold">
                  HUMAN REVIEW: APPROVED
                </span>
              </div>

              <div className="text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-slate-200">Declared Purpose:</span>
                <p className="text-slate-400 text-[11px] leading-relaxed">{pia.purpose}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Data Sensitivity</span>
                  <span className="text-amber-400 capitalize">{pia.dataSensitivity.replace('_', ' ')}</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Necessity Score</span>
                  <span className="text-slate-200">{pia.necessityScore} / 5</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Proportionality</span>
                  <span className="text-slate-200">{pia.proportionalityScore} / 5</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Minimisation</span>
                  <span className="text-emerald-400 font-bold">ENFORCED</span>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <span className="font-semibold text-slate-300">Audited Risk Mitigations:</span>
                <ul className="list-disc list-inside text-slate-400 space-y-1 text-[11px]">
                  {pia.riskMitigations.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-950 p-3 rounded text-xs text-slate-400 italic">
                "{pia.reviewerNotes}" — {pia.reviewDate}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUB-TAB 4: INDIVIDUAL DATA RIGHTS */}
      {activeTab === 'data_rights' && (
        <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h2 className="text-base font-semibold text-white">Jurisdiction-Aware Data Rights Requests</h2>
              <p className="text-xs text-slate-400">
                Workflows for Right to Erasure, Data Access, Correction, and Consent Portability.
              </p>
            </div>
            <span className="text-xs font-mono text-cyan-400">GDPR · Kenya DPA · LGPD · PIPEDA</span>
          </div>

          <div className="space-y-3">
            {BENCHMARK_DATA_RIGHTS_REQUESTS.map((req) => (
              <div key={req.id} className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-cyan-400">{req.id}</span>
                    <span className="font-sans font-semibold text-white capitalize">{req.requestType} Request</span>
                  </div>
                  <span className={`font-mono text-[11px] font-bold ${req.status === 'fulfilled' ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {req.status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px] text-slate-400">
                  <div>Subject Hash: {req.subjectIdentifier}</div>
                  <div>Jurisdiction: {req.jurisdiction}</div>
                  <div>Audit Reference: {req.auditLogId}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 5: GOVERNANCE AUDIT LOGS */}
      {activeTab === 'audit_logs' && (
        <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h2 className="text-base font-semibold text-white">Immutable Governance Audit Ledger</h2>
              <p className="text-xs text-slate-400">
                Cryptographically verifiable audit log recording all access attempts, purpose limitation, and policy enforcement.
              </p>
            </div>
            <span className="text-xs font-mono text-emerald-400">100% LOGGED</span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {BENCHMARK_GOVERNANCE_LOGS.map((log) => (
              <div key={log.id} className={`bg-slate-950 p-3 rounded border ${log.allowed ? 'border-slate-800' : 'border-rose-900/60 bg-rose-950/10'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500">{new Date(log.timestamp).toLocaleTimeString()}</span>
                    <span className="font-bold text-cyan-400">[{log.action}]</span>
                    <span className="text-slate-300 font-sans">{log.resourceId}</span>
                  </div>
                  <span className={`font-bold text-[11px] ${log.allowed ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {log.allowed ? 'ALLOWED' : 'BLOCKED'}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 font-sans mt-1">
                  Actor: <span className="font-mono text-slate-300">{log.actorRole} ({log.actorHash})</span> · Purpose: "{log.purposeDeclared}"
                  {log.reason && <span className="text-rose-400 font-sans block mt-0.5">Alert: {log.reason}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
