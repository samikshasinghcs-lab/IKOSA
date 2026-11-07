/**
 * IKOSA — Global Data Intelligence (Segment 01)
 * Main Application Entry Point
 * 
 * Neutral, planetary-scale data infrastructure supporting all 9 IKOSA intelligence pillars:
 * Water, Food, Energy, Health, Climate, Habitat, Circular, Employment, Education.
 * Zero single-country assumptions. Decoupled biophysical boundaries and SI standardisation.
 */

import React, { useState } from 'react';
import { DataSource, Dataset, IngestionJob, StandardisedObservation, UserRole } from './types/intelligence';
import { INITIAL_DATA_SOURCES, INITIAL_DATASETS, INITIAL_INGESTION_JOBS } from './data/registryData';
import { Header, NavigationTab } from './components/Header';
import { OverviewView } from './components/OverviewView';
import { SourceRegistryView } from './components/SourceRegistryView';
import { DatasetCatalogueView } from './components/DatasetCatalogueView';
import { IngestionConsoleView } from './components/IngestionConsoleView';
import { QualityCenterView } from './components/QualityCenterView';
import { GeographicExplorerView } from './components/GeographicExplorerView';
import { Segment02GeographicView } from './components/Segment02GeographicView';
import { Segment03QualityView } from './components/Segment03QualityView';
import { Segment04GovernanceView } from './components/Segment04GovernanceView';
import { Segment05WaterView } from './components/Segment05WaterView';
import { Segment06FoodView } from './components/Segment06FoodView';
import { Segment07EnergyView } from './components/Segment07EnergyView';
import { Segment08HealthView } from './components/Segment08HealthView';
import { Segment09ClimateView } from './components/Segment09ClimateView';
import { Segment10HabitatView } from './components/Segment10HabitatView';
import { Segment11CircularView } from './components/Segment11CircularView';
import { Segment12EmploymentView } from './components/Segment12EmploymentView';
import { Segment13EducationView } from './components/Segment13EducationView';
import { Segment14KnowledgeGraphView } from './components/Segment14KnowledgeGraphView';
import { Segment15PredictiveView } from './components/Segment15PredictiveView';
import { Segment16ScenarioView } from './components/Segment16ScenarioView';
import { Segment17InterventionView } from './components/Segment17InterventionView';
import { Segment18AnimalLifeView } from './components/Segment18AnimalLifeView';
import { Segment19RegenerationView } from './components/Segment19RegenerationView';
import { Segment20AccountabilityView } from './components/Segment20AccountabilityView';
import { ProvenanceInspectorModal } from './components/ProvenanceInspectorModal';
import { TestSuiteModal } from './components/TestSuiteModal';
import { NewSourceModal } from './components/NewSourceModal';
import { executeIngestionPipeline, IngestionInputRecord } from './services/ingestionEngine';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('overview');
  const [segment01SubTab, setSegment01SubTab] = useState<'sources' | 'datasets' | 'ingestion'>('sources');

  const [sources, setSources] = useState<DataSource[]>(INITIAL_DATA_SOURCES);
  const [datasets, setDatasets] = useState<Dataset[]>(INITIAL_DATASETS);
  const [jobs, setJobs] = useState<IngestionJob[]>(INITIAL_INGESTION_JOBS);
  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null);

  const [provenanceObservation, setProvenanceObservation] = useState<StandardisedObservation | null>(null);
  const [isTestSuiteOpen, setIsTestSuiteOpen] = useState(false);
  const [isNewSourceModalOpen, setIsNewSourceModalOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState<UserRole>('scientific_researcher');
  const [testPassRate, setTestPassRate] = useState<number>(100);

  // Ingestion execution handler
  const handleExecuteNewJob = (
    records: IngestionInputRecord[],
    onComplete: (obs: StandardisedObservation[], job: IngestionJob) => void
  ) => {
    const jobId = `job_ing_${Date.now().toString().slice(-4)}`;
    const allExistingObs = datasets.flatMap((d) => d.sampleObservations);

    const result = executeIngestionPipeline(jobId, records, allExistingObs);

    // Update historical jobs
    setJobs((prev) => [result.job, ...prev]);

    // Append new standardised observations to matching datasets
    if (result.standardisedObservations.length > 0) {
      setDatasets((prevDatasets) => {
        return prevDatasets.map((ds) => {
          const matchingObs = result.standardisedObservations.filter(
            (o) => o.datasetId === ds.id || o.pillar === ds.pillar
          );
          if (matchingObs.length > 0) {
            return {
              ...ds,
              totalObservations: ds.totalObservations + matchingObs.length,
              sampleObservations: [...matchingObs, ...ds.sampleObservations],
              freshnessDays: 0
            };
          }
          return ds;
        });
      });
    }

    onComplete(result.standardisedObservations, result.job);
  };

  // Test ping connection handler
  const handleTestConnection = (sourceId: string) => {
    setSources((prev) =>
      prev.map((src) => {
        if (src.id === sourceId) {
          return {
            ...src,
            integrationStatus: 'connected_test',
            lastSuccessfulRetrieval: new Date().toISOString()
          };
        }
        return src;
      })
    );
  };

  // Register new source handler
  const handleSaveSource = (newSource: DataSource) => {
    setSources((prev) => [newSource, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenTestSuite={() => setIsTestSuiteOpen(true)}
        currentRole={currentRole}
        onChangeRole={setCurrentRole}
        testPassRate={testPassRate}
      />

      {/* Main Viewport Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {activeTab === 'overview' && (
          <OverviewView
            sources={sources}
            datasets={datasets}
            recentJobs={jobs}
            onNavigateTab={(tab) => {
              if (tab === 'sources' || tab === 'datasets' || tab === 'ingestion') {
                setActiveTab('segment01');
                setSegment01SubTab(tab);
              } else if (tab === 'quality') {
                setActiveTab('segment03');
              } else if (tab === 'geography') {
                setActiveTab('segment02');
              } else {
                setActiveTab(tab);
              }
            }}
            onSelectDataset={(ds) => {
              setSelectedDataset(ds);
              setActiveTab('segment01');
              setSegment01SubTab('datasets');
            }}
            onOpenTestIngestion={() => {
              setActiveTab('segment01');
              setSegment01SubTab('ingestion');
            }}
          />
        )}

        {/* SEGMENT 01: GLOBAL DATA INTELLIGENCE */}
        {(activeTab === 'segment01' || activeTab === 'sources' || activeTab === 'datasets' || activeTab === 'ingestion') && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-px text-sm">
              <button
                onClick={() => setSegment01SubTab('sources')}
                className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 ${
                  segment01SubTab === 'sources' && (activeTab === 'segment01' || activeTab === 'sources')
                    ? 'border-cyan-400 text-cyan-400 font-semibold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Global Source Registry
              </button>
              <button
                onClick={() => setSegment01SubTab('datasets')}
                className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 ${
                  segment01SubTab === 'datasets' || activeTab === 'datasets'
                    ? 'border-cyan-400 text-cyan-400 font-semibold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Dataset Catalogue & Lineage
              </button>
              <button
                onClick={() => setSegment01SubTab('ingestion')}
                className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 ${
                  segment01SubTab === 'ingestion' || activeTab === 'ingestion'
                    ? 'border-cyan-400 text-cyan-400 font-semibold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Ingestion & Pipeline Engine
              </button>
            </div>

            {(segment01SubTab === 'sources' || activeTab === 'sources') && (
              <SourceRegistryView
                sources={sources}
                onAddNewSource={() => setIsNewSourceModalOpen(true)}
                onTestConnection={handleTestConnection}
                onSelectSource={() => {}}
              />
            )}

            {(segment01SubTab === 'datasets' || activeTab === 'datasets') && (
              <DatasetCatalogueView
                datasets={datasets}
                selectedDataset={selectedDataset}
                onSelectDataset={setSelectedDataset}
                onInspectProvenance={(obs) => setProvenanceObservation(obs)}
              />
            )}

            {(segment01SubTab === 'ingestion' || activeTab === 'ingestion') && (
              <IngestionConsoleView
                jobs={jobs}
                onExecuteNewJob={handleExecuteNewJob}
                onRetryJob={() => {}}
                onInspectProvenance={(obs) => setProvenanceObservation(obs)}
              />
            )}
          </div>
        )}

        {/* SEGMENT 02: GLOBAL GEOGRAPHIC INTELLIGENCE */}
        {(activeTab === 'segment02' || activeTab === 'geography') && (
          <Segment02GeographicView />
        )}

        {/* SEGMENT 03: DATA QUALITY & SCIENTIFIC INTEGRITY */}
        {(activeTab === 'segment03' || activeTab === 'quality') && (
          <Segment03QualityView />
        )}

        {/* SEGMENT 04: PRIVACY & DATA GOVERNANCE */}
        {activeTab === 'segment04' && (
          <Segment04GovernanceView
            currentRole={currentRole}
            onChangeRole={setCurrentRole}
          />
        )}

        {/* SEGMENT 05: WATER INTELLIGENCE */}
        {activeTab === 'segment05' && (
          <Segment05WaterView />
        )}

        {/* SEGMENT 06: FOOD INTELLIGENCE */}
        {activeTab === 'segment06' && (
          <Segment06FoodView />
        )}

        {/* SEGMENT 07: ENERGY INTELLIGENCE */}
        {activeTab === 'segment07' && (
          <Segment07EnergyView />
        )}

        {/* SEGMENT 08: HEALTH INTELLIGENCE */}
        {activeTab === 'segment08' && (
          <Segment08HealthView />
        )}

        {/* SEGMENT 09: CLIMATE INTELLIGENCE */}
        {activeTab === 'segment09' && (
          <Segment09ClimateView />
        )}

        {/* SEGMENT 10: HABITAT INTELLIGENCE */}
        {activeTab === 'segment10' && (
          <Segment10HabitatView />
        )}

        {/* SEGMENT 11: CIRCULAR INTELLIGENCE */}
        {activeTab === 'segment11' && (
          <Segment11CircularView />
        )}

        {/* SEGMENT 12: EMPLOYMENT INTELLIGENCE */}
        {activeTab === 'segment12' && (
          <Segment12EmploymentView />
        )}

        {/* SEGMENT 13: EDUCATION INTELLIGENCE */}
        {activeTab === 'segment13' && (
          <Segment13EducationView />
        )}

        {/* SEGMENT 14: INTERDEPENDENCY & KNOWLEDGE GRAPH */}
        {activeTab === 'segment14' && (
          <Segment14KnowledgeGraphView />
        )}

        {/* SEGMENT 15: PREDICTIVE INTELLIGENCE */}
        {activeTab === 'segment15' && (
          <Segment15PredictiveView />
        )}

        {/* SEGMENT 16: SCENARIO INTELLIGENCE */}
        {activeTab === 'segment16' && (
          <Segment16ScenarioView />
        )}

        {/* SEGMENT 17: INTERVENTION OPTIMISATION */}
        {activeTab === 'segment17' && (
          <Segment17InterventionView />
        )}

        {/* SEGMENT 18: ANIMAL LIFE INTELLIGENCE */}
        {activeTab === 'segment18' && (
          <Segment18AnimalLifeView />
        )}

        {/* SEGMENT 19: EARTH REGENERATION */}
        {activeTab === 'segment19' && (
          <Segment19RegenerationView />
        )}

        {/* SEGMENT 20: ACCOUNTABILITY & IMPACT */}
        {activeTab === 'segment20' && (
          <Segment20AccountabilityView />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-900 bg-slate-950/80 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-400">IKOSA Platform</span>
            <span aria-hidden="true">·</span>
            <span>Segment 01: Global Data Intelligence</span>
            <span aria-hidden="true">·</span>
            <span>Symphony of Life and Earth</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
            <span>EARTH · LIFE · PROGRESS</span>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => setIsTestSuiteOpen(true)}
              className="text-slate-400 hover:text-slate-200 underline"
            >
              Automated Tests ({testPassRate}% Pass)
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Overlays */}
      <ProvenanceInspectorModal
        observation={provenanceObservation}
        onClose={() => setProvenanceObservation(null)}
      />

      <TestSuiteModal
        isOpen={isTestSuiteOpen}
        onClose={() => setIsTestSuiteOpen(false)}
        onReportUpdated={setTestPassRate}
      />

      <NewSourceModal
        isOpen={isNewSourceModalOpen}
        onClose={() => setIsNewSourceModalOpen(false)}
        onSaveSource={handleSaveSource}
      />
    </div>
  );
}
