import React, { useState, useMemo } from 'react';
import { COMPLETE_PROBLEM_CATALOG, SUPPORTED_LANGUAGES, PLATFORMS, XP_BY_DIFFICULTY } from '../../services/problemBank';
import { CodingProblem, Submission } from '../../types';
import { CodeExecutionService, ExecutionResult } from '../../services/codeExecution';
import { StorageService } from '../../services/storageService';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  Code2,
  Play,
  Send,
  Sparkles,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clock,
  HardDrive,
  RotateCcw,
  BookMarked,
  Filter,
  Search,
  ExternalLink,
  ChevronRight,
  Terminal,
  FileCode,
  Layers,
  Trophy,
} from 'lucide-react';

// Sample competitors for the Arena leaderboard (the signed-in user is ranked against them live).
const ARENA_RIVALS = [
  { name: 'Priya S.', college: 'IIT Hyderabad', solved: 412, streak: 58 },
  { name: 'Rohan K.', college: 'NIT Warangal', solved: 376, streak: 41 },
  { name: 'Meera T.', college: 'BITS Pilani', solved: 341, streak: 36 },
  { name: 'Arjun V.', college: 'IIIT Hyderabad', solved: 298, streak: 29 },
  { name: 'Sneha R.', college: 'VIT Vellore', solved: 254, streak: 24 },
  { name: 'Karthik M.', college: 'SRM University', solved: 211, streak: 19 },
  { name: 'Ananya P.', college: 'SR University', solved: 176, streak: 15 },
  { name: 'Vikram D.', college: 'JNTU Hyderabad', solved: 139, streak: 11 },
  { name: 'Divya N.', college: 'Amrita University', solved: 98, streak: 8 },
  { name: 'Imran A.', college: 'Osmania University', solved: 61, streak: 5 },
];

export const CodingArena: React.FC = () => {
  const { user, solveProblem, addXP } = useAuth();
  const { selectedProblemId, setSelectedProblemId, setIsAIAssistantOpen, setAiAssistantTab } = useApp();

  // Filters
  const [selectedLang, setSelectedLang] = useState<string>('python');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [problemSearch, setProblemSearch] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 12;

  // Filtered problems list
  const filteredProblems = useMemo(() => {
    return COMPLETE_PROBLEM_CATALOG.filter(p => {
      const matchLang = p.targetLanguage === selectedLang;
      const matchPlatform = selectedPlatform === 'All' || p.platform === selectedPlatform;
      const matchDiff = selectedDifficulty === 'All' || p.difficulty === selectedDifficulty;
      const matchSearch = !problemSearch ||
        p.title.toLowerCase().includes(problemSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(problemSearch.toLowerCase()) ||
        (p.platformId && p.platformId.toLowerCase().includes(problemSearch.toLowerCase()));

      return matchLang && matchPlatform && matchDiff && matchSearch;
    });
  }, [selectedLang, selectedPlatform, selectedDifficulty, problemSearch]);

  // Problem counts per level for the selected language (shown on the level chips)
  const diffCounts = useMemo(() => {
    const counts: Record<string, number> = { All: 0, Easy: 0, Medium: 0, Hard: 0 };
    COMPLETE_PROBLEM_CATALOG.forEach(p => {
      if (p.targetLanguage !== selectedLang) return;
      counts.All += 1;
      counts[p.difficulty] = (counts[p.difficulty] || 0) + 1;
    });
    return counts;
  }, [selectedLang]);

  // Active selected problem
  const [activeProblem, setActiveProblem] = useState<CodingProblem>(() => {
    if (selectedProblemId) {
      const found = COMPLETE_PROBLEM_CATALOG.find(p => p.id === selectedProblemId);
      if (found) return found;
    }
    return COMPLETE_PROBLEM_CATALOG.find(p => p.targetLanguage === 'python') || COMPLETE_PROBLEM_CATALOG[0];
  });

  const [code, setCode] = useState<string>(activeProblem.starterCode[selectedLang as keyof typeof activeProblem.starterCode] || activeProblem.starterCode.python);
  const [activeTab, setActiveTab] = useState<'description' | 'hints' | 'submissions' | 'mistakes' | 'visualizer' | 'leaderboard'>('description');

  // Execution states
  const [isRunning, setIsRunning] = useState(false);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [customInput, setCustomInput] = useState('');
  const [useCustomInput, setUseCustomInput] = useState(false);
  const [submissions, setSubmissions] = useState<Submission[]>(() => StorageService.getSubmissions());
  const [mistakes, setMistakes] = useState(() => StorageService.getMistakes());

  // Algorithm Visualizer state
  const [arrayData, setArrayData] = useState<number[]>([45, 23, 78, 12, 64, 89, 34, 50, 9]);
  const [isSorting, setIsSorting] = useState(false);

  const handleSelectProblem = (prob: CodingProblem) => {
    setActiveProblem(prob);
    setSelectedProblemId(prob.id);
    const starter = prob.starterCode[selectedLang as keyof typeof prob.starterCode] || prob.starterCode.python;
    setCode(starter);
    setExecutionResult(null);
  };

  const handleLanguageChange = (lang: string) => {
    setSelectedLang(lang);
    const foundFirstInLang = COMPLETE_PROBLEM_CATALOG.find(p => p.targetLanguage === lang);
    if (foundFirstInLang) {
      setActiveProblem(foundFirstInLang);
      const starter = foundFirstInLang.starterCode[lang as keyof typeof foundFirstInLang.starterCode] || foundFirstInLang.starterCode.python;
      setCode(starter);
    }
    setCurrentPage(1);
    setExecutionResult(null);
  };

  const handleRunCode = async (isSubmit: boolean = false) => {
    setIsRunning(true);
    setExecutionResult(null);

    const result = await CodeExecutionService.runTests({
      code,
      language: selectedLang as any,
      testCases: activeProblem.testCases,
      customInput: useCustomInput ? customInput : undefined
    });

    setExecutionResult(result);
    setIsRunning(false);

    if (isSubmit) {
      const newSub: Submission = {
        id: `sub-${Date.now()}`,
        problemId: activeProblem.id,
        problemTitle: activeProblem.title,
        language: selectedLang,
        code,
        status: result.status,
        runtime: result.runtime,
        memory: result.memory,
        passedTests: result.passedTests,
        totalTests: result.totalTests,
        timestamp: new Date().toLocaleTimeString()
      };

      StorageService.saveSubmission(newSub);
      setSubmissions(prev => [newSub, ...prev]);

      if (result.status === 'Accepted') {
        solveProblem(activeProblem.id, XP_BY_DIFFICULTY[activeProblem.difficulty] ?? 75);
      } else {
        const newMistake = {
          id: `mst-${Date.now()}`,
          problemId: activeProblem.id,
          problemTitle: activeProblem.title,
          date: new Date().toISOString().split('T')[0],
          language: selectedLang,
          errorType: result.status,
          userMistake: result.output.slice(0, 150),
          correctionKey: activeProblem.hints[0] || 'Review boundary conditions and algorithmic invariant.'
        };
        StorageService.addMistake(newMistake);
        setMistakes(prev => [newMistake, ...prev]);
      }
    }
  };

  const runBubbleSortAnimation = async () => {
    if (isSorting) return;
    setIsSorting(true);
    let arr = [...arrayData];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          setArrayData([...arr]);
          await new Promise(r => setTimeout(r, 120));
        }
      }
    }
    setIsSorting(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 overflow-hidden transition-colors">
      {/* Top Filter Bar: Language Pills & Platform Badges */}
      <div className="bg-white dark:bg-navy-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3 space-y-2 z-10 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Programming Languages Switcher (7 Languages with min 105 questions each) */}
          <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mr-1">
              Language (100+ Qs Each):
            </span>
            {SUPPORTED_LANGUAGES.map(lang => {
              const count = COMPLETE_PROBLEM_CATALOG.filter(p => p.targetLanguage === lang.id).length;
              const isSelected = selectedLang === lang.id;
              return (
                <button
                  key={lang.id}
                  onClick={() => handleLanguageChange(lang.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-brand-600 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span>{lang.icon}</span>
                  <span>{lang.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Stats Banner */}
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Repository: <strong className="text-brand-600 dark:text-brand-400 font-mono">735 Problems</strong> (LeetCode, CodeChef, HackerRank, Code Mantra)
          </div>
        </div>

        {/* Secondary Filter Row: Platform, Difficulty, Search */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-400">Platform:</span>
            {PLATFORMS.map(plat => (
              <button
                key={plat}
                onClick={() => { setSelectedPlatform(plat); setCurrentPage(1); }}
                className={`px-2.5 py-1 rounded-lg border text-xs font-semibold transition-all ${
                  selectedPlatform === plat
                    ? 'bg-purple-600 border-purple-500 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {plat}
              </button>
            ))}

            <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1" />

            <span className="text-[11px] font-bold text-slate-400">Level:</span>
            {['All', 'Easy', 'Medium', 'Hard'].map(diff => (
              <button
                key={diff}
                onClick={() => { setSelectedDifficulty(diff); setCurrentPage(1); }}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                  selectedDifficulty === diff
                    ? diff === 'Hard' ? 'bg-rose-600 text-white shadow shadow-rose-600/30' : 'bg-brand-500 text-white'
                    : diff === 'Hard'
                      ? 'text-rose-500 dark:text-rose-400 hover:bg-rose-500/10'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {diff === 'Hard' ? '🔥 Hard' : diff} <span className="opacity-70">({diffCounts[diff] ?? 0})</span>
              </button>
            ))}
          </div>

          {/* Search within 100+ questions */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={problemSearch}
              onChange={e => { setProblemSearch(e.target.value); setCurrentPage(1); }}
              placeholder="Search 100+ problems by title or category..."
              className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none w-64"
            />
          </div>
        </div>
      </div>

      {/* Main Split: Left Problem Details & Browser, Right Code Editor & Console */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Column: Problem Browser & Tab Details */}
        <div className="w-1/2 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 flex flex-col overflow-hidden">
          {/* Quick Problem Selector Header */}
          <div className="p-3 bg-slate-50 dark:bg-navy-950/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300 truncate max-w-sm">
              Showing {filteredProblems.length} Problems in {selectedLang.toUpperCase()}
            </span>

            <select
              value={activeProblem.id}
              onChange={e => {
                const found = COMPLETE_PROBLEM_CATALOG.find(p => p.id === e.target.value);
                if (found) handleSelectProblem(found);
              }}
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-2.5 py-1 text-xs max-w-[260px] truncate"
            >
              {filteredProblems.map(p => (
                <option key={p.id} value={p.id}>
                  [{p.platformId || p.platform}] {p.title} ({p.difficulty})
                </option>
              ))}
            </select>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-navy-950/40 px-4 text-xs font-semibold overflow-x-auto whitespace-nowrap custom-scrollbar">
            {[
              { id: 'description', label: 'Problem Statement' },
              { id: 'hints', label: 'Complexity & Hints' },
              { id: 'submissions', label: `Submissions (${submissions.filter(s => s.problemId === activeProblem.id).length})` },
              { id: 'mistakes', label: 'Mistake Notebook' },
              { id: 'visualizer', label: 'Algorithm Visualizer' },
              { id: 'leaderboard', label: '🏆 Leaderboard' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-3 border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-brand-500 text-brand-600 dark:text-brand-400 font-bold bg-brand-500/5'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
            {activeTab === 'description' && (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-bold text-slate-900 dark:text-white">{activeProblem.title}</h1>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    activeProblem.difficulty === 'Easy'
                      ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                      : activeProblem.difficulty === 'Medium'
                      ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                      : 'bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30'
                  }`}>
                    {activeProblem.difficulty}
                  </span>
                  <span className="text-[10px] font-bold bg-purple-500/20 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded border border-purple-500/30">
                    {activeProblem.platformId || activeProblem.platform}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    {activeProblem.category}
                  </span>
                  <span className="text-[10px] font-bold bg-brand-500/10 text-brand-600 dark:text-brand-300 px-2 py-0.5 rounded border border-brand-500/30">
                    +{XP_BY_DIFFICULTY[activeProblem.difficulty] ?? 75} XP
                  </span>
                </div>

                <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {activeProblem.description}
                </div>

                {/* Examples */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Examples:</h3>
                  {activeProblem.examples.map((ex, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 font-mono text-xs space-y-1.5">
                      <p><strong className="text-slate-500 dark:text-slate-400">Input: </strong><span className="text-brand-600 dark:text-brand-300">{ex.input}</span></p>
                      <p><strong className="text-slate-500 dark:text-slate-400">Output: </strong><span className="text-emerald-600 dark:text-emerald-300">{ex.output}</span></p>
                      {ex.explanation && (
                        <p className="font-sans text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200 dark:border-slate-700/50">
                          {ex.explanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Constraints */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Constraints:</h3>
                  <ul className="list-disc pl-5 text-xs text-slate-600 dark:text-slate-400 space-y-1 font-mono">
                    {activeProblem.constraints.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}

            {activeTab === 'hints' && (
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-500">
                  <HelpCircle className="w-4 h-4" />
                  <span>Hints & Complexity Blueprint</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Target Time</span>
                    <p className="text-base font-bold text-emerald-600 dark:text-emerald-400 font-mono mt-0.5">{activeProblem.timeComplexity}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Target Space</span>
                    <p className="text-base font-bold text-brand-600 dark:text-brand-400 font-mono mt-0.5">{activeProblem.spaceComplexity}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {activeProblem.hints.map((h, i) => (
                    <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200">
                      <p className="font-bold text-brand-600 dark:text-brand-400 mb-1">Hint {i + 1}:</p>
                      <p>{h}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'submissions' && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Submissions for this Problem:</h3>
                {submissions.filter(s => s.problemId === activeProblem.id).length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">No submissions yet for this problem. Click "Submit Solution" to test against hidden test cases.</p>
                ) : (
                  submissions
                    .filter(s => s.problemId === activeProblem.id)
                    .map(sub => (
                      <div
                        key={sub.id}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-3">
                          {sub.status === 'Accepted' ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-500" />
                          )}
                          <div>
                            <span className={`font-bold ${sub.status === 'Accepted' ? 'text-emerald-500' : 'text-rose-500'}`}>
                              {sub.status}
                            </span>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400">{sub.language} • {sub.timestamp}</p>
                          </div>
                        </div>
                        <div className="text-right text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                          <p>{sub.runtime} ms</p>
                          <p>{sub.passedTests}/{sub.totalTests} Passed</p>
                        </div>
                      </div>
                    ))
                )}
              </div>
            )}

            {activeTab === 'leaderboard' && (() => {
              const mine = user.solvedProblemIds.length;
              const accepted = submissions.filter(sub => sub.status === 'Accepted').length;
              const board = [
                ...ARENA_RIVALS,
                { name: `${user.name.split(' ')[0]} (you)`, college: user.college || 'Your college', solved: mine, streak: user.streakCount },
              ].sort((a, b) => b.solved - a.solved || b.streak - a.streak);
              const myRank = board.findIndex(r => r.name.endsWith('(you)')) + 1;
              return (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-amber-500" /> Coding Arena Leaderboard
                    </h3>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/30">
                      Your rank #{myRank} of {board.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {[
                      { label: 'Problems solved', value: mine },
                      { label: 'Accepted submissions', value: accepted },
                      { label: 'Day streak', value: user.streakCount },
                    ].map(st => (
                      <div key={st.label} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                        <p className="text-lg font-extrabold text-slate-900 dark:text-white">{st.value}</p>
                        <p className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">{st.label}</p>
                      </div>
                    ))}
                  </div>
                  <ol className="space-y-1.5">
                    {board.map((r, idx) => {
                      const you = r.name.endsWith('(you)');
                      return (
                        <li key={r.name} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs ${you ? 'bg-brand-500/10 border border-brand-500/40 font-bold' : 'bg-slate-50 dark:bg-slate-800/60 border border-transparent'}`}>
                          <span className="w-6 text-center font-extrabold text-slate-400">{idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}</span>
                          <div className="flex-1 min-w-0">
                            <p className="truncate text-slate-900 dark:text-slate-100">{r.name}</p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{r.college}</p>
                          </div>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">🔥 {r.streak}d</span>
                          <span className="font-mono font-bold text-slate-700 dark:text-slate-200 w-16 text-right">{r.solved} solved</span>
                        </li>
                      );
                    })}
                  </ol>
                  <p className="text-[10px] text-slate-400">Ranked by problems solved, then streak. Other players are sample data; your row updates as you solve problems.</p>
                </div>
              );
            })()}

            {activeTab === 'mistakes' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-rose-500">
                    <BookMarked className="w-4 h-4" />
                    <span>Personal Mistake Notebook</span>
                  </div>
                  <span className="text-[10px] text-slate-400">Revisit past pitfalls</span>
                </div>
                <div className="space-y-3">
                  {mistakes.map(m => (
                    <div key={m.id} className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-900 dark:text-white">{m.problemTitle}</span>
                        <span className="text-[10px] text-rose-500 font-semibold">{m.errorType}</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 text-[11px]">
                        <strong>Mistake:</strong> {m.userMistake}
                      </p>
                      <p className="text-emerald-600 dark:text-emerald-300 text-[11px] bg-emerald-500/10 p-2 rounded border border-emerald-500/20">
                        <strong>Key Takeaway:</strong> {m.correctionKey}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'visualizer' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">Algorithm Execution Visualizer</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Step-by-step array state & sorting animation</p>
                  </div>
                  <button
                    disabled={isSorting}
                    onClick={runBubbleSortAnimation}
                    className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow"
                  >
                    {isSorting ? 'Sorting...' : 'Play Sorting Step'}
                  </button>
                </div>

                <div className="h-48 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-end justify-center gap-2">
                  {arrayData.map((val, idx) => (
                    <div
                      key={idx}
                      className="bg-gradient-to-t from-brand-600 to-accent-cyan rounded-t transition-all flex items-center justify-center text-[10px] text-white font-mono font-bold"
                      style={{ height: `${val * 1.6}px`, width: '32px' }}
                    >
                      {val}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Code Editor & Execution Console */}
        <div className="w-1/2 flex flex-col bg-slate-900 dark:bg-navy-950">
          {/* Editor Header */}
          <div className="h-11 bg-slate-800 dark:bg-slate-900 border-b border-slate-700 dark:border-slate-800 px-4 flex items-center justify-between text-xs text-slate-300">
            <span className="font-mono flex items-center gap-1.5 font-bold">
              <FileCode className="w-4 h-4 text-brand-400" />
              solution.{selectedLang === 'python' ? 'py' : selectedLang === 'javascript' ? 'js' : selectedLang === 'java' ? 'java' : selectedLang === 'cpp' ? 'cpp' : selectedLang === 'c' ? 'c' : selectedLang === 'sql' ? 'sql' : 'go'}
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setIsAIAssistantOpen(true);
                  setAiAssistantTab('debug');
                }}
                className="px-2.5 py-1 rounded-lg bg-accent-purple/20 hover:bg-accent-purple/30 text-purple-300 border border-accent-purple/40 text-[11px] font-semibold flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>AI Debug</span>
              </button>

              <button
                onClick={() => {
                  const starter = activeProblem.starterCode[selectedLang as keyof typeof activeProblem.starterCode] || activeProblem.starterCode.python;
                  setCode(starter);
                }}
                className="hover:text-white flex items-center gap-1 text-[11px] px-2 py-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Interactive Code Textarea */}
          <div className="flex-1 p-4 font-mono text-xs bg-slate-950">
            <textarea
              value={code}
              onChange={e => setCode(e.target.value)}
              spellCheck={false}
              className="w-full h-full bg-transparent text-slate-100 resize-none focus:outline-none font-mono text-xs leading-relaxed selection:bg-brand-500/40"
            />
          </div>

          {/* Action Bar: Run / Submit */}
          <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <label className="text-[11px] text-slate-400 flex items-center gap-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useCustomInput}
                  onChange={e => setUseCustomInput(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700"
                />
                <span>Custom Input</span>
              </label>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={isRunning}
                onClick={() => handleRunCode(false)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold active:scale-95 disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                <span>{isRunning ? 'Running...' : 'Run Code'}</span>
              </button>

              <button
                disabled={isRunning}
                onClick={() => handleRunCode(true)}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-500 hover:to-brand-600 text-white text-xs font-bold shadow-md shadow-brand-500/20 active:scale-95 disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Solution</span>
              </button>
            </div>
          </div>

          {/* Bottom Terminal / Test Case Console */}
          <div className="h-48 border-t border-slate-800 bg-slate-950 flex flex-col">
            <div className="h-8 border-b border-slate-800 px-4 flex items-center justify-between text-xs font-semibold text-slate-400">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-brand-400" />
                <span>Execution Output & Test Suite</span>
              </div>
            </div>

            <div className="flex-1 p-3.5 overflow-y-auto custom-scrollbar text-xs font-mono">
              {useCustomInput ? (
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase font-semibold">Custom Test Input:</label>
                  <textarea
                    value={customInput}
                    onChange={e => setCustomInput(e.target.value)}
                    placeholder="[2, 7, 11, 15], 9"
                    rows={3}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 text-xs font-mono focus:outline-none"
                  />
                </div>
              ) : executionResult ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-0.5 rounded-md font-bold text-xs ${
                      executionResult.status === 'Accepted'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                    }`}>
                      {executionResult.status}
                    </span>
                    <span className="text-slate-400 text-[11px]">
                      Runtime: <strong className="text-white">{executionResult.runtime} ms</strong>
                    </span>
                    <span className="text-slate-400 text-[11px]">
                      Memory: <strong className="text-white">{executionResult.memory}</strong>
                    </span>
                    <span className="text-slate-400 text-[11px]">
                      Passed: <strong className="text-white">{executionResult.passedTests}/{executionResult.totalTests}</strong>
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    {executionResult.testDetails.map((td, i) => (
                      <div
                        key={i}
                        className={`p-2 rounded-lg border text-[11px] ${
                          td.passed
                            ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300'
                            : 'bg-rose-950/20 border-rose-800/40 text-rose-300'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold">
                          <span>Case {i + 1} {td.isHidden ? '(Hidden Test Case)' : ''}</span>
                          <span>{td.passed ? '✓ Passed' : '✗ Failed'}</span>
                        </div>
                        {!td.isHidden && (
                          <div className="mt-1 text-slate-400 text-[10px]">
                            Input: {td.input} | Expected: {td.expected} | Actual: {td.actual}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-slate-500 text-center py-6">
                  Select a problem from the 700+ problem repository above and run code to execute test cases.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
