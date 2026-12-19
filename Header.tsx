/**
 * IKOSA — Minimal 3-Zone Top Navigation Bar
 *
 * Inspired by the "World's Creative Studio" reference aesthetic:
 * - Zone 1: Clean single-line brand wordmark ("IKOSA")
 * - Zone 2: 5 plain-English category links (Planet, Systems, Society, Analytics, Data)
 * - Zone 3: 1 sleek outlined action button ("Run Tests")
 * Zero 20-item dropdown clutter or header metadata chips.
 */

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  NavigationTab,
  getCategoryForTab
} from './navigationCatalog';

export type { NavigationTab };

interface HeaderProps {
  activeTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  onSelectCategory: (categoryId: CategoryId) => void;
  onOpenTestSuite: () => void;
  testPassRate?: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onSelectCategory,
  onOpenTestSuite
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeCategory = getCategoryForTab(activeTab)?.id ?? null;

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-16 bg-[#01222e]/92 border-b border-teal-200/12">
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => {
            onSelectTab('overview');
            setMobileOpen(false);
          }}
          className="text-lg font-bold tracking-tight text-white hover:text-teal-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          IKOSA
        </button>

        {/* Zone 2: 5 clean category links */}
        <nav
          aria-label="Categories"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-teal-300 font-semibold'
                    : 'text-slate-200/85 hover:text-white'
                }`}
              >
                {cat.shortLabel}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-teal-300 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 sleek outlined primary action (matches reference screenshot) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenTestSuite}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold text-white border border-white/55 hover:border-teal-300 hover:text-teal-200 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Run Tests
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-white border border-white/30 rounded-full hover:border-teal-300 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Category Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#01222e] border-b border-teal-200/15 px-5 py-4 space-y-2">
          <button
            type="button"
            onClick={() => {
              onSelectTab('overview');
              setMobileOpen(false);
            }}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'overview'
                ? 'bg-teal-400/20 text-teal-200'
                : 'text-slate-200 hover:bg-white/5'
            }`}
          >
            Home Studio
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onSelectCategory(cat.id);
                setMobileOpen(false);
              }}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between transition-colors ${
                activeCategory === cat.id
                  ? 'bg-teal-400/20 text-teal-200'
                  : 'text-slate-200 hover:bg-white/5'
              }`}
            >
              <span>{cat.label}</span>
              <span className="text-xs text-teal-300/70">{cat.modules.length}</span>
            </button>
          ))}
          <div className="pt-2 border-t border-teal-200/10">
            <button
              type="button"
              onClick={() => {
                onOpenTestSuite();
                setMobileOpen(false);
              }}
              className="w-full py-2.5 text-xs font-semibold text-white border border-white/50 rounded-full hover:border-teal-300 transition-colors"
            >
              Run Tests
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
