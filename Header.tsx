/**
 * IKOSA — Top Navigation Bar
 * Follows the 3-Zone Top Bar Contract from the Frontend Design Constitution:
 * Zone 1: Single text element wordmark
 * Zone 2: Concise single-line navigation links
 * Zone 3: Primary action button & role context
 */

import React from 'react';
import { UserRole } from '../types/intelligence';
import { CheckCircle2, ShieldCheck, Terminal, Globe2 } from 'lucide-react';

export type NavigationTab =
  | 'overview'
  | 'segment01'
  | 'segment02'
  | 'segment03'
  | 'segment04'
  | 'segment05'
  | 'segment06'
  | 'segment07'
  | 'segment08'
  | 'segment09'
  | 'segment10'
  | 'segment11'
  | 'segment12'
  | 'segment13'
  | 'segment14'
  | 'segment15'
  | 'segment16'
  | 'segment17'
  | 'segment18'
  | 'segment19'
  | 'segment20'
  | 'sources'
  | 'datasets'
  | 'ingestion'
  | 'quality'
  | 'geography';

interface HeaderProps {
  activeTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  onOpenTestSuite: () => void;
  currentRole: UserRole;
  onChangeRole: (role: UserRole) => void;
  testPassRate?: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onOpenTestSuite,
  currentRole,
  onChangeRole,
  testPassRate = 100
}) => {
  const isSegment01Active =
    activeTab === 'segment01' ||
    activeTab === 'sources' ||
    activeTab === 'datasets' ||
    activeTab === 'ingestion';

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm tracking-wider shadow-sm">
            IK
          </div>
          <button
            onClick={() => onSelectTab('overview')}
            className="text-left font-bold text-slate-100 hover:text-cyan-400 transition-colors whitespace-nowrap tracking-tight text-base sm:text-lg"
          >
            IKOSA Platform
          </button>
        </div>

        {/* Zone 2: Segment Fast Selector & Direct Nav */}
        <div className="flex items-center gap-2 overflow-x-auto">
          {/* Universal Segment Selector Dropdown */}
          <div className="flex items-center gap-1.5 text-xs text-slate-300 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5">
            <span className="text-slate-500 hidden sm:inline">Module:</span>
            <select
              value={
                isSegment01Active
                  ? 'segment01'
                  : activeTab === 'geography'
                  ? 'segment02'
                  : activeTab === 'quality'
                  ? 'segment03'
                  : activeTab
              }
              onChange={(e) => onSelectTab(e.target.value as NavigationTab)}
              className="bg-transparent text-cyan-400 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="overview" className="bg-slate-900 text-slate-200">Overview Dashboard</option>
              <optgroup label="Batch 1: Global Foundation" className="bg-slate-900 text-slate-400 font-normal">
                <option value="segment01" className="bg-slate-900 text-slate-200">01 · Global Data Intelligence</option>
                <option value="segment02" className="bg-slate-900 text-slate-200">02 · Global Geographic Intelligence</option>
                <option value="segment03" className="bg-slate-900 text-slate-200">03 · Scientific Quality & Integrity</option>
                <option value="segment04" className="bg-slate-900 text-slate-200">04 · Privacy & Data Governance</option>
                <option value="segment05" className="bg-slate-900 text-slate-200">05 · Water Intelligence</option>
              </optgroup>
              <optgroup label="Batch 2: Human Needs & Environment" className="bg-slate-900 text-slate-400 font-normal">
                <option value="segment06" className="bg-slate-900 text-slate-200">06 · Food Intelligence</option>
                <option value="segment07" className="bg-slate-900 text-slate-200">07 · Energy Intelligence</option>
                <option value="segment08" className="bg-slate-900 text-slate-200">08 · Health Intelligence</option>
                <option value="segment09" className="bg-slate-900 text-slate-200">09 · Climate Intelligence</option>
                <option value="segment10" className="bg-slate-900 text-slate-200">10 · Habitat Intelligence</option>
              </optgroup>
              <optgroup label="Batch 3: Circular, Human Dev & Graph" className="bg-slate-900 text-slate-400 font-normal">
                <option value="segment11" className="bg-slate-900 text-slate-200">11 · Circular Intelligence</option>
                <option value="segment12" className="bg-slate-900 text-slate-200">12 · Employment Intelligence</option>
                <option value="segment13" className="bg-slate-900 text-slate-200">13 · Education Intelligence</option>
                <option value="segment14" className="bg-slate-900 text-slate-200">14 · Interdependency Graph</option>
                <option value="segment15" className="bg-slate-900 text-slate-200">15 · Predictive Intelligence</option>
              </optgroup>
              <optgroup label="Batch 4: Scenarios, Life, Earth & Impact" className="bg-slate-900 text-slate-400 font-normal">
                <option value="segment16" className="bg-slate-900 text-slate-200">16 · Scenario Intelligence</option>
                <option value="segment17" className="bg-slate-900 text-slate-200">17 · Intervention Optimisation</option>
                <option value="segment18" className="bg-slate-900 text-slate-200">18 · Animal Life Intelligence</option>
                <option value="segment19" className="bg-slate-900 text-slate-200">19 · Earth Regeneration</option>
                <option value="segment20" className="bg-slate-900 text-slate-200">20 · Accountability & Impact</option>
              </optgroup>
            </select>
          </div>

          {/* Quick Core Tabs on Wide Screens */}
          <nav className="hidden xl:flex items-center gap-2 text-xs font-medium text-slate-400">
            <button
              onClick={() => onSelectTab('segment11')}
              className={`whitespace-nowrap px-2 py-1 rounded transition-colors ${
                activeTab === 'segment11' ? 'bg-emerald-950 text-emerald-400 font-bold' : 'hover:text-slate-200'
              }`}
            >
              Circular
            </button>
            <button
              onClick={() => onSelectTab('segment12')}
              className={`whitespace-nowrap px-2 py-1 rounded transition-colors ${
                activeTab === 'segment12' ? 'bg-sky-950 text-sky-400 font-bold' : 'hover:text-slate-200'
              }`}
            >
              Employment
            </button>
            <button
              onClick={() => onSelectTab('segment13')}
              className={`whitespace-nowrap px-2 py-1 rounded transition-colors ${
                activeTab === 'segment13' ? 'bg-purple-950 text-purple-400 font-bold' : 'hover:text-slate-200'
              }`}
            >
              Education
            </button>
            <button
              onClick={() => onSelectTab('segment14')}
              className={`whitespace-nowrap px-2 py-1 rounded transition-colors ${
                activeTab === 'segment14' ? 'bg-indigo-950 text-indigo-400 font-bold' : 'hover:text-slate-200'
              }`}
            >
              Graph
            </button>
            <button
              onClick={() => onSelectTab('segment15')}
              className={`whitespace-nowrap px-2 py-1 rounded transition-colors ${
                activeTab === 'segment15' ? 'bg-emerald-950 text-emerald-400 font-bold' : 'hover:text-slate-200'
              }`}
            >
              Predictive
            </button>
          </nav>
        </div>

        {/* Zone 3: Primary Action & Role Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5">
            <span className="text-slate-500">Role:</span>
            <select
              value={currentRole}
              onChange={(e) => onChangeRole(e.target.value as UserRole)}
              className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer"
            >
              <option value="public_observer" className="bg-slate-900">Public Observer</option>
              <option value="community_participant" className="bg-slate-900">Community Participant</option>
              <option value="scientific_researcher" className="bg-slate-900">Scientific Researcher</option>
              <option value="institutional_custodian" className="bg-slate-900">Institutional Custodian</option>
              <option value="government_auditor" className="bg-slate-900">Government Auditor</option>
              <option value="data_protection_officer" className="bg-slate-900">Data Protection Officer</option>
              <option value="platform_administrator" className="bg-slate-900">Platform Administrator</option>
            </select>
          </div>

          <button
            onClick={onOpenTestSuite}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shadow-sm shadow-cyan-950/40"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Tests</span>
            <span className="font-mono text-[10px] bg-cyan-500/30 text-slate-950 px-1.5 py-0.5 rounded font-bold">
              {testPassRate}% PASS
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
