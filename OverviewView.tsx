/**
 * IKOSA — Planetary Overview
 *
 * Full-viewport live animated 3D Earth homepage paired with a compact
 * 5-category explorer floating gently over the glowing planet and starfield.
 */

import React, { useState } from 'react';
import {
  ArrowRight,
  Droplet,
  Trees,
  CloudSun,
  Bird,
  Sprout,
  Wheat,
  Zap,
  HeartPulse,
  RefreshCw,
  Briefcase,
  GraduationCap,
  Globe2,
  Network,
  TrendingUp,
  Compass,
  Sliders,
  Database,
  ShieldCheck,
  Lock,
  Scale
} from 'lucide-react';
import { DataSource, Dataset, IngestionJob } from './intelligence';
import {
  CATEGORIES,
  CategoryId,
  ElementSceneId,
  NavigationTab,
  OVERVIEW_SCENE
} from './navigationCatalog';
import { ElementScene3D } from './ElementScene3D';

interface OverviewViewProps {
  sources: DataSource[];
  datasets: Dataset[];
  recentJobs: IngestionJob[];
  activeExplorerCategory: CategoryId;
  onChangeExplorerCategory: (cat: CategoryId) => void;
  onNavigateTab: (tab: NavigationTab) => void;
  onSelectDataset: (dataset: Dataset) => void;
  onOpenTestIngestion: () => void;
}

const SCENE_ICONS: Record<ElementSceneId, React.FC<{ className?: string }>> = {
  'earth-home': Globe2,
  water: Droplet,
  forest: Trees,
  climate: CloudSun,
  wildlife: Bird,
  regeneration: Sprout,
  food: Wheat,
  energy: Zap,
  health: HeartPulse,
  circular: RefreshCw,
  jobs: Briefcase,
  education: GraduationCap,
  geography: Globe2,
  graph: Network,
  forecast: TrendingUp,
  scenarios: Compass,
  optimization: Sliders,
  'data-hub': Database,
  quality: ShieldCheck,
  privacy: Lock,
  impact: Scale
};

export const OverviewView: React.FC<OverviewViewProps> = ({
  sources,
  datasets,
  recentJobs,
  activeExplorerCategory,
  onChangeExplorerCategory,
  onNavigateTab,
  onOpenTestIngestion
}) => {
  const [heroHoveredScene, setHeroHoveredScene] = useState<ElementSceneId>('earth-home');
  const currentCat =
    CATEGORIES.find((c) => c.id === activeExplorerCategory) ?? CATEGORIES[0];

  const totalObsCount = datasets.reduce((acc, d) => acc + d.totalObservations, 0);
  const avgValidationRate = (
    datasets.reduce((acc, d) => acc + d.validationRate, 0) / (datasets.length || 1)
  ).toFixed(1);

  const scrollToCategories = () => {
    const el = document.getElementById('category-explorer');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative w-full">
      {/* FULL-UI 3D BACKGROUND: Animated Earth filling 100% of the viewport */}
      <div className="fixed inset-0 z-0" style={{ background: OVERVIEW_SCENE.bgGradient }}>
        <ElementScene3D
          sceneId={heroHoveredScene}
          fallbackGradient={OVERVIEW_SCENE.bgGradient}
          speedMultiplier={1}
        />
      </div>

      {/* Subtle directional readability scrim (solid rgba gradient, zero backdrop-blur over WebGL) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, rgba(1,11,24,0.78) 0%, rgba(1,18,34,0.38) 44%, rgba(1,16,30,0.06) 76%, rgba(1,11,24,0.32) 100%)'
        }}
      />

      {/* FULL-VIEWPORT HERO */}
      <section
        aria-label="IKOSA Hero"
        className="relative z-10 w-full min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden pointer-events-none"
      >
        {/* Left-Aligned Hero Typography */}
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="max-w-xl space-y-5 pointer-events-auto">
            <p className="text-sm sm:text-base font-medium text-sky-200/90 tracking-wide">
              Planetary Intelligence
            </p>
            <h1
              className="text-5xl sm:text-7xl font-bold text-white leading-[1.02] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              IKOSA
            </h1>
            <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-md">
              Explore Earth&apos;s living systems — water, forests, clean energy,
              climate, and global data — each filling the screen with its own
              live 3D world, neatly sorted into 5 categories.
            </p>

            {/* Primary Outlined Pill Button */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToCategories}
                className="inline-flex items-center gap-2.5 px-7 py-3 text-sm font-semibold text-white border border-white/80 hover:border-sky-300 hover:bg-sky-400/15 rounded-full transition-colors cursor-pointer"
              >
                <span>Take a tour</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('segment05')}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-teal-200 hover:text-white transition-colors cursor-pointer"
              >
                <Droplet className="w-4 h-4" />
                <span>Jump to Water 3D</span>
              </button>
            </div>

            {/* Quiet preview switcher — previews element 3D right across the full viewport */}
            <div className="pt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-200/75 mr-1">Preview 3D:</span>
              {(
                [
                  { id: 'earth-home', label: 'Earth' },
                  { id: 'water', label: 'Water' },
                  { id: 'forest', label: 'Forest' },
                  { id: 'energy', label: 'Energy' },
                  { id: 'climate', label: 'Climate' }
                ] as { id: ElementSceneId; label: string }[]
              ).map((item) => {
                const active = heroHoveredScene === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setHeroHoveredScene(item.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors cursor-pointer ${
                      active
                        ? 'bg-sky-400/28 border-sky-200 text-white'
                        : 'bg-[#011324]/65 border-white/25 text-slate-100/85 hover:border-white/60'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right-edge quick category rail */}
        <div className="hidden lg:flex flex-col items-center gap-3 absolute right-6 top-1/2 -translate-y-1/2 z-10 pointer-events-auto">
          {CATEGORIES.map((cat) => {
            const Icon = SCENE_ICONS[cat.modules[0].sceneId];
            return (
              <button
                key={cat.id}
                type="button"
                title={cat.label}
                aria-label={`Jump to ${cat.label}`}
                onClick={() => {
                  onChangeExplorerCategory(cat.id);
                  scrollToCategories();
                }}
                className="w-9 h-9 rounded-full border border-white/30 bg-[#011324]/70 hover:border-sky-300 hover:bg-sky-400/20 text-sky-100 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>

        {/* Bottom quiet summary line */}
        <div className="absolute bottom-5 inset-x-0 z-10 pointer-events-none">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between text-xs text-slate-200/75">
            <span>Drag anywhere on the 3D Earth to orbit</span>
            <span className="hidden sm:inline font-mono tabular-nums">
              {sources.length} sources · {datasets.length} datasets · {totalObsCount.toLocaleString()} observations
            </span>
          </div>
        </div>
      </section>

      {/* COMPACT SINGLE-SCREEN CATEGORY EXPLORER floating over the full-screen 3D Earth */}
      <section
        id="category-explorer"
        aria-label="Browse by Category"
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-12"
      >
        <div className="rounded-3xl border border-sky-200/18 bg-[#021222]/80 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-sky-200/14 pb-5">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Browse by Category
            </h2>
            <p className="text-sm text-teal-100/70">
              Pick a category to jump straight into its animated 3D world and live data.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenTestIngestion}
            className="self-start md:self-auto px-4 py-2 text-xs font-semibold text-teal-200 border border-teal-300/40 hover:border-teal-200 hover:bg-teal-400/10 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Data Ingestion Tool
          </button>
        </div>

        {/* 5 Clean Category Tabs */}
        <div
          role="tablist"
          aria-label="Platform Categories"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = cat.id === currentCat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => onChangeExplorerCategory(cat.id)}
                className={`px-4 py-2.5 text-sm font-medium rounded-full border transition-colors whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-teal-400 text-[#01202c] border-teal-300 font-semibold'
                    : 'bg-[#032c3b] text-slate-200 border-teal-200/15 hover:border-teal-300/50 hover:text-white'
                }`}
              >
                {cat.label}
                <span
                  className={`ml-2 text-xs tabular-nums ${
                    isSelected ? 'text-[#01202c]/70' : 'text-teal-300/70'
                  }`}
                >
                  {cat.modules.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Description */}
        <p className="text-sm text-slate-300">{currentCat.description}</p>

        {/* Single-Row / Compact Grid of Modules in Selected Category */}
        <div
          key={currentCat.id}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 ikosa-fade-up"
        >
          {currentCat.modules.map((mod) => {
            const Icon = SCENE_ICONS[mod.sceneId];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigateTab(mod.id)}
                className="group text-left rounded-2xl overflow-hidden border border-teal-200/15 hover:border-teal-300/60 bg-[#032a38] hover:bg-[#053547] transition-all flex flex-col justify-between p-5 min-h-[196px] cursor-pointer"
                style={{ backgroundImage: mod.bgGradient }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center bg-black/25 border border-white/15"
                      style={{ color: mod.accentHex }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {mod.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-teal-50/75 leading-relaxed line-clamp-3">
                      {mod.summary}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-3 border-t border-white/12 text-[11px] text-teal-100/75 flex items-center justify-between">
                  <span>{mod.defaultHighlights.slice(0, 2).join(' · ')}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Quiet inline summary metadata (Zero-Pill Discipline) */}
        <div className="pt-4 border-t border-teal-200/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{sources.length} global sources</span>
            <span aria-hidden="true">·</span>
            <span>{datasets.length} datasets</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{avgValidationRate}% validation rate</span>
            <span aria-hidden="true">·</span>
            <span>{recentJobs.length} completed ingestion jobs</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('datasets')}
            className="text-sky-300 hover:text-sky-200 font-medium inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Browse Dataset Catalogue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        </div>
      </section>
    </div>
  );
};
