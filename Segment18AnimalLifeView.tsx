/**
 * IKOSA — Segment 18: Animal Life Intelligence View
 * 
 * Global Animal Life Intelligence system recognizing animals as living beings with
 * independent welfare requirements. Covers companion animals, livestock, wildlife,
 * aquatic life, and endangered/migratory populations with sensitive-location protections.
 * 
 * Invariants:
 * - Animal welfare is audited as an independent dimension, never reduced to economic yield.
 * - Sensitive endangered species locations are withheld from unauthorised public views.
 * - Preserves species-specific biological requirements across the Five Freedoms.
 */

import React, { useState } from 'react';
import {
  PawPrint,
  Heart,
  Shield,
  Eye,
  AlertTriangle,
  Compass,
  Fish,
  Trees,
  CheckCircle2,
  Info,
  Lock,
  Search
} from 'lucide-react';
import {
  BENCHMARK_ANIMAL_POPULATIONS,
  BENCHMARK_ANIMAL_WELFARE_ASSESSMENTS
} from '../data/batch4Data';
import { AnimalLifeCategory, AnimalPopulationRecord } from '../types/batch4';

export const Segment18AnimalLifeView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeAnimalId, setActiveAnimalId] = useState<string>('ani_pop_01_elephant');

  const activeAnimal =
    BENCHMARK_ANIMAL_POPULATIONS.find((a) => a.recordId === activeAnimalId) || BENCHMARK_ANIMAL_POPULATIONS[0];

  const filteredAnimals = BENCHMARK_ANIMAL_POPULATIONS.filter((a) => {
    const matchesCategory = selectedCategory === 'all' || a.category === selectedCategory;
    const matchesSearch =
      a.speciesCommonName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.scientificTaxon.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.geographicHabitatRegion.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-amber-800/60 bg-amber-950/30 p-3 text-xs text-amber-200">
        Species and welfare entries are illustrative benchmark fixtures, not current verified population observations or independent welfare audits. Sensitive habitat locations are withheld in this build because authenticated access controls are not available.
      </div>
      {/* Module Header */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
                DEDICATED LIFE SYSTEM · SEGMENT 18
              </span>
              <span className="text-xs text-slate-400">Evidence schema · source verification pending</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
              <PawPrint className="w-6 h-6 text-orange-400" />
              Animal Life Intelligence & Species Welfare
            </h1>
            <p className="text-sm text-slate-400 max-w-3xl">
              Recognises animals as sentient living beings with independent welfare requirements. Monitors
              species distribution, Five Freedoms welfare audits, veterinary coverage, and poaching prevention.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs">
            <div>
              <div className="text-slate-500 font-medium">Sensitive Locations</div>
              <div className="text-lg font-bold text-emerald-400">Strictly Obfuscated</div>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <div className="text-slate-500 font-medium">Welfare Invariant</div>
              <div className="text-lg font-bold text-orange-400">Independent of Yield</div>
            </div>
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 mt-6 pt-4 text-xs">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search species by common name, scientific taxon, or biome..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-500">Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 font-mono text-xs focus:outline-none"
            >
              <option value="all">All 7 Animal Domains</option>
              <option value="companion_animals">Companion Animals</option>
              <option value="livestock">Livestock</option>
              <option value="wildlife">Wildlife</option>
              <option value="aquatic_animals">Aquatic Animals</option>
              <option value="endangered_species">Endangered Species</option>
              <option value="migratory_species">Migratory Species</option>
              <option value="disaster_affected_animals">Disaster Affected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid: Species Browser vs Welfare & Habitat Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Species Browser List (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-slate-200">Monitored Species ({filteredAnimals.length})</span>
            <span className="text-[11px] font-mono text-slate-500">Select to inspect</span>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {filteredAnimals.map((a) => (
              <div
                key={a.recordId}
                onClick={() => setActiveAnimalId(a.recordId)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                  activeAnimal.recordId === a.recordId
                    ? 'bg-orange-950/40 border-orange-500 shadow-sm'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-orange-400 uppercase tracking-wider">
                      {a.category.replace(/_/g, ' ')}
                    </span>
                    <h4 className="font-semibold text-slate-100 text-xs mt-0.5">{a.speciesCommonName}</h4>
                    <span className="text-[10px] italic text-slate-400">{a.scientificTaxon}</span>
                  </div>
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded font-mono uppercase ${
                      a.iucnRedListStatus === 'critically_endangered'
                        ? 'bg-rose-950 text-rose-300 border border-rose-800'
                        : 'bg-slate-800 text-slate-300 border border-slate-700'
                    }`}
                  >
                    {a.iucnRedListStatus.replace(/_/g, ' ')}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2 text-[10px] text-slate-500 font-mono">
                  <span>Trend: {a.populationTrend}</span>
                  <span>Pop: {a.populationEstimate.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Animal Details & Welfare Audit (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono uppercase bg-orange-950 text-orange-300 border border-orange-800 px-2 py-0.5 rounded">
                    {activeAnimal.category.replace(/_/g, ' ')}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Territories: {activeAnimal.countryCodes.join(', ')}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-100 mt-1">{activeAnimal.speciesCommonName}</h3>
                <span className="text-xs italic text-slate-400">{activeAnimal.scientificTaxon}</span>
              </div>

              {activeAnimal.sensitiveLocationProtected && (
                <div className="flex items-center gap-1.5 bg-slate-950 border border-emerald-900/80 text-emerald-400 text-xs px-3 py-1.5 rounded-lg font-mono">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Sensitive Location Obfuscated</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-center">
              <div>
                <div className="text-slate-500 text-[10px]">Population Size</div>
                <div className="text-slate-100 font-bold">{activeAnimal.populationEstimate.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">Population Trend</div>
                <div className="text-cyan-400 font-bold uppercase">{activeAnimal.populationTrend}</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">Veterinary Proximity</div>
                <div className="text-amber-400 font-bold">{activeAnimal.veterinaryAccessKilometers} km</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">Human-Wildlife Conflict</div>
                <div className="text-slate-200 font-bold">{activeAnimal.humanWildlifeConflictIncidentsAnnual}/yr</div>
              </div>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs space-y-1">
              <span className="text-slate-400 font-medium">Biophysical Habitat: </span>
              <span className="text-slate-200">{activeAnimal.geographicHabitatRegion}</span>
              <div className="text-[11px] text-slate-500 pt-1">
                Data Source: {activeAnimal.dataAttribution}
              </div>
            </div>
          </div>

          {/* Five Freedoms Welfare Audit Cards */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
            <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400" />
              Five Freedoms Animal Welfare Audits
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BENCHMARK_ANIMAL_WELFARE_ASSESSMENTS.map((welf) => (
                <div key={welf.assessmentId} className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 space-y-3 text-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono text-orange-400 uppercase">{welf.category.replace(/_/g, ' ')}</span>
                      <h5 className="font-bold text-slate-200 text-xs mt-0.5">{welf.subjectDescription}</h5>
                    </div>
                    <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded font-mono">
                      {welf.independentWelfareAuditGrade.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
                    <div className="bg-slate-900 p-1.5 rounded">
                      <div className="text-[9px] text-slate-500">Nutrition</div>
                      <div className="text-emerald-400 font-bold">{welf.nutritionScore}/100</div>
                    </div>
                    <div className="bg-slate-900 p-1.5 rounded">
                      <div className="text-[9px] text-slate-500">Hydration</div>
                      <div className="text-cyan-400 font-bold">{welf.hydrationScore}/100</div>
                    </div>
                    <div className="bg-slate-900 p-1.5 rounded">
                      <div className="text-[9px] text-slate-500">Freedom</div>
                      <div className="text-orange-400 font-bold">{welf.behaviouralFreedomScore}/100</div>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 space-y-1">
                    <div className="flex justify-between">
                      <span>Veterinary Treatment:</span>
                      <span className="font-mono text-slate-200 uppercase">{welf.veterinaryTreatmentAvailability.replace(/_/g, ' ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Disaster Preparedness:</span>
                      <span className="font-mono text-slate-200 uppercase">{welf.disasterProtectionPreparedness}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
