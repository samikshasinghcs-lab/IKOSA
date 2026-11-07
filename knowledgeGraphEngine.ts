/**
 * IKOSA — Knowledge Graph & Interdependency Engine (Segment 14)
 * 
 * Central graph query and traversal service powering multi-hop cross-pillar
 * analysis, impact-chain propagation, evidence classification, and cycle-safe pathfinding.
 * 
 * Epistemological Standard:
 * - Strictly differentiates Established Causal Laws from Statistical Correlations,
 *   Direct Measurements, Hypotheses, and Scenario Projections.
 * - Never claims correlation as causation.
 */

import {
  KnowledgeGraphNode,
  KnowledgeGraphEdge,
  GraphQueryFilter,
  GraphTraversalPath,
  ImpactChainSimulation,
  EvidenceClassification,
  GraphNodeType
} from '../types/batch3';
import {
  BENCHMARK_GRAPH_NODES,
  BENCHMARK_GRAPH_EDGES
} from '../data/batch3Data';

export class KnowledgeGraphEngine {
  private nodes: Map<string, KnowledgeGraphNode> = new Map();
  private edges: Map<string, KnowledgeGraphEdge> = new Map();
  private adjacencyList: Map<string, KnowledgeGraphEdge[]> = new Map();
  private reverseAdjacencyList: Map<string, KnowledgeGraphEdge[]> = new Map();

  constructor(
    initialNodes: KnowledgeGraphNode[] = BENCHMARK_GRAPH_NODES,
    initialEdges: KnowledgeGraphEdge[] = BENCHMARK_GRAPH_EDGES
  ) {
    this.loadGraph(initialNodes, initialEdges);
  }

  public loadGraph(nodes: KnowledgeGraphNode[], edges: KnowledgeGraphEdge[]): void {
    this.nodes.clear();
    this.edges.clear();
    this.adjacencyList.clear();
    this.reverseAdjacencyList.clear();

    for (const node of nodes) {
      this.nodes.set(node.id, node);
      this.adjacencyList.set(node.id, []);
      this.reverseAdjacencyList.set(node.id, []);
    }

    for (const edge of edges) {
      this.edges.set(edge.id, edge);
      
      const outgoing = this.adjacencyList.get(edge.sourceNodeId);
      if (outgoing) {
        outgoing.push(edge);
      }
      
      const incoming = this.reverseAdjacencyList.get(edge.targetNodeId);
      if (incoming) {
        incoming.push(edge);
      }

      // If undirected relationship, add reverse edge to adjacency
      if (!edge.isDirectional) {
        const reverseOut = this.adjacencyList.get(edge.targetNodeId);
        if (reverseOut) {
          reverseOut.push({ ...edge, sourceNodeId: edge.targetNodeId, targetNodeId: edge.sourceNodeId });
        }
      }
    }
  }

  public getNode(nodeId: string): KnowledgeGraphNode | undefined {
    return this.nodes.get(nodeId);
  }

  public getAllNodes(): KnowledgeGraphNode[] {
    return Array.from(this.nodes.values());
  }

  public getAllEdges(): KnowledgeGraphEdge[] {
    return Array.from(this.edges.values());
  }

  /**
   * Filtered query for nodes and edges
   */
  public query(filter: GraphQueryFilter): { nodes: KnowledgeGraphNode[]; edges: KnowledgeGraphEdge[] } {
    let filteredNodes = Array.from(this.nodes.values());

    if (filter.pillar) {
      filteredNodes = filteredNodes.filter((n) => n.pillar === filter.pillar || n.pillar === 'cross_pillar');
    }
    if (filter.nodeType) {
      filteredNodes = filteredNodes.filter((n) => n.nodeType === filter.nodeType);
    }
    if (filter.countryCode) {
      filteredNodes = filteredNodes.filter((n) => n.countryCodes.includes(filter.countryCode!));
    }
    if (filter.minConfidence !== undefined) {
      filteredNodes = filteredNodes.filter((n) => n.confidenceScore >= filter.minConfidence!);
    }

    const nodeIds = new Set(filteredNodes.map((n) => n.id));
    let filteredEdges = Array.from(this.edges.values()).filter(
      (e) => nodeIds.has(e.sourceNodeId) && nodeIds.has(e.targetNodeId)
    );

    if (filter.relationshipType) {
      filteredEdges = filteredEdges.filter((e) => e.relationshipType === filter.relationshipType);
    }
    if (filter.evidenceClassification) {
      filteredEdges = filteredEdges.filter((e) => e.evidenceClassification === filter.evidenceClassification);
    }

    if (filter.limit && filter.limit > 0) {
      filteredNodes = filteredNodes.slice(0, filter.limit);
      const limitedIds = new Set(filteredNodes.map((n) => n.id));
      filteredEdges = filteredEdges.filter((e) => limitedIds.has(e.sourceNodeId) && limitedIds.has(e.targetNodeId));
    }

    return { nodes: filteredNodes, edges: filteredEdges };
  }

  /**
   * Multi-hop breadth-first traversal from a start node up to maxHops (1 to 4)
   * Includes cycle-detection and evidence accumulation.
   */
  public traverseMultiHop(
    startNodeId: string,
    maxHops: number = 3,
    evidenceFilter?: EvidenceClassification
  ): { visitedNodes: KnowledgeGraphNode[]; traversedEdges: KnowledgeGraphEdge[]; paths: GraphTraversalPath[] } {
    const startNode = this.nodes.get(startNodeId);
    if (!startNode) {
      return { visitedNodes: [], traversedEdges: [], paths: [] };
    }

    const visitedNodeIds = new Set<string>([startNodeId]);
    const traversedEdgeIds = new Set<string>();
    const paths: GraphTraversalPath[] = [];

    // Queue holds: { currentNodeId, currentPathNodes, currentPathEdges, currentConfidence, weakestEvidence }
    const queue: {
      nodeId: string;
      pathNodes: KnowledgeGraphNode[];
      pathEdges: KnowledgeGraphEdge[];
      confidence: number;
      weakestEvidence: EvidenceClassification;
      hops: number;
    }[] = [
      {
        nodeId: startNodeId,
        pathNodes: [startNode],
        pathEdges: [],
        confidence: startNode.confidenceScore,
        weakestEvidence: 'ESTABLISHED_CAUSAL_LAW',
        hops: 0
      }
    ];

    while (queue.length > 0) {
      const current = queue.shift()!;
      if (current.hops >= maxHops) {
        continue;
      }

      const outgoing = this.adjacencyList.get(current.nodeId) || [];
      for (const edge of outgoing) {
        if (evidenceFilter && edge.evidenceClassification !== evidenceFilter) {
          continue;
        }

        const nextNode = this.nodes.get(edge.targetNodeId);
        if (!nextNode) continue;

        // Prevent immediate cycle in the same path
        if (current.pathNodes.some((n) => n.id === nextNode.id)) {
          continue;
        }

        visitedNodeIds.add(nextNode.id);
        traversedEdgeIds.add(edge.id);

        const newPathNodes = [...current.pathNodes, nextNode];
        const newPathEdges = [...current.pathEdges, edge];
        const newConfidence = current.confidence * edge.weight * nextNode.confidenceScore;
        const newWeakestEvidence = this.demoteEvidence(current.weakestEvidence, edge.evidenceClassification);

        const pathResult: GraphTraversalPath = {
          startNode,
          endNode: nextNode,
          nodes: newPathNodes,
          edges: newPathEdges,
          cumulativeConfidence: Math.round(newConfidence * 1000) / 1000,
          weakestLinkEvidence: newWeakestEvidence,
          totalHops: current.hops + 1
        };

        paths.push(pathResult);

        queue.push({
          nodeId: nextNode.id,
          pathNodes: newPathNodes,
          pathEdges: newPathEdges,
          confidence: newConfidence,
          weakestEvidence: newWeakestEvidence,
          hops: current.hops + 1
        });
      }
    }

    const visitedNodes = Array.from(visitedNodeIds).map((id) => this.nodes.get(id)!).filter(Boolean);
    const traversedEdges = Array.from(traversedEdgeIds).map((id) => this.edges.get(id)!).filter(Boolean);

    return { visitedNodes, traversedEdges, paths };
  }

  /**
   * Impact-chain forward propagation simulation
   */
  public simulateImpactChain(startNodeId: string): ImpactChainSimulation | null {
    const startNode = this.nodes.get(startNodeId);
    if (!startNode) return null;

    const traversal = this.traverseMultiHop(startNodeId, 4);
    const simulatedSteps: ImpactChainSimulation['simulatedSteps'] = [];

    // Order traversal paths by hops
    const sortedPaths = traversal.paths.sort((a, b) => a.totalHops - b.totalHops);
    let stepCount = 1;

    for (const path of sortedPaths) {
      const lastEdge = path.edges[path.edges.length - 1];
      const targetNode = path.endNode;

      const crossPillar = `${path.nodes[path.nodes.length - 2].pillar} -> ${targetNode.pillar}`;

      simulatedSteps.push({
        hopNumber: stepCount++,
        affectedNode: targetNode,
        mechanismEdge: lastEdge,
        propagatedImpactSummary: `Trigger propagates into ${targetNode.label} via ${lastEdge.relationshipType.replace(/_/g, ' ')} (${lastEdge.evidenceClassification})`,
        certaintyClassification: path.weakestLinkEvidence,
        crossPillarTransition: crossPillar
      });
    }

    return {
      triggerEvent: `Cascading Impact Trigger: ${startNode.label}`,
      initialNodeId: startNodeId,
      simulatedSteps,
      mitigationInterventionIds: ['proj_adaptation_water_recharge', 'proj_anticipatory_cash_transfers']
    };
  }

  /**
   * Helper to demote evidence classification to the weakest link in a chain
   */
  private demoteEvidence(e1: EvidenceClassification, e2: EvidenceClassification): EvidenceClassification {
    const ranks: Record<EvidenceClassification, number> = {
      ESTABLISHED_CAUSAL_LAW: 5,
      OBSERVED_DIRECT_MEASUREMENT: 4,
      EMPIRICAL_STATISTICAL_CORRELATION: 3,
      MODEL_SIMULATED_PROJECTION: 2,
      HYPOTHESISED_DEPENDENCY: 1
    };

    return ranks[e1] <= ranks[e2] ? e1 : e2;
  }

  /**
   * Graph metrics summary
   */
  public getGraphSummary(): {
    totalNodes: number;
    totalEdges: number;
    nodesByPillar: Record<string, number>;
    edgesByEvidence: Record<string, number>;
    averageDegree: number;
  } {
    const totalNodes = this.nodes.size;
    const totalEdges = this.edges.size;

    const nodesByPillar: Record<string, number> = {};
    for (const node of this.nodes.values()) {
      nodesByPillar[node.pillar] = (nodesByPillar[node.pillar] || 0) + 1;
    }

    const edgesByEvidence: Record<string, number> = {};
    for (const edge of this.edges.values()) {
      edgesByEvidence[edge.evidenceClassification] = (edgesByEvidence[edge.evidenceClassification] || 0) + 1;
    }

    const averageDegree = totalNodes > 0 ? Math.round((totalEdges * 2 / totalNodes) * 100) / 100 : 0;

    return {
      totalNodes,
      totalEdges,
      nodesByPillar,
      edgesByEvidence,
      averageDegree
    };
  }
}

export const globalKnowledgeGraph = new KnowledgeGraphEngine();
