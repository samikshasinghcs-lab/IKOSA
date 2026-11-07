/**
 * IKOSA — Segment 14: Interdependency & Knowledge Graph View
 * 
 * Central graph query and exploration interface connecting all 9 pillars,
 * biophysical basins, climate hazards, infrastructure, species, and outcomes.
 * 
 * Invariants:
 * - Differentiates Established Causal Laws from Statistical Correlations & Hypotheses
 * - Multi-hop traversal evaluates cumulative confidence and tracks weakest-link evidence
 * - Simulates forward cascading impact chains across cross-pillar domains
 */

import React, { useState } from 'react';
import {
  Share2,
  GitCommit,
  Network,
  Filter,
  Search,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  Layers,
  CheckCircle2,
  Maximize2
} from 'lucide-react';
import { globalKnowledgeGraph } from '../services/knowledgeGraphEngine';
import {
  KnowledgeGraphNode,
  KnowledgeGraphEdge,
  EvidenceClassification,
  ImpactChainSimulation
} from '../types/batch3';
import { IkosaPillar } from '../types/intelligence';

export const Segment14KnowledgeGraphView: React.FC = () => {
  const [selectedPillar, setSelectedPillar] = useState<string>('all');
  const [selectedEvidence, setSelectedEvidence] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('node_clim_drought_extreme');
  const [traversalHops, setTraversalHops] = useState<number>(3);
  const [activeSimulation, setActiveSimulation] = useState<ImpactChainSimulation | null>(null);

  const summary = globalKnowledgeGraph.getGraphSummary();
  const allNodes = globalKnowledgeGraph.getAllNodes();
  const allEdges = globalKnowledgeGraph.getAllEdges();

  // Selected node details
  const activeNode = globalKnowledgeGraph.getNode(selectedNodeId) || allNodes[0];

  // Run multi-hop traversal from selected node
  const traversalResult = globalKnowledgeGraph.traverseMultiHop(
    activeNode?.id || 'node_clim_drought_extreme',
    traversalHops,
    selectedEvidence !== 'all' ? (selectedEvidence as EvidenceClassification) : undefined
  );

  // Filter nodes for search list
  const filteredNodes = allNodes.filter((n) => {
    const matchesPillar = selectedPillar === 'all' || n.pillar === selectedPillar;
    const matchesSearch =
      n.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.nodeType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPillar && matchesSearch;
  });

  const handleSimulateChain = () => {
    if (activeNode) {
      const sim = globalKnowledgeGraph.simulateImpactChain(activeNode.id);
      setActiveSimulation(sim);
    }
  };

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
                CORE SYSTEM · SEGMENT 14
              </span>
              <span className="text-xs text-slate-400">Interdependency Knowledge Graph</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
              <Network className="w-6 h-6 text-indigo-400" />
              Planetary Interdependency & Knowledge Graph
            </h1>
            <p className="text-sm text-slate-400 max-w-3xl">
              Connects biophysical basins, climate triggers, critical infrastructure, agriculture,
              epidemic health, livelihoods, and species networks with explicit epistemological evidence standards.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs">
            <div>
              <div className="text-slate-500 font-medium">Nodes / Edges</div>
              <div className="text-lg font-bold text-indigo-400">
                {summary.totalNodes} / {summary.totalEdges}
              </div>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <div className="text-slate-500 font-medium">Mean Node Degree</div>
              <div className="text-lg font-bold text-cyan-400">{summary.averageDegree}</div>
            </div>
          </div>
        </div>

        {/* Global Evidence Filter & Search Bar */}
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 mt-6 pt-4 text-xs">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search graph nodes by label, type, or entity ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-500">Pillar:</span>
            <select
              value={selectedPillar}
              onChange={(e) => setSelectedPillar(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 font-mono text-xs focus:outline-none"
            >
              <option value="all">All Pillars</option>
              <option value="water">Water</option>
              <option value="food">Food</option>
              <option value="energy">Energy</option>
              <option value="health">Health</option>
              <option value="climate">Climate</option>
              <option value="habitat">Habitat</option>
              <option value="circular">Circular</option>
              <option value="employment">Employment</option>
              <option value="education">Education</option>
              <option value="cross_pillar">Cross-Pillar</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-500">Evidence Class:</span>
            <select
              value={selectedEvidence}
              onChange={(e) => setSelectedEvidence(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 font-mono text-xs focus:outline-none"
            >
              <option value="all">All Evidence Standards</option>
              <option value="ESTABLISHED_CAUSAL_LAW">Established Causal Law</option>
              <option value="OBSERVED_DIRECT_MEASUREMENT">Observed Measurement</option>
              <option value="EMPIRICAL_STATISTICAL_CORRELATION">Statistical Correlation</option>
              <option value="HYPOTHESISED_DEPENDENCY">Hypothesised Dependency</option>
              <option value="MODEL_SIMULATED_PROJECTION">Model Simulated</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-500">Max Traversal Hops:</span>
            <select
              value={traversalHops}
              onChange={(e) => setTraversalHops(Number(e.target.value))}
              className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 font-mono text-xs focus:outline-none"
            >
              <option value={1}>1 Hop (Direct Neighbors)</option>
              <option value={2}>2 Hops</option>
              <option value={3}>3 Hops (Compound Chain)</option>
              <option value={4}>4 Hops (Full Propagation)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid: Node Browser (Left) vs Interactive Traversal & Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Node Browser List */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-slate-200">Graph Entities ({filteredNodes.length})</span>
            <span className="text-[11px] font-mono text-slate-500">Select to inspect</span>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {filteredNodes.map((n) => (
              <div
                key={n.id}
                onClick={() => {
                  setSelectedNodeId(n.id);
                  setActiveSimulation(null);
                }}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                  activeNode?.id === n.id
                    ? 'bg-indigo-950/40 border-indigo-500 shadow-sm'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider">
                      {n.pillar} · {n.nodeType.replace(/_/g, ' ')}
                    </span>
                    <h4 className="font-semibold text-slate-100 text-xs mt-0.5">{n.label}</h4>
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">
                    {Math.round(n.confidenceScore * 100)}% Conf
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2 text-[11px] text-slate-500">
                  <span>Territories: {n.countryCodes.join(', ')}</span>
                  <span>·</span>
                  <span className="text-emerald-400">{n.validationStatus}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Node Inspector & Traversal Graph */}
        <div className="lg:col-span-8 space-y-6">
          {/* Active Node Detail Card */}
          {activeNode && (
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono uppercase bg-indigo-950 text-indigo-300 border border-indigo-800 px-2 py-0.5 rounded">
                      {activeNode.nodeType.replace(/_/g, ' ')}
                    </span>
                    <span className="text-xs font-mono text-slate-400">ID: {activeNode.id}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-100 mt-1">{activeNode.label}</h3>
                </div>

                <button
                  onClick={handleSimulateChain}
                  className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium flex items-center gap-2 transition-colors shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Simulate Impact Chain
                </button>
              </div>

              {/* Node Properties */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono">
                <div>
                  <div className="text-slate-500 text-[10px]">Primary Pillar</div>
                  <div className="text-slate-200 font-bold uppercase">{activeNode.pillar}</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[10px]">Confidence Score</div>
                  <div className="text-emerald-400 font-bold">{Math.round(activeNode.confidenceScore * 100)}%</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[10px]">Validation Status</div>
                  <div className="text-cyan-400 font-bold capitalize">{activeNode.validationStatus}</div>
                </div>
              </div>

              {/* Dynamic Property Key-Values */}
              <div className="space-y-1.5 text-xs">
                <div className="text-slate-400 font-medium">Domain Specific Attributes:</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {Object.entries(activeNode.properties).map(([k, v]) => (
                    <div key={k} className="bg-slate-900 p-2 rounded border border-slate-800 flex justify-between">
                      <span className="text-slate-400 font-mono">{k}:</span>
                      <span className="text-slate-200 font-mono font-medium">{String(v)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Impact Chain Simulation Overlay (if triggered) */}
          {activeSimulation && (
            <div className="bg-indigo-950/20 border border-indigo-800/80 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-indigo-300 text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  {activeSimulation.triggerEvent}
                </h4>
                <button
                  onClick={() => setActiveSimulation(null)}
                  className="text-slate-400 hover:text-slate-200 text-xs font-mono"
                >
                  Dismiss
                </button>
              </div>

              <div className="space-y-2">
                {activeSimulation.simulatedSteps.map((step) => (
                  <div
                    key={step.hopNumber}
                    className="bg-slate-950 p-3 rounded-lg border border-slate-800/80 flex items-start gap-3 text-xs"
                  >
                    <div className="w-6 h-6 rounded-full bg-indigo-900/60 border border-indigo-700 flex items-center justify-center font-mono font-bold text-indigo-300 shrink-0 text-[11px]">
                      {step.hopNumber}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-100">{step.affectedNode.label}</span>
                        <span className="font-mono text-[10px] text-cyan-400">{step.crossPillarTransition}</span>
                      </div>
                      <p className="text-slate-300 text-[11px]">{step.propagatedImpactSummary}</p>
                      <div className="text-[10px] font-mono text-slate-500">
                        Evidence standard: {step.certaintyClassification}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Multi-Hop Connected Paths */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
                <Share2 className="w-4 h-4 text-cyan-400" />
                Multi-Hop Traversal Paths ({traversalResult.paths.length} Paths within {traversalHops} Hops)
              </h4>
              <span className="text-[11px] font-mono text-slate-500">
                {traversalResult.visitedNodes.length} Reachable Nodes
              </span>
            </div>

            {traversalResult.paths.length === 0 ? (
              <div className="text-xs text-slate-500 p-4 text-center bg-slate-950 rounded-lg border border-slate-800">
                No outgoing multi-hop relationships match the current filter criteria.
              </div>
            ) : (
              <div className="space-y-3">
                {traversalResult.paths.map((p, idx) => (
                  <div key={idx} className="bg-slate-950 p-3.5 rounded-lg border border-slate-800/80 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 font-medium text-slate-200">
                        <span>{p.startNode.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                        <span className="text-indigo-400">{p.endNode.label}</span>
                      </div>
                      <span className="font-mono text-[11px] text-emerald-400">
                        {Math.round(p.cumulativeConfidence * 100)}% Cumulative Conf
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                      <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                        {p.totalHops} Hop{p.totalHops > 1 ? 's' : ''}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded border font-mono ${
                          p.weakestLinkEvidence === 'ESTABLISHED_CAUSAL_LAW'
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                            : 'bg-amber-950 text-amber-300 border-amber-800'
                        }`}
                      >
                        Weakest Link: {p.weakestLinkEvidence.replace(/_/g, ' ')}
                      </span>
                    </div>

                    {/* Edge Details */}
                    <div className="space-y-1 pt-1 border-t border-slate-900">
                      {p.edges.map((e, eIdx) => (
                        <div key={eIdx} className="text-[11px] text-slate-400 flex justify-between">
                          <span>
                            ➔ {e.relationshipType.replace(/_/g, ' ')} ({e.evidenceClassification})
                          </span>
                          <span className="font-mono text-slate-500">{e.sourceAttribution}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
