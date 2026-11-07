/**
 * IKOSA — Segment 15: Predictive Intelligence View
 * 
 * Scientifically grounded forecasting framework, model registry, baseline comparisons,
 * prediction intervals (80% & 95%), error metrics (MAE/RMSE/R²), and sample sufficiency checks.
 * 
 * Invariants:
 * - Refuses forecasting when sample size n < minimum observations (zero manufactured data)
 * - Demands baseline comparisons (naive persistence / drift) before complex assertions
 * - Preserves uncertainty with 80% and 95% confidence and prediction intervals
 * - Tracks data drift and outputs cryptographic provenance hash
 */

import React, { useState } from 'react';
import {
  LineChart,
  BarChart3,
  TrendingUp,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  Play,
  RotateCcw,
  Sparkles,
  Info,
  Layers,
  Database
} from 'lucide-react';
import { globalPredictiveEngine } from '../services/predictiveEngine';
import {
  BENCHMARK_PREDICTIVE_MODELS,
  BENCHMARK_HISTORICAL_TIME_SERIES
} from '../data/batch3Data';
import { ForecastResult } from '../types/batch3';

type DatasetOption = 'drought_spei_series' | 'ewaste_quarterly_series' | 'insufficient_sample_series';

export const Segment15PredictiveView: React.FC = () => {
  const [selectedModelId, setSelectedModelId] = useState<string>('mdl_drought_spei_drift');
  const [selectedDatasetKey, setSelectedDatasetKey] = useState<DatasetOption>('drought_spei_series');
  const [forecastHorizon, setForecastHorizon] = useState<number>(6);
  const [activeResult, setActiveResult] = useState<ForecastResult | null>(null);

  const models = globalPredictiveEngine.getAllModels();
  const selectedModel = globalPredictiveEngine.getModel(selectedModelId) || models[0];
  const dataset = BENCHMARK_HISTORICAL_TIME_SERIES[selectedDatasetKey];

  const handleRunForecast = () => {
    const result = globalPredictiveEngine.generateForecast({
      modelId: selectedModelId,
      timeSeriesData: dataset,
      forecastHorizonSteps: forecastHorizon,
      seasonalityPeriod: 4
    });
    setActiveResult(result);
  };

  // Run on initial render if null
  React.useEffect(() => {
    handleRunForecast();
  }, [selectedModelId, selectedDatasetKey, forecastHorizon]);

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
                CORE SYSTEM · SEGMENT 15
              </span>
              <span className="text-xs text-slate-400">Scientific Predictive Framework</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
              Predictive Intelligence & Uncertainty Quantification
            </h1>
            <p className="text-sm text-slate-400 max-w-3xl">
              Scientifically grounded analytical forecasting framework. Evaluates time-series trends,
              enforces baseline comparisons against naive models, calculates MAE/RMSE/R² metrics, and
              preserves 80% and 95% prediction intervals.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs">
            <div>
              <div className="text-slate-500 font-medium">Model Registry</div>
              <div className="text-lg font-bold text-cyan-400">{models.length} Validated</div>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <div className="text-slate-500 font-medium">Data Integrity Protocol</div>
              <div className="text-lg font-bold text-emerald-400">Zero Fabricated n</div>
            </div>
          </div>
        </div>

        {/* Interactive Model & Dataset Selector Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-slate-800/80 mt-6 pt-4 text-xs">
          <div>
            <label className="text-slate-400 block mb-1">Select Analytical Model:</label>
            <select
              value={selectedModelId}
              onChange={(e) => setSelectedModelId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 font-mono text-xs focus:outline-none"
            >
              {models.map((m) => (
                <option key={m.modelId} value={m.modelId}>
                  {m.modelName} ({m.algorithmType})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Select Historical Input Series:</label>
            <select
              value={selectedDatasetKey}
              onChange={(e) => setSelectedDatasetKey(e.target.value as DatasetOption)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 font-mono text-xs focus:outline-none"
            >
              <option value="drought_spei_series">Horn of Africa Drought SPEI (n=24 months)</option>
              <option value="ewaste_quarterly_series">Quarterly E-Waste Stream (n=8 quarters)</option>
              <option value="insufficient_sample_series">
                Insufficient Sample Test (n=3, Triggers Honest Rejection)
              </option>
            </select>
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Forecast Horizon (Steps Ahead):</label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="2"
                max="12"
                value={forecastHorizon}
                onChange={(e) => setForecastHorizon(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <span className="font-mono text-xs font-bold text-emerald-400 w-8">{forecastHorizon}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Model Registry Metadata Card */}
      {selectedModel && (
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <span className="text-[11px] font-mono text-emerald-400 uppercase">
                {selectedModel.pillar} · {selectedModel.supportedTask.replace(/_/g, ' ')}
              </span>
              <h3 className="font-semibold text-slate-100 text-sm mt-0.5">{selectedModel.modelName}</h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                v{selectedModel.version}
              </span>
              <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded">
                {selectedModel.validationStatus}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-center">
            <div>
              <div className="text-slate-500 text-[10px]">Algorithm</div>
              <div className="text-slate-200 font-bold">{selectedModel.algorithmType}</div>
            </div>
            <div>
              <div className="text-slate-500 text-[10px]">Target Variable</div>
              <div className="text-cyan-400 font-bold">{selectedModel.targetVariable}</div>
            </div>
            <div>
              <div className="text-slate-500 text-[10px]">Min. Sample Size</div>
              <div className="text-amber-400 font-bold">n ≥ {selectedModel.minimumObservationsRequired}</div>
            </div>
            <div>
              <div className="text-slate-500 text-[10px]">Current Input</div>
              <div className="text-slate-200 font-bold">n = {dataset.length}</div>
            </div>
          </div>

          <div className="text-xs text-slate-400 space-y-1">
            <div className="font-medium text-slate-300">Documented Limitations & Assumptions:</div>
            <ul className="list-disc list-inside text-[11px] text-slate-400 space-y-0.5">
              {selectedModel.knownLimitationsAndAssumptions.map((lim, idx) => (
                <li key={idx}>{lim}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* FORECAST OUTPUT & UNCERTAINTY VISUALIZER */}
      {activeResult && activeResult.status === 'rejected_insufficient_sample' ? (
        /* REJECTION ALERT CARD */
        <div className="bg-rose-950/30 border border-rose-800 rounded-xl p-6 space-y-3">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-rose-200 text-sm">Forecasting Refused: Sample Size Insufficient</h3>
              <p className="text-xs text-rose-300 mt-1 leading-relaxed">
                {activeResult.rejectionReason}
              </p>
              <div className="mt-3 p-3 bg-slate-950 rounded-lg border border-rose-900/60 font-mono text-xs text-slate-300 space-y-1">
                <div>Execution Status: {activeResult.status}</div>
                <div>Caveat Note: {activeResult.caveatNotes}</div>
                <div className="text-[11px] text-slate-500">
                  Cryptographic Provenance Hash: {activeResult.provenanceHash}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : activeResult && activeResult.status === 'completed_valid' ? (
        /* VALID FORECAST RESULTS CARD */
        <div className="space-y-6">
          {/* Summary KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-500 font-medium">Mean Absolute Error (MAE)</div>
              <div className="text-xl font-bold font-mono text-slate-100 mt-1">
                {activeResult.evaluationMetrics.meanAbsoluteError ?? 'N/A'}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5 font-mono">In-sample residual</div>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-500 font-medium">Root Mean Sq. Error (RMSE)</div>
              <div className="text-xl font-bold font-mono text-cyan-400 mt-1">
                {activeResult.evaluationMetrics.rootMeanSquaredError ?? 'N/A'}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5 font-mono">Penalises large outliers</div>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-500 font-medium">Coefficient of Determ. (R²)</div>
              <div className="text-xl font-bold font-mono text-emerald-400 mt-1">
                {activeResult.evaluationMetrics.rSquared !== undefined
                  ? `${Math.round(activeResult.evaluationMetrics.rSquared * 100)}%`
                  : 'N/A'}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5 font-mono">Explained variance</div>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-500 font-medium">Baseline MSE Delta</div>
              <div className="text-xl font-bold font-mono text-emerald-400 mt-1">
                +{activeResult.baselineComparison.modelMseImprovementPercent}%
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5 font-mono">vs Naive persistence</div>
            </div>
          </div>

          {/* Forecast Series Table with 80% & 95% Prediction Intervals */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
                <LineChart className="w-4 h-4 text-emerald-400" />
                Projected Horizon Steps with Expanding Prediction Intervals
              </h4>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-emerald-400">Point Estimate</span>
                <span className="text-slate-600">·</span>
                <span className="text-cyan-400">80% Interval</span>
                <span className="text-slate-600">·</span>
                <span className="text-purple-400">95% Interval</span>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-800 rounded-lg bg-slate-950">
              <table className="w-full text-left text-xs font-mono text-slate-300">
                <thead className="bg-slate-900/80 border-b border-slate-800 text-[11px] text-slate-400 uppercase">
                  <tr>
                    <th className="p-3">Horizon Step</th>
                    <th className="p-3 text-emerald-400">Point Estimate</th>
                    <th className="p-3 text-cyan-400">80% Lower Bound</th>
                    <th className="p-3 text-cyan-400">80% Upper Bound</th>
                    <th className="p-3 text-purple-400">95% Lower Bound</th>
                    <th className="p-3 text-purple-400">95% Upper Bound</th>
                    <th className="p-3">Band Width (±σ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {activeResult.forecastSeries.map((pt) => (
                    <tr key={pt.stepIndex} className="hover:bg-slate-800/30">
                      <td className="p-3 font-semibold text-slate-200">{pt.projectedPeriod}</td>
                      <td className="p-3 font-bold text-emerald-400">{pt.pointEstimate}</td>
                      <td className="p-3 text-cyan-400">{pt.lowerConfidenceBound80}</td>
                      <td className="p-3 text-cyan-400">{pt.upperConfidenceBound80}</td>
                      <td className="p-3 text-purple-400">{pt.lowerPredictionBound95}</td>
                      <td className="p-3 text-purple-400">{pt.upperPredictionBound95}</td>
                      <td className="p-3 text-slate-400">±{(pt.uncertaintyBandWidth / 2).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Model Provenance & Drift Footnote */}
            <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-medium">Data Drift Diagnostic:</span>
                <span
                  className={
                    activeResult.dataDriftDetected ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'
                  }
                >
                  {activeResult.dataDriftDetected ? 'Drift Flagged (p < 0.05)' : 'Stationary Distribution'}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 font-mono truncate">
                Provenance Hash: {activeResult.provenanceHash}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
