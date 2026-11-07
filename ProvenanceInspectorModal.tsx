/**
 * IKOSA — Provenance Inspector Modal (Segment 01)
 * Visualizes the complete cryptographic lineage DAG and transformation history
 * for any single observation point.
 */

import React from 'react';
import { StandardisedObservation } from '../types/intelligence';
import { ShieldCheck, Hash, ArrowDown, ExternalLink, Copy, Check } from 'lucide-react';

interface ProvenanceInspectorModalProps {
  observation: StandardisedObservation | null;
  onClose: () => void;
}

export const ProvenanceInspectorModal: React.FC<ProvenanceInspectorModalProps> = ({
  observation,
  onClose
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!observation) return null;

  const prov = observation.provenance;

  const handleCopyHash = () => {
    navigator.clipboard.writeText(prov.lineageHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 space-y-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-cyan-400 font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Immutable Data Provenance & Lineage Trace</span>
            </div>
            <h2 className="text-lg font-bold text-white mt-1">
              Observation Trace · {observation.dimension}
            </h2>
            <div className="text-xs text-slate-400">
              Recorded from {prov.sourceName} · {observation.geographicHierarchy.countryName || observation.geographicHierarchy.countryCode}
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 text-lg font-mono p-1"
          >
            ✕
          </button>
        </div>

        {/* Cryptographic SHA-256 Hash Seal */}
        <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium">Lineage SHA-256 Fingerprint:</span>
            <button
              onClick={handleCopyHash}
              className="flex items-center gap-1 text-[11px] text-cyan-400 hover:text-cyan-300 font-mono transition-colors"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy Hash'}</span>
            </button>
          </div>
          <div className="font-mono text-xs sm:text-sm text-cyan-300 break-all select-all font-semibold">
            {prov.lineageHash}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            Deterministic cryptographic signature verifying dataset, timestamp, geography, and raw payload integrity.
          </div>
        </div>

        {/* Dual Value Comparison Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg space-y-1">
            <span className="text-slate-500 text-xs font-mono block">Original Raw Measurement</span>
            <div className="text-xl font-bold text-slate-200 font-mono">
              {typeof observation.originalValue === 'number'
                ? observation.originalValue.toLocaleString()
                : observation.originalValue}{' '}
              <span className="text-sm font-normal text-slate-400">{observation.originalUnit}</span>
            </div>
            <span className="text-[11px] text-slate-400 block">
              Direct telemetry from source custodian without alteration.
            </span>
          </div>

          <div className="bg-slate-950 border border-cyan-900/60 p-4 rounded-lg space-y-1">
            <span className="text-cyan-400 text-xs font-mono block">Standardised SI Canonical Value</span>
            <div className="text-xl font-bold text-cyan-300 font-mono">
              {observation.standardisedValue.toLocaleString()}{' '}
              <span className="text-sm font-normal text-cyan-400">{observation.standardisedUnit}</span>
            </div>
            <span className="text-[11px] text-slate-400 block">
              Normalised into international standard units for planetary comparison.
            </span>
          </div>
        </div>

        {/* Step-by-Step Transformation Ledger */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Sequential Transformation Audit Trail
          </h3>

          <div className="space-y-2">
            {prov.transformations.map((tx, idx) => (
              <div
                key={idx}
                className="bg-slate-950 border border-slate-800/80 rounded-lg p-3 text-xs space-y-1 font-mono"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400 font-bold">Step {idx + 1}: {tx.step}</span>
                  </div>
                  <span className="text-[10px] text-slate-500">
                    {new Date(tx.timestamp).toLocaleTimeString()}
                  </span>
                </div>

                <div className="text-slate-300 font-sans text-xs">{tx.description}</div>

                {tx.formula && (
                  <div className="text-[11px] text-cyan-300 bg-slate-900/80 px-2 py-1 rounded w-fit mt-1">
                    Mathematical Formula: <span className="font-semibold">{tx.formula}</span>
                  </div>
                )}

                <div className="text-[10px] text-slate-500 pt-1">
                  Applied By: {tx.appliedBy}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Licensing & Attribution Section */}
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg space-y-2 text-xs">
          <div className="font-semibold text-slate-200">Legal Licensing & Attribution Mandate</div>
          <div className="text-slate-400">
            <span className="font-mono text-slate-300">License:</span> {prov.license}
          </div>
          <div className="text-slate-400 italic">
            "{prov.attributionRequirement}"
          </div>
          <div className="text-[11px] text-emerald-400 font-mono pt-1">
            Quality Confidence Score: {(prov.qualityConfidence * 100).toFixed(1)}% · Verification Flags: {prov.validationFlags.join(', ')}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-2 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
