/**
 * IKOSA — Full-Viewport Per-Element 3D Stage & Collapsible Category Dock
 *
 * Renders every pillar's representative live 3D animation across the ENTIRE
 * screen (`fixed inset-0`), so the whole UI is immersed in that pillar's world
 * (swirling ocean plume & bubbles for Water, misty forest for Forests, golden
 * wheat & windmill for Food, wind turbines for Energy, etc.), while the data
 * panels float cleanly over it below the fold.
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
    <>
      {/* FULL-SCREEN FIXED 3D CANVAS: fills 100% of the entire UI behind copy & data */}
      <div
        className="fixed inset-0 z-0"
        style={{ background: moduleItem.bgGradient }}
      >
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
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(100deg, rgba(1,18,28,0.72) 0%, rgba(1,24,36,0.34) 46%, rgba(1,20,30,0.08) 78%, rgba(1,18,28,0.28) 100%)'
        }}
      />

      {/* Full-Viewport Pillar Stage Overlay */}
      <section
        aria-label={`${moduleItem.title} 3D Stage`}
        className={`relative z-10 w-full flex flex-col justify-between transition-[min-height] duration-300 pointer-events-none ${
          isExpanded
            ? 'min-h-[calc(100vh-4rem)]'
            : 'min-h-[calc(100vh-4rem)]'
        }`}
      >
        {/* Minimal Left-Aligned Pillar Hero Copy + Top-Right Controls */}
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
            <div className="max-w-xl space-y-4 pointer-events-auto">
              <div className="flex items-center gap-2 text-xs font-medium text-teal-200/90">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>IKOSA Home</span>
                </button>
                <span aria-hidden="true">·</span>
                <span>{category.label}</span>
              </div>

              <h1
                className="text-4xl sm:text-6xl font-bold text-white tracking-tight leading-[1.06]"
                style={{ textWrap: 'balance' }}
              >
                {moduleItem.title}
              </h1>
              <p className="text-sm sm:text-base text-teal-50/88 leading-relaxed max-w-md">
                {moduleItem.summary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                {!isExpanded && (
                  <button
                    type="button"
                    onClick={onJumpToData}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white border border-white/80 hover:border-teal-300 hover:bg-teal-400/15 rounded-full transition-colors cursor-pointer"
                  >
                    <span>Explore Data</span>
                    <ArrowDown className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onToggleExpand}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-teal-100 bg-[#011824]/65 border border-white/30 hover:border-teal-300 rounded-full transition-colors whitespace-nowrap cursor-pointer"
                >
                  {isExpanded ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" />
                      <span>Show Data</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Pure 3D</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Unified Collapsible Control & Sibling Navigation Dock */}
        <div className="w-full flex flex-col items-center pb-5 px-4 pointer-events-auto">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            aria-expanded={!dockCollapsed}
            className="mb-1.5 inline-flex items-center gap-1 px-3 py-1 text-[11px] font-medium text-teal-100/90 bg-[#011a26]/85 border border-white/20 rounded-full hover:border-teal-300 transition-colors cursor-pointer"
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
            <div className="w-[min(960px,94vw)] flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-[#011a26]/88 border border-teal-200/20">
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
    </>
  );
};
