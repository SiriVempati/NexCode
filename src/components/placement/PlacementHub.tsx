import React, { useState } from 'react';
import { COMPANY_PREPARATION_HUBS } from '../../services/mockData';
import { CompanyPrep } from '../../types';
import { EXTRA_COMPANY_HUBS } from './moreCompanies';
import { PlacementActivities } from './PlacementActivities';
import { HrManagerialBank } from './HrManagerialBank';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  Building2,
  CheckCircle,
  FileText,
  Code2,
  Users,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  HelpCircle,
  Clock,
  ArrowLeft,
  Award,
} from 'lucide-react';

const ALL_COMPANIES: CompanyPrep[] = [...COMPANY_PREPARATION_HUBS, ...EXTRA_COMPANY_HUBS];

export const PlacementHub: React.FC = () => {
  const { user, addXP } = useAuth();
  const { setSelectedProblemId, setCurrentView, setIsAIAssistantOpen, setAiAssistantTab } = useApp();

  const [activeCompany, setActiveCompany] = useState<CompanyPrep>(ALL_COMPANIES[0]);
  const [activeTab, setActiveTab] = useState<'overview' | 'pattern' | 'questions' | 'coding' | 'hr' | 'activities'>('overview');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showAnswers, setShowAnswers] = useState<Record<string, boolean>>({});

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-slate-900 to-indigo-950 border border-slate-800 p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30">
            <Building2 className="w-4 h-4 text-brand-400" />
            <span>Company-Wise Placement Hub</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Crack Campus & Off-Campus <span className="text-brand-400">Recruitment</span>
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Tailored preparation modules for top tech companies (TCS, Infosys, Wipro, Accenture, Cognizant, Microsoft, Amazon, Google, Zoho, Flipkart and more). Review exact recruitment patterns, verified previous year papers, technical interview questions, and mock coding rounds.
          </p>
        </div>
      </div>

      {/* Company Selector Horizontal Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {ALL_COMPANIES.map(comp => {
          const isSelected = comp.id === activeCompany.id;
          return (
            <button
              key={comp.id}
              onClick={() => {
                setActiveCompany(comp);
                setActiveTab('overview');
              }}
              className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3.5 group ${
                isSelected
                  ? 'bg-brand-600/20 border-brand-500 text-white shadow-lg'
                  : 'bg-navy-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="text-3xl p-2 rounded-lg bg-slate-800 border border-slate-700 group-hover:scale-105 transition-transform">
                {comp.logo}
              </span>
              <div className="truncate">
                <p className="font-bold text-sm truncate">{comp.name}</p>
                <p className="text-[10px] text-slate-400 capitalize">{comp.tier} Tier</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Company Dashboard */}
      <div className="rounded-2xl bg-navy-900 border border-slate-800 overflow-hidden shadow-2xl">
        {/* Company Header */}
        <div className="p-6 border-b border-slate-800 bg-navy-950/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="text-4xl p-3 bg-slate-800 rounded-2xl border border-slate-700">
              {activeCompany.logo}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span>{activeCompany.name}</span>
                <span className="text-xs bg-brand-500/20 text-brand-400 font-semibold px-2.5 py-0.5 rounded-full border border-brand-500/30">
                  {activeCompany.tier} Hiring
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">{activeCompany.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setIsAIAssistantOpen(true);
                setAiAssistantTab('tutor');
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent-purple" />
              <span>AI Company Coach</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center border-b border-slate-800 bg-navy-900 px-6 text-xs font-semibold overflow-x-auto">
          {[
            { id: 'overview', label: 'Hiring Process & Eligibility' },
            { id: 'pattern', label: 'Exam Pattern' },
            { id: 'questions', label: 'Verified Questions vs Practice' },
            { id: 'coding', label: 'Coding Assessment Rounds' },
            { id: 'hr', label: 'HR & Managerial Questions' },
            { id: 'activities', label: 'Prep Activities' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3.5 border-b-2 whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'border-brand-500 text-brand-400 font-bold bg-brand-500/5'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Body */}
        <div className="p-8 space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Eligibility Criteria */}
              <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 space-y-2">
                <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">
                  Academic Eligibility Criteria
                </span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {activeCompany.eligibilityCriteria}
                </p>
              </div>

              {/* Hiring Stages */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-white">Recruitment Pipeline:</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {activeCompany.hiringProcess.map((round, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white">{round.roundName}</span>
                        <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                          <Clock className="w-3 h-3" /> {round.duration}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{round.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pattern' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white">Online Test Assessment Blueprint:</h3>
              <div className="rounded-xl border border-slate-800 overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-800 text-slate-300 font-semibold border-b border-slate-700">
                    <tr>
                      <th className="p-3">Assessment Section</th>
                      <th className="p-3">Questions Count</th>
                      <th className="p-3">Time Allotted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-200">
                    {activeCompany.assessmentPattern.map((p, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40">
                        <td className="p-3 font-medium text-white">{p.section}</td>
                        <td className="p-3">{p.questionCount} Questions</td>
                        <td className="p-3 font-mono">{p.durationMins} Minutes</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'questions' && (
            <div className="space-y-6">
              {/* Notice Requirement 8: Clearly distinguish verified from practice */}
              <div className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-800/50 flex items-center gap-3 text-xs text-blue-200">
                <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" />
                <span>
                  <strong>Integrity Guarantee:</strong> NexCode explicitly tags authentic verified previous year exam questions with a <span className="bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-bold">Verified PYQ</span> badge and exact year source.
                </span>
              </div>

              <div className="space-y-4">
                {activeCompany.sampleQuestions.map((q, idx) => {
                  const isVisible = showAnswers[q.id];

                  return (
                    <div key={q.id} className="p-5 rounded-xl bg-slate-800/40 border border-slate-700/60 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-400">{q.round}</span>
                        {q.isVerifiedPreviousYear ? (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" />
                            {q.yearSource || 'Verified Previous Year'}
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-500/20 text-brand-400">
                            Simulated Practice Question
                          </span>
                        )}
                      </div>

                      <p className="text-xs font-semibold text-white">{q.question}</p>

                      {q.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                          {q.options.map((opt, i) => (
                            <button
                              key={i}
                              onClick={() => setSelectedAnswers(prev => ({ ...prev, [q.id]: opt }))}
                              className={`p-2.5 rounded-lg border text-xs text-left transition-all ${
                                selectedAnswers[q.id] === opt
                                  ? 'bg-brand-600/30 border-brand-500 text-brand-300 font-semibold'
                                  : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-700'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}

                      <div className="pt-2 flex items-center justify-between">
                        <button
                          onClick={() => setShowAnswers(prev => ({ ...prev, [q.id]: !isVisible }))}
                          className="text-xs text-brand-400 hover:text-brand-300 font-semibold"
                        >
                          {isVisible ? 'Hide Solution & Explanation' : 'Reveal Official Answer'}
                        </button>
                      </div>

                      {isVisible && (
                        <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs space-y-1 animate-fadeIn">
                          <p className="font-bold text-emerald-400">Correct Answer: {q.answer}</p>
                          <p className="text-slate-300 text-[11px]">{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'coding' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white">Company Coding Challenges:</h3>
              <div className="space-y-3">
                {activeCompany.codingRoundQuestions.map(codeQ => (
                  <div
                    key={codeQ.id}
                    className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-white text-sm">{codeQ.title}</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-400">
                          {codeQ.difficulty}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{codeQ.description}</p>
                      <div className="flex gap-1.5 mt-2">
                        {codeQ.tags.map(t => (
                          <span key={t} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedProblemId('prob-1');
                        setCurrentView('arena');
                      }}
                      className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shrink-0 shadow transition-all"
                    >
                      Solve in Arena
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'activities' && <PlacementActivities company={activeCompany} />}

          {activeTab === 'hr' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white">Behavioral & Technical HR Questions:</h3>
              <div className="space-y-4">
                {activeCompany.hrQuestions.map((hr, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-800/40 border border-slate-700 space-y-2">
                    <p className="font-bold text-white text-xs">{hr.question}</p>
                    <p className="text-amber-400 text-xs font-semibold">
                      💡 Pro Strategy: {hr.tips}
                    </p>
                    <div className="p-3 bg-slate-900 rounded-lg text-slate-300 text-xs border border-slate-800">
                      <strong>Recommended STAR Structure:</strong> {hr.bestAnswerApproach}
                    </div>
                  </div>
                ))}
              </div>
              <HrManagerialBank companyName={activeCompany.name} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
