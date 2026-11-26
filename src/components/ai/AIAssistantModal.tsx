import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { AIService, TutorLanguage } from '../../services/aiService';
import {
  Sparkles,
  Bug,
  FileCheck2,
  Calendar,
  AlertCircle,
  Send,
  X,
  Languages,
  CheckCircle2,
  HelpCircle,
  TrendingUp,
} from 'lucide-react';

export const AIAssistantModal: React.FC = () => {
  const { isAIAssistantOpen, setIsAIAssistantOpen, aiAssistantTab, setAiAssistantTab } = useApp();
  const { user } = useAuth();

  // AI Tutor state
  const [tutorQuery, setTutorQuery] = useState('');
  const [tutorLanguage, setTutorLanguage] = useState<TutorLanguage>('English');
  const [tutorResponse, setTutorResponse] = useState<any>(null);
  const [isTutorLoading, setIsTutorLoading] = useState(false);

  // AI Debugger state
  const [debugCode, setDebugCode] = useState(`def find_pairs(nums, target):
    for i in range(len(nums)):
        if nums[i] + nums[i+1] == target:
            return [i, i+1]
    return []`);
  const [debugResponse, setDebugResponse] = useState<any>(null);
  const [isDebugLoading, setIsDebugLoading] = useState(false);

  // AI Reviewer state
  const [reviewCode, setReviewCode] = useState(`function twoSum(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
  return [];
}`);
  const [reviewResponse, setReviewResponse] = useState<any>(null);
  const [isReviewLoading, setIsReviewLoading] = useState(false);

  // AI Planner state
  const [weeklyHours, setWeeklyHours] = useState(12);
  const [planResult, setPlanResult] = useState<any>(null);
  const [isPlanLoading, setIsPlanLoading] = useState(false);

  if (!isAIAssistantOpen) return null;

  const handleAskTutor = async (customPrompt?: string) => {
    const q = customPrompt || tutorQuery;
    if (!q.trim()) return;
    setIsTutorLoading(true);
    const res = await AIService.askTutor({
      question: q,
      topicContext: user.careerGoal,
      level: user.learningLevel,
      language: tutorLanguage
    });
    setTutorResponse(res);
    setIsTutorLoading(false);
  };

  const handleRunDebug = async () => {
    setIsDebugLoading(true);
    const res = await AIService.debugCode({
      code: debugCode,
      language: 'python',
      problemTitle: 'find_pairs logic'
    });
    setDebugResponse(res);
    setIsDebugLoading(false);
  };

  const handleRunReview = async () => {
    setIsReviewLoading(true);
    const res = await AIService.reviewCode({
      code: reviewCode,
      language: 'javascript'
    });
    setReviewResponse(res);
    setIsReviewLoading(false);
  };

  const handleGeneratePlan = async () => {
    setIsPlanLoading(true);
    const res = await AIService.generateStudyPlan({
      careerGoal: user.careerGoal,
      weeklyHours,
      level: user.learningLevel,
      weakTopics: user.weakTopics
    });
    setPlanResult(res);
    setIsPlanLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="max-w-4xl w-full h-[88vh] rounded-3xl bg-navy-900 border border-slate-700 shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 bg-navy-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-purple to-brand-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
              ✨
            </div>
            <div>
              <h2 className="font-extrabold text-base text-white flex items-center gap-2">
                <span>NexCode Intelligence Center</span>
                <span className="text-[10px] bg-purple-500/20 text-purple-300 font-semibold px-2 py-0.5 rounded-full border border-purple-500/30">
                  Grounded Engine
                </span>
              </h2>
              <p className="text-xs text-slate-400">Personalized educational AI tuned for complete beginners to FAANG</p>
            </div>
          </div>

          <button
            onClick={() => setIsAIAssistantOpen(false)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-slate-800 bg-navy-950/40 text-xs font-semibold overflow-x-auto">
          {[
            { id: 'tutor', label: 'AI Personal Tutor', icon: Sparkles },
            { id: 'debug', label: 'AI Debugger', icon: Bug },
            { id: 'review', label: 'AI Code Reviewer', icon: FileCheck2 },
            { id: 'planner', label: 'AI Study Planner', icon: Calendar },
            { id: 'gap', label: 'Skill Gap Analyzer', icon: TrendingUp },
          ].map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setAiAssistantTab(t.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl transition-all border-b-2 ${
                  aiAssistantTab === t.id
                    ? 'border-brand-500 text-brand-300 bg-brand-500/10 font-bold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Main Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          {/* TAB 1: AI TUTOR */}
          {aiAssistantTab === 'tutor' && (
            <div className="space-y-5">
              {/* Language Selector (Prompt Requirement 5.A: English, Hindi, Telugu) */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700 text-xs">
                <span className="text-slate-300 font-semibold flex items-center gap-2">
                  <Languages className="w-4 h-4 text-brand-400" />
                  Language Support:
                </span>
                <div className="flex gap-2">
                  {(['English', 'Hindi', 'Telugu'] as TutorLanguage[]).map(lang => (
                    <button
                      key={lang}
                      onClick={() => setTutorLanguage(lang)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        tutorLanguage === lang
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-700 text-slate-300 hover:text-white'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tutorQuery}
                  onChange={e => setTutorQuery(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAskTutor()}
                  placeholder="Ask anything: e.g. How does recursion work? What is Big-O? Explain React state..."
                  className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
                <button
                  disabled={isTutorLoading || !tutorQuery.trim()}
                  onClick={() => handleAskTutor()}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-accent-purple hover:from-brand-500 hover:to-purple-500 text-white font-bold text-xs shadow transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isTutorLoading ? 'Thinking...' : 'Ask AI'}</span>
                </button>
              </div>

              {/* Quick suggestions */}
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="text-slate-400 text-[11px] self-center">Try asking:</span>
                {[
                  'What is Time Complexity & Big O?',
                  'Explain Recursion step by step',
                  'How does React batch state updates?',
                ].map(q => (
                  <button
                    key={q}
                    onClick={() => {
                      setTutorQuery(q);
                      handleAskTutor(q);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] border border-slate-700"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Tutor Response */}
              {tutorResponse && (
                <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 space-y-4 animate-fadeIn">
                  <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                    {tutorResponse.message}
                  </div>

                  {tutorResponse.codeSnippet && (
                    <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-brand-300 overflow-x-auto">
                      <code>{tutorResponse.codeSnippet}</code>
                    </pre>
                  )}

                  {tutorResponse.hints && tutorResponse.hints.length > 0 && (
                    <div className="p-3 bg-brand-950/20 rounded-xl border border-brand-800/40 text-xs text-brand-300 space-y-1">
                      <p className="font-bold">💡 Tutor Hints:</p>
                      <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                        {tutorResponse.hints.map((h: string, i: number) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: AI DEBUGGER */}
          {aiAssistantTab === 'debug' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-semibold">Paste code to detect syntax, runtime, and logical errors:</span>
                <button
                  disabled={isDebugLoading}
                  onClick={handleRunDebug}
                  className="px-4 py-2 rounded-xl bg-accent-purple hover:bg-purple-500 text-white font-bold text-xs shadow flex items-center gap-1.5"
                >
                  <Bug className="w-3.5 h-3.5" />
                  <span>{isDebugLoading ? 'Analyzing AST...' : 'Analyze & Debug Code'}</span>
                </button>
              </div>

              <textarea
                value={debugCode}
                onChange={e => setDebugCode(e.target.value)}
                rows={6}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-slate-200 focus:outline-none"
              />

              {debugResponse && (
                <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700 space-y-4 animate-fadeIn text-xs">
                  <div className="text-slate-200 whitespace-pre-line">
                    {debugResponse.message}
                  </div>

                  {debugResponse.errorLine && (
                    <div className="p-2.5 rounded-lg bg-rose-950/30 border border-rose-800/40 text-rose-300 font-mono text-[11px]">
                      🚨 Line {debugResponse.errorLine}: Out of bounds index access detected.
                    </div>
                  )}

                  {debugResponse.correctedCode && (
                    <div className="space-y-1.5">
                      <span className="font-bold text-emerald-400">Suggested Corrected Code:</span>
                      <pre className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto">
                        <code>{debugResponse.correctedCode}</code>
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: AI CODE REVIEWER */}
          {aiAssistantTab === 'review' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-semibold">Audit time & space complexity, security flaws, and best practices:</span>
                <button
                  disabled={isReviewLoading}
                  onClick={handleRunReview}
                  className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow flex items-center gap-1.5"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>{isReviewLoading ? 'Reviewing...' : 'Run Code Review'}</span>
                </button>
              </div>

              <textarea
                value={reviewCode}
                onChange={e => setReviewCode(e.target.value)}
                rows={6}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-slate-200 focus:outline-none"
              />

              {reviewResponse && (
                <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700 space-y-4 animate-fadeIn text-xs">
                  <div className="text-slate-200 whitespace-pre-line">
                    {reviewResponse.message}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Time Complexity</span>
                      <p className="text-base font-bold text-amber-400 font-mono mt-0.5">{reviewResponse.timeComplexity}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Space Complexity</span>
                      <p className="text-base font-bold text-brand-400 font-mono mt-0.5">{reviewResponse.spaceComplexity}</p>
                    </div>
                  </div>

                  {reviewResponse.suggestions && (
                    <div className="space-y-1.5 pt-1">
                      <span className="font-bold text-white">Recommendations:</span>
                      <ul className="list-disc pl-5 space-y-1 text-slate-300 text-[11px]">
                        {reviewResponse.suggestions.map((s: string, idx: number) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: AI STUDY PLANNER */}
          {aiAssistantTab === 'planner' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-bold text-white">Weekly Available Study Time:</p>
                  <p className="text-slate-400">Current Goal: {user.careerGoal}</p>
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={weeklyHours}
                    onChange={e => setWeeklyHours(Number(e.target.value))}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white font-bold"
                  >
                    <option value={8}>8 Hours / Week</option>
                    <option value={12}>12 Hours / Week (Recommended)</option>
                    <option value={20}>20 Hours / Week (Intensive)</option>
                  </select>
                  <button
                    disabled={isPlanLoading}
                    onClick={handleGeneratePlan}
                    className="px-4 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold shadow"
                  >
                    {isPlanLoading ? 'Generating...' : 'Generate Plan'}
                  </button>
                </div>
              </div>

              {planResult && (
                <div className="space-y-4 animate-fadeIn">
                  <p className="text-xs text-brand-300 font-medium">{planResult.summary}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    {planResult.schedule.map((item: any, idx: number) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700 space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-white">{item.day}</span>
                          <span className="text-[10px] text-brand-400 font-mono bg-brand-500/20 px-2 py-0.5 rounded">
                            {item.duration}
                          </span>
                        </div>
                        <p className="text-slate-300 text-[11px]">{item.task}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: SKILL GAP ANALYZER */}
          {aiAssistantTab === 'gap' && (
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-800/40 space-y-2">
                <h3 className="font-bold text-amber-300 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                  <span>Personalized Skill Gap Diagnostic</span>
                </h3>
                <p className="text-slate-300">
                  Based on your coding submissions, quiz evaluations, and time spent on topics, NexCode identified 3 high-priority areas for career readiness:
                </p>
              </div>

              <div className="space-y-3">
                {user.weakTopics.map((topic, i) => (
                  <div key={topic} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-white text-sm">{i + 1}. {topic}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">Recommended Remediation: Complete 2 foundational lessons & 3 Easy/Medium practice challenges.</p>
                    </div>
                    <button
                      onClick={() => alert(`Enrolled in targeted remediation for ${topic}.`)}
                      className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow"
                    >
                      Start Recovery
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
