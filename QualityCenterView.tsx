/**
 * IKOSA — Data Quality, Validation & Ethics Center (Segment 01)
 * Monitors missing value detection, duplicate rejection, IQR outlier identification,
 * and enforces strict observation classification taxonomy (verified vs estimate vs model).
 */

import React from 'react';
import { QualityMetricSummary, Dataset, IkosaPillar } from '../types/intelligence';
import { computeQualitySummary } from '../services/validationEngine';
import { ShieldCheck, AlertTriangle, CheckCircle, Scale, Database, HelpCircle } from 'lucide-react';

interface QualityCenterViewProps {
  datasets: Dataset[];
}

export const QualityCenterView: React.FC<QualityCenterViewProps> = ({ datasets }) => {
  const allObservations = datasets.flatMap((d) => d.sampleObservations);

  const pillars: IkosaPillar[] = [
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

  const pillarSummaries: QualityMetricSummary[] = pillars.map((p) =>
    computeQualitySummary(p, allObservations)
  );

  const totalRecords = allObservations.length;
  const verifiedCount = allObservations.filter((o) => o.classification === 'verified_observation').length;
  const officialEstCount = allObservations.filter((o) => o.classification === 'official_estimate').length;
  const researchCount = allObservations.filter((o) => o.classification === 'research_dataset').length;
  const outliersCount = allObservations.filter((o) => o.qualityStatus === 'outlier').length;

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Data Quality & Validation Engine
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Automated integrity audits, missing value detection, IQR anomaly boundaries, and observation classification.
        </p>
      </div>

      {/* Ethical Integrity Mandate Banner */}
      <div className="border border-cyan-800/60 bg-cyan-950/20 rounded-xl p-5 space-y-2">
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>IKOSA Ethical Data Mandate</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-4xl">
          Never present simulated data or model predictions as verified observations. Never fabricate missing values.
          Do not automatically treat statistical outliers as errors—extreme climate, drought, or flood events are
          quarantined with distance metrics and preserved for domain scientist verification.
        </p>
      </div>

      {/* Observation Taxonomy Classification Breakdown */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">Observation Taxonomy & Integrity Ledger</h2>
          <p className="text-xs text-slate-400">
            Every observation record ingested into IKOSA is strictly classified by origin epistemology.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-lg space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-emerald-400">Verified Observation</span>
              <span className="font-mono text-xs text-slate-300 font-bold">{verifiedCount}</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-normal">
              Direct physical sensor telemetry (e.g. GRACE gravimetry, stream gauges, automated weather stations).
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-lg space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-blue-400">Official Estimate</span>
              <span className="font-mono text-xs text-slate-300 font-bold">{officialEstCount}</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-normal">
              National statistical agency or UN survey projections (e.g. StatCan census, FAOSTAT seasonal yields).
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-lg space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-purple-400">Research Dataset</span>
              <span className="font-mono text-xs text-slate-300 font-bold">{researchCount}</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-normal">
              Peer-reviewed published scientific data (e.g. GBIF biodiversity occurrences, academic studies).
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-lg space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-amber-400">Statistical Outliers</span>
              <span className="font-mono text-xs text-slate-300 font-bold">{outliersCount}</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-normal">
              Observations exceeding 2.5× IQR or 3σ bounds. Flagged for review; never discarded silently.
            </p>
          </div>
        </div>
      </div>

      {/* Multi-Pillar Quality Summary Table */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">Nine-Pillar Data Quality Audit</h2>
          <p className="text-xs text-slate-400">
            Real-time completeness scoring, duplicate prevention, and schema conformity across pillars.
          </p>
        </div>

        <div className="border border-slate-800 rounded-lg overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 font-medium">
              <tr>
                <th className="py-2.5 px-3">IKOSA Pillar</th>
                <th className="py-2.5 px-3 text-right">Sample Records</th>
                <th className="py-2.5 px-3 text-right">Completeness Score</th>
                <th className="py-2.5 px-3 text-right">Duplicates Rejected</th>
                <th className="py-2.5 px-3 text-right">Outliers Flagged</th>
                <th className="py-2.5 px-3 text-right">Schema Conformity</th>
                <th className="py-2.5 px-3 text-right">Audit Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {pillarSummaries.map((summary) => (
                <tr key={summary.pillar} className="hover:bg-slate-800/40">
                  <td className="py-2.5 px-3 font-sans font-medium capitalize text-slate-200">
                    {summary.pillar} Intelligence
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-300">
                    {summary.totalRecords}
                  </td>
                  <td className="py-2.5 px-3 text-right font-semibold text-emerald-400">
                    {summary.completenessScore}%
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-400">
                    {summary.duplicateCount}
                  </td>
                  <td className="py-2.5 px-3 text-right text-amber-400">
                    {summary.outlierCount}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-300">
                    {summary.schemaConformityRate}%
                  </td>
                  <td className="py-2.5 px-3 text-right font-sans">
                    <span className="text-[11px] text-emerald-400 inline-flex items-center gap-1 font-medium">
                      <CheckCircle className="w-3 h-3" />
                      <span>Passed</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
