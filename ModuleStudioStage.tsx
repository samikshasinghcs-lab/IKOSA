/**
 * IKOSA — Per-Element 3D Animated Stage & Collapsible Category Dock
 *
 * Displayed at the top of every module view so every element (Water, Forest,
 * Energy, Climate, Wildlife, etc.) renders its own live 3D animation right in
 * context, with a single-click sibling module bar and collapsible Full-3D mode.
 */

import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  ArrowLeft,
  ArrowDown
} from 'lucide-react';
import {
  CategoryGroup,
  ModuleItem,
  NavigationTab
} from './navigationCatalog';
import { ElementScene3D } from './ElementScene3D';

interface ModuleStudioStageProps {
  moduleItem: ModuleItem;
  category: CategoryGroup;
  onSelectTab: (tab: NavigationTab) => void;
  onBackHome: () => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onJumpToData: () => void;
}

export const ModuleStudioStage: React.FC<ModuleStudioStageProps> = ({
  moduleItem,
  category,
  onSelectTab,
  onBackHome,
  isExpanded,
  onToggleExpand,
  onJumpToData
}) => {
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  return (
    <section
      aria-label={`${moduleItem.title} 3D Stage`}
      className={`relative w-full overflow-hidden transition-[height] duration-300 border-b border-teal-200/15 ${
        isExpanded
          ? 'h-[calc(100vh-4rem)] min-h-[540px]'
          : 'h-[340px] sm:h-[390px]'
      }`}
      style={{ background: moduleItem.bgGradient }}
    >
      {/* Dedicated WebGL 3D Canvas */}
      <div className="absolute inset-0">
        <ElementScene3D
          sceneId={moduleItem.sceneId}
          fallbackGradient={moduleItem.bgGradient}
          speedMultiplier={speed}
          paused={paused}
        />
      </div>

      {/* Subtle directional readability scrim (no backdrop-blur over WebGL) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(100deg, rgba(1,22,32,0.82) 0%, rgba(1,28,39,0.42) 48%, rgba(1,22,32,0.12) 84%, rgba(1,22,32,0.38) 100%)'
        }}
      />

      {/* Minimal Top-Left Copy Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-7 sm:pt-9 pointer-events-none">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="max-w-lg space-y-2.5 pointer-events-auto">
            <div className="flex items-center gap-2 text-xs font-medium text-teal-200/90">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Categories</span>
              </button>
              <span aria-hidden="true">·</span>
              <span>{category.label}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              {moduleItem.title}
            </h1>
            <p className="text-sm text-teal-50/85 leading-relaxed max-w-md">
              {moduleItem.summary}
            </p>
          </div>

          {/* Right compact action buttons */}
          <div className="flex items-center gap-2 pointer-events-auto shrink-0">
            <button
              type="button"
              onClick={onToggleExpand}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#01202c]/80 border border-white/30 hover:border-teal-300 rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              {isExpanded ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Show Data</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Full 3D</span>
                </>
              )}
            </button>
            {!isExpanded && (
              <button
                type="button"
                onClick={onJumpToData}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-teal-200 bg-[#01202c]/80 border border-teal-300/35 hover:border-teal-200 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                <ArrowDown className="w-3.5 h-3.5" />
                <span>Data View</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Unified Collapsible Bottom Control & Sibling Navigation Dock */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-[min(960px,94vw)] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          aria-expanded={!dockCollapsed}
          className="mb-1.5 inline-flex items-center gap-1 px-3 py-1 text-[11px] font-medium text-teal-100/90 bg-[#011d28]/90 border border-white/20 rounded-full hover:border-teal-300 transition-colors cursor-pointer"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3 h-3" />
              <span>Show Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3 h-3" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-[#011d28]/92 border border-teal-200/20">
            {/* Sibling modules in this category (1-click switching!) */}
            <div className="flex flex-wrap items-center gap-1">
              {category.modules.map((sib) => {
                const isActive = sib.id === moduleItem.id;
                return (
                  <button
                    key={sib.id}
                    type="button"
                    onClick={() => onSelectTab(sib.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-teal-400 text-[#01202c] font-semibold'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {sib.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play 3D animation' : 'Pause 3D animation'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/25 text-white hover:border-teal-300 transition-colors cursor-pointer"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>

              <label className="flex items-center gap-1.5 text-[11px] text-teal-100/80">
                <span className="hidden sm:inline">Speed</span>
                <select
                  aria-label="Animation speed"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="bg-[#022a38] border border-white/20 rounded-full px-2 py-1 text-[11px] text-white focus:outline-none cursor-pointer"
                >
                  <option value={0.5}>0.5×</option>
                  <option value={1}>1×</option>
                  <option value={1.8}>1.8×</option>
                </select>
              </label>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
