/**
 * IKOSA — Global Data Intelligence Platform
 * Main Application Entry Point
 *
 * Combines the "World's Creative Studio"-inspired live 3D animated UI across
 * every single element with a clean 5-category navigation structure so users
 * can reach any module in one click without endless scrolling.
 */

import React, { useState } from 'react';
import { DataSource, Dataset, IngestionJob, StandardisedObservation, UserRole } from './intelligence';
import { INITIAL_DATA_SOURCES, INITIAL_DATASETS, INITIAL_INGESTION_JOBS } from './registryData';
import { Header } from './Header';
import {
  CategoryId,
  NavigationTab,
  getCategoryById,
  getCategoryForTab,
  getModuleForTab,
  resolveCanonicalTab
} from './navigationCatalog';
import { OverviewView } from './OverviewView';
import { ModuleStudioStage } from './ModuleStudioStage';
import { SourceRegistryView } from './SourceRegistryView';
import { DatasetCatalogueView } from './DatasetCatalogueView';
import { IngestionConsoleView } from './IngestionConsoleView';
import { Segment02GeographicView } from './Segment02GeographicView';
import { Segment03QualityView } from './Segment03QualityView';
import { Segment04GovernanceView } from './Segment04GovernanceView';
import { Segment05WaterView } from './Segment05WaterView';
import { Segment06FoodView } from './Segment06FoodView';
import { Segment07EnergyView } from './Segment07EnergyView';
import { Segment08HealthView } from './Segment08HealthView';
import { Segment09ClimateView } from './Segment09ClimateView';
import { Segment10HabitatView } from './Segment10HabitatView';
import { Segment11CircularView } from './Segment11CircularView';
import { Segment12EmploymentView } from './Segment12EmploymentView';
import { Segment13EducationView } from './Segment13EducationView';
import { Segment14KnowledgeGraphView } from './Segment14KnowledgeGraphView';
import { Segment15PredictiveView } from './Segment15PredictiveView';
import { Segment16ScenarioView } from './Segment16ScenarioView';
import { Segment17InterventionView } from './Segment17InterventionView';
import { Segment18AnimalLifeView } from './Segment18AnimalLifeView';
import { Segment19RegenerationView } from './Segment19RegenerationView';
import { Segment20AccountabilityView } from './Segment20AccountabilityView';
import { ProvenanceInspectorModal } from './ProvenanceInspectorModal';
import { TestSuiteModal } from './TestSuiteModal';
import { NewSourceModal } from './NewSourceModal';
import { executeIngestionPipeline, IngestionInputRecord } from './ingestionEngine';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('overview');
  const [explorerCategory, setExplorerCategory] = useState<CategoryId>('planet');
  const [segment01SubTab, setSegment01SubTab] = useState<'sources' | 'datasets' | 'ingestion'>('sources');
  const [isStageExpanded, setIsStageExpanded] = useState(false);

  const [sources, setSources] = useState<DataSource[]>(INITIAL_DATA_SOURCES);
  const [datasets, setDatasets] = useState<Dataset[]>(INITIAL_DATASETS);
  const [jobs, setJobs] = useState<IngestionJob[]>(INITIAL_INGESTION_JOBS);
  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null);

  const [provenanceObservation, setProvenanceObservation] = useState<StandardisedObservation | null>(null);
  const [isTestSuiteOpen, setIsTestSuiteOpen] = useState(false);
  const [isNewSourceModalOpen, setIsNewSourceModalOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState<UserRole>('scientific_researcher');
  const [testPassRate, setTestPassRate] = useState<number>(100);

  const handleSelectTab = (tab: NavigationTab) => {
    if (tab === 'sources' || tab === 'datasets' || tab === 'ingestion') {
      setSegment01SubTab(tab);
      setActiveTab('segment01');
    } else {
      setActiveTab(resolveCanonicalTab(tab));
    }
    const cat = getCategoryForTab(tab);
    if (cat) setExplorerCategory(cat.id);
    setIsStageExpanded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (categoryId: CategoryId) => {
    const group = getCategoryById(categoryId);
    setExplorerCategory(categoryId);
    setActiveTab(group.defaultTab);
    setIsStageExpanded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToData = () => {
    setIsStageExpanded(false);
    setTimeout(() => {
      document.getElementById('module-data-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  // Ingestion execution handler
  const handleExecuteNewJob = (
    records: IngestionInputRecord[],
    onComplete: (obs: StandardisedObservation[], job: IngestionJob) => void
  ) => {
    const jobId = `job_ing_${Date.now().toString().slice(-4)}`;
    const allExistingObs = datasets.flatMap((d) => d.sampleObservations);
    const result = executeIngestionPipeline(jobId, records, allExistingObs);

    setJobs((prev) => [result.job, ...prev]);

    if (result.standardisedObservations.length > 0) {
      setDatasets((prevDatasets) =>
        prevDatasets.map((ds) => {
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
        })
      );
    }

    onComplete(result.standardisedObservations, result.job);
  };

  const handleTestConnection = (sourceId: string) => {
    setSources((prev) =>
      prev.map((src) =>
        src.id === sourceId
          ? {
              ...src,
              integrationStatus: 'connected_test',
              lastSuccessfulRetrieval: new Date().toISOString()
            }
          : src
      )
    );
  };

  const handleSaveSource = (newSource: DataSource) => {
    setSources((prev) => [newSource, ...prev]);
  };

  const currentModule = getModuleForTab(activeTab);
  const currentCategory = getCategoryForTab(activeTab);

  return (
    <div className="min-h-screen bg-[#01202c] text-slate-100 flex flex-col pt-16">
      {/* Minimal 3-Zone Top Navigation Bar */}
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onSelectCategory={handleSelectCategory}
        onOpenTestSuite={() => setIsTestSuiteOpen(true)}
        testPassRate={testPassRate}
      />

      {/* OVERVIEW: Full-Viewport 3D Studio Hero + Compact Category Explorer */}
      {activeTab === 'overview' && (
        <main className="flex-1 w-full">
          <OverviewView
            sources={sources}
            datasets={datasets}
            recentJobs={jobs}
            activeExplorerCategory={explorerCategory}
            onChangeExplorerCategory={setExplorerCategory}
            onNavigateTab={handleSelectTab}
            onSelectDataset={(ds) => {
              setSelectedDataset(ds);
              setSegment01SubTab('datasets');
              setActiveTab('segment01');
              setExplorerCategory('data');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenTestIngestion={() => {
              setSegment01SubTab('ingestion');
              setActiveTab('segment01');
              setExplorerCategory('data');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </main>
      )}

      {/* EVERY MODULE VIEW: Live Element-Specific 3D Stage + Compact Data Panel */}
      {activeTab !== 'overview' && currentCategory && (
        <>
          <ModuleStudioStage
            moduleItem={currentModule}
            category={currentCategory}
            onSelectTab={handleSelectTab}
            onBackHome={() => handleSelectTab('overview')}
            isExpanded={isStageExpanded}
            onToggleExpand={() => setIsStageExpanded((v) => !v)}
            onJumpToData={handleJumpToData}
          />

          {!isStageExpanded && (
            <main
              id="module-data-panel"
              className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
            >
              {/* Role selector inline only inside Data & Governance area (keeps top bar minimal) */}
              {activeTab === 'segment04' && (
                <div className="mb-4 flex items-center justify-end gap-2 text-xs text-slate-300">
                  <span className="text-slate-400">Preview role:</span>
                  <select
                    aria-label="Preview role"
                    value={currentRole}
                    onChange={(e) => setCurrentRole(e.target.value as UserRole)}
                    className="bg-[#032a38] border border-teal-200/20 rounded-full px-3 py-1.5 text-slate-100 focus:outline-none cursor-pointer"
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
              )}

              {/* SEGMENT 01: GLOBAL DATA HUB */}
              {activeTab === 'segment01' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-2 border-b border-teal-200/15 pb-3 text-sm">
                    <button
                      type="button"
                      onClick={() => setSegment01SubTab('sources')}
                      className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        segment01SubTab === 'sources'
                          ? 'bg-teal-400 text-[#01202c] font-semibold'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      Data Sources
                    </button>
                    <button
                      type="button"
                      onClick={() => setSegment01SubTab('datasets')}
                      className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        segment01SubTab === 'datasets'
                          ? 'bg-teal-400 text-[#01202c] font-semibold'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      Datasets &amp; Lineage
                    </button>
                    <button
                      type="button"
                      onClick={() => setSegment01SubTab('ingestion')}
                      className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        segment01SubTab === 'ingestion'
                          ? 'bg-teal-400 text-[#01202c] font-semibold'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      Import Data
                    </button>
                  </div>

                  {segment01SubTab === 'sources' && (
                    <SourceRegistryView
                      sources={sources}
                      onAddNewSource={() => setIsNewSourceModalOpen(true)}
                      onTestConnection={handleTestConnection}
                      onSelectSource={() => {}}
                    />
                  )}

                  {segment01SubTab === 'datasets' && (
                    <DatasetCatalogueView
                      datasets={datasets}
                      selectedDataset={selectedDataset}
                      onSelectDataset={setSelectedDataset}
                      onInspectProvenance={(obs) => setProvenanceObservation(obs)}
                    />
                  )}

                  {segment01SubTab === 'ingestion' && (
                    <IngestionConsoleView
                      jobs={jobs}
                      onExecuteNewJob={handleExecuteNewJob}
                      onRetryJob={() => {}}
                      onInspectProvenance={(obs) => setProvenanceObservation(obs)}
                    />
                  )}
                </div>
              )}

              {activeTab === 'segment02' && <Segment02GeographicView />}
              {activeTab === 'segment03' && <Segment03QualityView />}
              {activeTab === 'segment04' && (
                <Segment04GovernanceView currentRole={currentRole} onChangeRole={setCurrentRole} />
              )}
              {activeTab === 'segment05' && <Segment05WaterView />}
              {activeTab === 'segment06' && <Segment06FoodView />}
              {activeTab === 'segment07' && <Segment07EnergyView />}
              {activeTab === 'segment08' && <Segment08HealthView />}
              {activeTab === 'segment09' && <Segment09ClimateView />}
              {activeTab === 'segment10' && <Segment10HabitatView />}
              {activeTab === 'segment11' && <Segment11CircularView />}
              {activeTab === 'segment12' && <Segment12EmploymentView />}
              {activeTab === 'segment13' && <Segment13EducationView />}
              {activeTab === 'segment14' && <Segment14KnowledgeGraphView />}
              {activeTab === 'segment15' && <Segment15PredictiveView />}
              {activeTab === 'segment16' && <Segment16ScenarioView />}
              {activeTab === 'segment17' && <Segment17InterventionView />}
              {activeTab === 'segment18' && <Segment18AnimalLifeView />}
              {activeTab === 'segment19' && <Segment19RegenerationView />}
              {activeTab === 'segment20' && <Segment20AccountabilityView />}
            </main>
          )}
        </>
      )}

      {/* Quiet Compact Footer */}
      {!isStageExpanded && (
        <footer className="mt-auto border-t border-teal-200/12 bg-[#011a24] py-5 text-xs text-slate-400">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="font-semibold text-white">IKOSA</span>
              <span aria-hidden="true">·</span>
              <span>Symphony of Life and Earth</span>
            </div>
            <button
              type="button"
              onClick={() => setIsTestSuiteOpen(true)}
              className="text-teal-300/90 hover:text-teal-200 underline cursor-pointer"
            >
              Automated Tests ({testPassRate}% Pass)
            </button>
          </div>
        </footer>
      )}

      {/* Modals */}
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
