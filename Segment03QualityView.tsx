/**
 * IKOSA — Segment 03: Data Quality & Scientific Integrity View
 * 
 * 14-Point Data Quality Engine, 7-Tier Evidence Classification,
 * 9-Stage Validation Gatekeeper Workflow, Reproducibility Ledger,
 * and Mathematical Uncertainty Modeling.
 */

import React, { useState } from 'react';
import {
  BENCHMARK_VALIDATION_WORKFLOW,
  BENCHMARK_REPRODUCIBILITY_RECORDS,
  BENCHMARK_UNCERTAINTY_MODELS
} from '../data/batch1Data';
import { ScientificValidationStep, ScientificReproducibilityRecord } from '../types/batch1';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  Scale,
  Activity,
  History,
  Lock,
  ArrowRight,
  HelpCircle,
  Hash
} from 'lucide-react';

export const Segment03QualityView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'workflow' | 'reproducibility' | 'uncertainty' | 'classification'>('workflow');

  const QUALITY_ENGINE_CHECKS = [
    { name: '1. Missing-Value Detection', status: 'active', desc: 'Identifies null, NaN, and blank fields; strictly prevents automated value fabrication.' },
    { name: '2. Duplicate Elimination', status: 'active', desc: 'Detects duplicate records across composite spatial-temporal-source keys.' },
    { name: '3. IQR Outlier Quarantine', status: 'active', desc: 'Flags records deviating beyond 2.5× IQR; preserves extreme climate/flood events for review.' },
    { name: '4. Schema Validation', status: 'active', desc: 'Enforces strict TypeScript / Zod types and required metadata contracts.' },
    { name: '5. SI Unit Consistency', status: 'active', desc: 'Validates dimensional units against the international System of Units (SI).' },
    { name: '6. Geographic Boundary Sanity', status: 'active', desc: 'Ensures latitude [-90, +90] and longitude [-180, +180] sit within sovereign territory.' },
    { name: '7. Temporal Consistency', status: 'active', desc: 'Verifies chronological monotonicity, prevents future clock skew, and standardises to UTC.' },
    { name: '8. Source Reliability Scoring', status: 'active', desc: 'Grades source provenance from Tier A (Intergovernmental) to Tier E (Audited Community).' },
    { name: '9. Dataset Completeness Score', status: 'active', desc: 'Computes completeness quotients across expected temporal sampling windows.' },
    { name: '10. Data Freshness Auditing', status: 'active', desc: 'Monitors time elapsed since last successful retrieval against cadence agreements.' },
    { name: '11. Sampling Metadata Tracking', status: 'active', desc: 'Captures cluster sampling, in-situ continuous gauging, and satellite swath configurations.' },
    { name: '12. Methodology Documentation', status: 'active', desc: 'Preserves laboratory assay standards and limnological sensor calibration records.' },
    { name: '13. Composite Quality Grading', status: 'active', desc: 'Calculates overall 0–100 confidence indices based on multi-check penalties.' },
    { name: '14. Automated Validation Reporting', status: 'active', desc: 'Generates auditable validation certificates dispatched to analytical consumers.' }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs uppercase tracking-wider text-cyan-400 font-semibold">
            IKOSA Platform · Segment 03
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Data Quality & Scientific Integrity
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            A shared scientific validation and reproducibility framework protecting every IKOSA pillar.
            Evaluates whether information is sufficiently reliable, statistically sound, and verifiable
            for planetary impact decisions.
          </p>
        </div>
      </div>

      {/* Ethical Integrity Rules Callout */}
      <div className="border border-cyan-900/60 bg-cyan-950/20 rounded-xl p-5 space-y-2">
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Non-Negotiable Scientific Integrity Constitution</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-300">
          <div>
            <span className="font-semibold text-white">1. Zero Measurement Fabrication:</span> Never invent missing readings or interpolate unobserved values without explicit statistical caveat.
          </div>
          <div>
            <span className="font-semibold text-white">2. Simulation Isolation:</span> Model forecasts and scenario simulations are strictly separated from ground-truth verified observations.
          </div>
          <div>
            <span className="font-semibold text-white">3. Non-Destructive Outlier Handling:</span> Extreme measurements are never silently erased; flood peaks and droughts are preserved for science review.
          </div>
          <div>
            <span className="font-semibold text-white">4. Transparent Limitations:</span> Every analytical dataset must declare its sampling limitations, missing-data penalties, and error intervals.
          </div>
        </div>
      </div>

      {/* Sub-tab Navigation */}
      <div className="flex flex-wrap items-center gap-2 p-1 bg-slate-900 border border-slate-800 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('workflow')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeTab === 'workflow' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>9-Stage Validation Workflow</span>
        </button>
        <button
          onClick={() => setActiveTab('classification')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeTab === 'classification' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Scale className="w-3.5 h-3.5" />
          <span>7-Tier Evidence Classification</span>
        </button>
        <button
          onClick={() => setActiveTab('reproducibility')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeTab === 'reproducibility' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Hash className="w-3.5 h-3.5" />
          <span>Scientific Reproducibility</span>
        </button>
        <button
          onClick={() => setActiveTab('uncertainty')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            activeTab === 'uncertainty' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Uncertainty & Confidence Models</span>
        </button>
      </div>

      {/* SUB-TAB 1: 9-STAGE VALIDATION WORKFLOW */}
      {activeTab === 'workflow' && (
        <div className="space-y-6">
          <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-white">Sequential Scientific Gatekeeper Pipeline</h2>
              <p className="text-xs text-slate-400">
                Data transitions through 9 distinct gates before receiving authorization for analytical integration.
              </p>
            </div>

            <div className="space-y-3">
              {BENCHMARK_VALIDATION_WORKFLOW.map((step, idx) => (
                <div
                  key={step.stage}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded bg-slate-900 border border-slate-800 flex items-center justify-center font-mono font-bold text-cyan-400 text-[11px] shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-200 font-mono">{step.stage}</span>
                        <span className="text-[10px] text-emerald-400 font-semibold font-mono">
                          {step.score}% PASS
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px] mt-0.5">{step.notes}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0 font-mono text-[10px] text-slate-500">
                    <div>{step.evaluatedBy}</div>
                    <div>{new Date(step.timestamp).toLocaleTimeString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 14-Point Engine Roster */}
          <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-6 space-y-4">
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
              14-Point Automated Data Quality Engine Architecture
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {QUALITY_ENGINE_CHECKS.map((check, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-800/80 p-3 rounded-lg space-y-1 text-xs">
                  <div className="flex items-center justify-between font-semibold text-slate-200">
                    <span>{check.name}</span>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold">OPERATIONAL</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-normal">{check.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: EVIDENCE CLASSIFICATION */}
      {activeTab === 'classification' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-emerald-400">1. Verified Observation</span>
              <span className="font-mono text-[10px] text-slate-400">Direct Telemetry</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Measurements taken directly by calibrated physical instrumentation (stream gauges, gravimetric satellites, automated weather stations, in-situ water probes). Never interpolated.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-blue-400">2. Official Estimate</span>
              <span className="font-mono text-[10px] text-slate-400">National Statistical Bureau</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Official governmental census figures, sovereign economic-environmental accounts, and UN survey estimates (e.g. FAOSTAT, StatCan, Destatis).
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-purple-400">3. Research Dataset</span>
              <span className="font-mono text-[10px] text-slate-400">Peer-Reviewed Publication</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Datasets published by accredited universities or scientific research consortia with explicit peer-reviewed methodology and DOI attribution.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-cyan-400">4. Community-Submitted Report</span>
              <span className="font-mono text-[10px] text-slate-400">Citizen Science</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Audited observations submitted by local communities, indigenous water custodians, or trained volunteer networks with photographic verification.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-amber-400">5. Model-Generated Prediction</span>
              <span className="font-mono text-[10px] text-slate-400">Predictive Simulation</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Outputs generated by numerical hydrodynamic or climatological predictive models. Clearly tagged so users know they are projections, not historic reality.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-rose-400">6. Simulated Scenario</span>
              <span className="font-mono text-[10px] text-slate-400">Stress Test Sandbox</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Synthetic policy stress test data (e.g. 50-year drought scenario). Strictly quarantined from operational baseline metrics.
            </p>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: SCIENTIFIC REPRODUCIBILITY */}
      {activeTab === 'reproducibility' && (
        <div className="space-y-4">
          {BENCHMARK_REPRODUCIBILITY_RECORDS.map((rec) => (
            <div key={rec.experimentId} className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
              <div className="flex items-start justify-between pb-3 border-b border-slate-800">
                <div>
                  <div className="text-xs text-cyan-400 font-mono uppercase">Reproducibility Package</div>
                  <h3 className="text-base font-bold text-white mt-0.5">{rec.experimentId}</h3>
                </div>
                <div className="text-right font-mono text-xs text-emerald-400 font-bold">
                  REPRODUCIBLE: YES
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Dataset Version</span>
                  <span className="text-slate-200">{rec.datasetVersion}</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Source Version</span>
                  <span className="text-slate-200">{rec.sourceVersion}</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Temporal Scope</span>
                  <span className="text-slate-200">{rec.temporalScope}</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Transformations</span>
                  <span className="text-slate-200">{rec.transformationStepsCount} Steps</span>
                </div>
              </div>

              <div className="bg-slate-950 p-3 rounded font-mono text-xs text-slate-300">
                <span className="text-slate-500 block text-[10px]">Deterministic Reproducibility Hash:</span>
                <span className="text-cyan-300 break-all">{rec.reproducibilityHash}</span>
              </div>

              <div className="space-y-1 text-xs">
                <span className="font-semibold text-slate-300">Declared Limitations & Modeling Assumptions:</span>
                <ul className="list-disc list-inside text-slate-400 space-y-1">
                  {rec.limitationsAndAssumptions.map((lim, i) => (
                    <li key={i}>{lim}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUB-TAB 4: UNCERTAINTY MANAGEMENT */}
      {activeTab === 'uncertainty' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(BENCHMARK_UNCERTAINTY_MODELS).map(([key, model]) => (
            <div key={key} className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 className="text-sm font-bold text-white capitalize">{key.replace('_', ' ')} Uncertainty Model</h3>
                <span className="text-xs font-mono text-cyan-400 font-semibold">{model.pValOrStandardError}</span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="bg-slate-950 p-2 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-500 block">Measurement</span>
                  <span className="text-slate-200 font-bold">±{model.measurementUncertaintyPercent}%</span>
                </div>
                <div className="bg-slate-950 p-2 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-500 block">Sampling</span>
                  <span className="text-slate-200 font-bold">±{model.samplingUncertaintyPercent}%</span>
                </div>
                <div className="bg-slate-950 p-2 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-500 block">Missing Data</span>
                  <span className="text-slate-200 font-bold">-{model.missingDataPenalty}%</span>
                </div>
              </div>

              <div className="text-xs text-slate-300 space-y-1">
                <span className="text-slate-400 font-semibold">Methodological Justification:</span>
                <p className="text-slate-400 text-[11px] leading-relaxed">{model.methodologyDescription}</p>
              </div>

              <div className="bg-slate-950 p-2.5 rounded font-mono text-[11px] text-emerald-400 flex items-center justify-between">
                <span>95% Confidence Interval:</span>
                <span className="font-bold">[{model.modelConfidenceInterval95[0].toLocaleString()}, {model.modelConfidenceInterval95[1].toLocaleString()}]</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
