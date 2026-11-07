/**
 * IKOSA — Segment 13: Education Intelligence View
 * 
 * Global educational access, quality metrics, infrastructure readiness,
 * low-bandwidth offline learning, learning assessments, and education-to-work pathways.
 * 
 * Invariants:
 * - Physical facility existence is never treated as proof of educational quality
 * - Credentials alone are never equated with current practical competencies
 * - Strict student-privacy guarantee (Zero surveillance / telemetry)
 * - Preserves testing methodologies across PISA, TIMSS, EGRA
 */

import React, { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  School,
  Wifi,
  Sparkles,
  Award,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Globe,
  Radio
} from 'lucide-react';
import {
  BENCHMARK_EDUCATIONAL_ACCESS,
  BENCHMARK_EDUCATION_INFRASTRUCTURE,
  BENCHMARK_LEARNING_ASSESSMENTS,
  BENCHMARK_ACCESSIBLE_LEARNING_PATHS,
  BENCHMARK_VERIFIED_CREDENTIALS,
  BENCHMARK_EDUCATION_TO_EMPLOYMENT
} from '../data/batch3Data';

type SubTab =
  | 'access'
  | 'infrastructure'
  | 'outcomes'
  | 'accessible_learning'
  | 'credentials'
  | 'pathways';

export const Segment13EducationView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('access');

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
                PILLAR 09 · SEGMENT 13
              </span>
              <span className="text-xs text-slate-400">UNESCO UIS & World Bank EdStats Aligned</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
              <GraduationCap className="w-6 h-6 text-purple-400" />
              Education Intelligence & Learning Systems
            </h1>
            <p className="text-sm text-slate-400 max-w-3xl">
              Monitors educational equity, school infrastructure, foundational learning poverty,
              zero-surveillance accessible digital learning pathways, and verified transitions into sustainable employment.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs">
            <div>
              <div className="text-slate-500 font-medium">Digital Edge Bandwidth</div>
              <div className="text-lg font-bold text-emerald-400">&lt; 35 kbps</div>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <div className="text-slate-500 font-medium">Student Surveillance</div>
              <div className="text-lg font-bold text-purple-400">Zero Invariant</div>
            </div>
          </div>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center gap-1 overflow-x-auto border-t border-slate-800/80 mt-6 pt-3 text-xs font-medium">
          <button
            onClick={() => setActiveSubTab('access')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'access'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            Educational Access & Equity
          </button>
          <button
            onClick={() => setActiveSubTab('infrastructure')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'infrastructure'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <School className="w-3.5 h-3.5" />
            School Infrastructure
          </button>
          <button
            onClick={() => setActiveSubTab('outcomes')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'outcomes'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Learning Assessments (PISA/EGRA)
          </button>
          <button
            onClick={() => setActiveSubTab('accessible_learning')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'accessible_learning'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            Low-Bandwidth Accessible Curricula
          </button>
          <button
            onClick={() => setActiveSubTab('credentials')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'credentials'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            Skill Verification & Field Audits
          </button>
          <button
            onClick={() => setActiveSubTab('pathways')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'pathways'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <ArrowRight className="w-3.5 h-3.5" />
            Education-to-Employment
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: EDUCATIONAL ACCESS */}
      {activeSubTab === 'access' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BENCHMARK_EDUCATIONAL_ACCESS.map((a) => (
              <div key={a.countryCode} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-mono text-purple-400">{a.countryCode} · {a.reportingYear}</span>
                    <h3 className="font-semibold text-slate-100 text-sm mt-0.5">{a.regionName}</h3>
                  </div>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                    Public: {a.publicSpendingShareOfGdpPercent}% GDP
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono">
                  <div>
                    <div className="text-slate-500 text-[10px]">Primary Enrolment</div>
                    <div className="text-slate-200 font-bold">{a.primaryNetEnrolmentRatePercent}%</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Lower Secondary</div>
                    <div className="text-slate-200 font-bold">{a.lowerSecondaryNetEnrolmentPercent}%</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Vocational Track</div>
                    <div className="text-cyan-400 font-bold">{a.vocationalTrainingSharePercent}%</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Gender Parity Index</div>
                    <div className="text-emerald-400 font-bold">{a.genderParityIndexEnrolment}</div>
                  </div>
                </div>

                <div className="text-xs space-y-1.5 text-slate-400">
                  <div className="flex justify-between">
                    <span>Rural-to-Urban Parity:</span>
                    <span className="font-mono text-slate-200">{a.ruralToUrbanEnrolmentRatio}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Out of School Children:</span>
                    <span className="font-mono text-rose-400">{a.outOfSchoolChildrenThousands}k</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Household Cost Burden:</span>
                    <span className="font-mono text-slate-200">{a.householdEducationCostShareOfIncomePercent}% income</span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-800 truncate">
                  Source: {a.dataAttribution}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: INFRASTRUCTURE */}
      {activeSubTab === 'infrastructure' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENCHMARK_EDUCATION_INFRASTRUCTURE.map((inst) => (
              <div key={inst.institutionId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[11px] font-mono text-purple-400">{inst.countryCode}</span>
                    <h4 className="font-semibold text-slate-100 text-sm mt-0.5">{inst.institutionName}</h4>
                  </div>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                    {inst.institutionType.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-3 rounded border border-slate-800 font-mono">
                  <div>
                    <div className="text-slate-500 text-[10px]">Pupil:Teacher Ratio</div>
                    <div className="text-slate-200 font-bold">{inst.pupilToQualifiedTeacherRatio}:1</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Internet Speed</div>
                    <div className={inst.highSpeedInternetConnectivity ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                      {inst.highSpeedInternetConnectivity ? 'Connected High-Speed' : 'Disconnected'}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <CheckCircle2 className={`w-3.5 h-3.5 ${inst.electricityAccess ? 'text-emerald-400' : 'text-rose-400'}`} />
                    <span>Grid Electricity: {inst.electricityAccess ? 'Yes' : 'No'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <CheckCircle2 className={`w-3.5 h-3.5 ${inst.cleanDrinkingWaterAvailable ? 'text-emerald-400' : 'text-rose-400'}`} />
                    <span>Clean Water: {inst.cleanDrinkingWaterAvailable ? 'Yes' : 'No'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <CheckCircle2 className={`w-3.5 h-3.5 ${inst.accessibleToPersonsWithDisabilities ? 'text-emerald-400' : 'text-amber-400'}`} />
                    <span>Disability Access: {inst.accessibleToPersonsWithDisabilities ? 'Full' : 'Inaccessible'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <CheckCircle2 className={`w-3.5 h-3.5 ${inst.disasterResilientStructure ? 'text-emerald-400' : 'text-amber-400'}`} />
                    <span>Disaster Resilient: {inst.disasterResilientStructure ? 'Yes' : 'No'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: LEARNING OUTCOMES */}
      {activeSubTab === 'outcomes' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENCHMARK_LEARNING_ASSESSMENTS.map((l) => (
              <div key={l.assessmentCode} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[11px] font-mono text-purple-400">{l.countryCode} · {l.administrationYear}</span>
                    <h4 className="font-semibold text-slate-100 text-sm mt-0.5">{l.standardName}</h4>
                  </div>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                    {l.targetGradeOrAgeCohort}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs bg-slate-950 p-3 rounded border border-slate-800 font-mono text-center">
                  <div>
                    <div className="text-slate-500 text-[10px]">Mean Scale Score</div>
                    <div className="text-slate-200 font-bold text-sm">{l.meanScaleScore}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Low Baseline</div>
                    <div className="text-slate-400 font-bold text-sm">{l.benchmarkLowPerformanceThreshold}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Below Proficiency</div>
                    <div className="text-rose-400 font-bold text-sm">{l.studentsBelowBasicProficiencyPercent}%</div>
                  </div>
                </div>

                <div className="text-xs space-y-1 text-slate-400">
                  <div className="flex justify-between">
                    <span>Socioeconomic Equity Gradient:</span>
                    <span className="font-mono text-slate-200">{l.socioeconomicScoreGradientSlope} pts</span>
                  </div>
                  <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-800">
                    Methodology: {l.testingMethodologyPreserved}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Audit: {l.independentAuditAgency}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: ACCESSIBLE LEARNING */}
      {activeSubTab === 'accessible_learning' && (
        <div className="space-y-4">
          <div className="bg-purple-950/30 border border-purple-800/60 rounded-xl p-4 text-xs text-purple-200 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-slate-100">Zero-Surveillance Learning Guarantee:</span> All modules
              execute on low-cost edge hardware, transmit zero student behavioural telemetry, and consume less than 35 kbps
              bandwidth to ensure universal rural accessibility.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENCHMARK_ACCESSIBLE_LEARNING_PATHS.map((p) => (
              <div key={p.pathwayId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[11px] font-mono text-purple-400 uppercase">
                      {p.subjectDomain.replace(/_/g, ' ')}
                    </span>
                    <h4 className="font-semibold text-slate-100 text-sm mt-0.5">{p.curriculumTitle}</h4>
                  </div>
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded font-mono">
                    {p.bandwidthRequirementKbps} kbps Edge
                  </span>
                </div>

                <div className="text-xs space-y-1.5 text-slate-400">
                  <div className="flex justify-between">
                    <span>Pedagogical Modality:</span>
                    <span className="font-mono text-slate-200">{p.pedagogicalModality.replace(/_/g, ' ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Available Languages:</span>
                    <span className="font-mono text-cyan-400">{p.availableLanguages.join(', ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Study Time:</span>
                    <span className="font-mono text-slate-200">{p.estimatedStudyHours} Hours</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-slate-800 text-[11px]">
                    <span>Open Educational License:</span>
                    <span className="font-mono text-slate-300">{p.openEducationalResourceLicense}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 5: CREDENTIALS */}
      {activeSubTab === 'credentials' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENCHMARK_VERIFIED_CREDENTIALS.map((c) => (
              <div key={c.credentialSchemaId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[11px] font-mono text-purple-400">{c.countryCode} · {c.frameworkLevel}</span>
                    <h4 className="font-semibold text-slate-100 text-sm mt-0.5">{c.qualificationTitle}</h4>
                  </div>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                    Renewal: {c.expirationOrRenewalCadenceYears}yr
                  </span>
                </div>

                <div className="text-xs space-y-1.5 text-slate-400">
                  <div className="flex justify-between">
                    <span>Issuing Authority:</span>
                    <span className="font-mono text-slate-200">{c.issuingAuthority}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Practical Field Exam Included:</span>
                    <span className={c.practicalFieldAssessmentIncluded ? 'text-emerald-400 font-semibold' : 'text-amber-400'}>
                      {c.practicalFieldAssessmentIncluded ? 'Mandatory Field Audit' : 'Paper Credential Only'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-800">
                    Standard: {c.competencyStandardAligned}
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono">
                    Signature: {c.cryptographicSignatureAlgorithm}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 6: PATHWAYS */}
      {activeSubTab === 'pathways' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENCHMARK_EDUCATION_TO_EMPLOYMENT.map((p) => (
              <div key={p.pathwayId} className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[11px] font-mono text-purple-400">{p.targetISCOOccupationCode}</span>
                    <h4 className="font-semibold text-slate-100 text-sm mt-0.5">{p.targetJobTitle}</h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    {p.graduatePlacementRatePercent}% Placement
                  </span>
                </div>

                <div className="text-xs text-slate-300 bg-slate-950 p-3 rounded border border-slate-800 space-y-1">
                  <div className="text-slate-500 text-[10px]">Academic Track:</div>
                  <div className="font-medium">{p.educationalTrack}</div>
                  <div className="flex justify-between pt-2 border-t border-slate-800/80 font-mono text-slate-300">
                    <span>Median Starting Salary:</span>
                    <span className="text-emerald-400">${p.medianStartingSalaryUsd.toLocaleString()}/yr</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Work Apprenticeship: Yes</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Green Skills Module: Yes</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
