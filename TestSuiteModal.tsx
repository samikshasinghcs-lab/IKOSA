/**
 * IKOSA — Automated Test Suite Runner (Segment 01)
 * Interactive UI test harness executing unit assertions, SI math validations,
 * multi-continent schema checks, and cryptographic provenance verification.
 */

import React, { useState } from 'react';
import { runAutomatedTestSuite, TestSuiteReport } from '../services/testSuite';
import { Terminal, CheckCircle2, XCircle, Play, RefreshCw, Clock, Layers } from 'lucide-react';

interface TestSuiteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReportUpdated?: (passRate: number) => void;
}

export const TestSuiteModal: React.FC<TestSuiteModalProps> = ({
  isOpen,
  onClose,
  onReportUpdated,
}) => {
  const [report, setReport] = useState<TestSuiteReport>(() => runAutomatedTestSuite());
  const [isRunning, setIsRunning] = useState(false);

  if (!isOpen) return null;

  const handleRunAll = () => {
    setIsRunning(true);
    setTimeout(() => {
      const newReport = runAutomatedTestSuite();
      setReport(newReport);
      setIsRunning(false);
      if (onReportUpdated) {
        const passRate = Math.round((newReport.passedTests / newReport.totalTests) * 100);
        onReportUpdated(passRate);
      }
    }, 400);
  };

  const passRate = Math.round((report.passedTests / report.totalTests) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-4xl w-full max-h-[92vh] overflow-y-auto p-6 space-y-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-cyan-400 font-semibold uppercase tracking-wider">
              <Terminal className="w-4 h-4" />
              <span>IKOSA Segment 01 Automated Test Suite</span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1">
              Automated Integrity & Architecture Verification
            </h2>
            <div className="text-xs text-slate-400">
              Validating SI conversions, multi-continent administrative hierarchies, and cryptographic lineage.
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 text-lg font-mono p-1"
          >
            ✕
          </button>
        </div>

        {/* Summary Metric Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
            <span className="text-slate-500 block text-[10px] uppercase">Test Results</span>
            <span className="text-lg font-bold text-emerald-400">
              {report.passedTests} / {report.totalTests} Passed
            </span>
          </div>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
            <span className="text-slate-500 block text-[10px] uppercase">Pass Rate</span>
            <span className="text-lg font-bold text-cyan-300">{passRate}%</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
            <span className="text-slate-500 block text-[10px] uppercase">Execution Duration</span>
            <span className="text-lg font-bold text-slate-200">{report.totalDurationMs} ms</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
            <span className="text-slate-500 block text-[10px] uppercase">Global Assertion Count</span>
            <span className="text-lg font-bold text-slate-200">
              {report.results.reduce((a, b) => a + b.assertionCount, 0)} Verified
            </span>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs text-slate-400 font-mono">
            Last Executed: {new Date(report.timestamp).toLocaleTimeString()}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRunAll}
              disabled={isRunning}
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 rounded-lg transition-colors"
            >
              {isRunning ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Running Test Assertions...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Rerun All Tests</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Detailed Test Results List */}
        <div className="space-y-3">
          {report.results.map((test) => (
            <div
              key={test.id}
              className={`p-4 rounded-lg border text-xs space-y-1.5 transition-colors ${
                test.passed
                  ? 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  : 'bg-rose-950/20 border-rose-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {test.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                  <span className="font-semibold text-slate-200 text-sm font-sans">{test.name}</span>
                </div>

                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="text-slate-500">{test.assertionCount} assertions</span>
                  <span className="text-slate-400">{test.durationMs}ms</span>
                  <span
                    className={`font-semibold ${
                      test.passed ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {test.passed ? 'PASSED' : 'FAILED'}
                  </span>
                </div>
              </div>

              <div className="text-slate-400 text-xs pl-6 font-sans leading-relaxed">
                {test.details}
              </div>

              {test.error && (
                <div className="text-rose-400 text-xs font-mono pl-6 bg-rose-950/40 p-2 rounded mt-1">
                  Error: {test.error}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors"
          >
            Close Runner
          </button>
        </div>
      </div>
    </div>
  );
};
