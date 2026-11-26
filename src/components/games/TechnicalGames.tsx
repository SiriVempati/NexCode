import React, { useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { loadScores, todayKey } from './gameShared';
import { QUIZ_BANK, BUG_SNIPPETS, ORDER_PUZZLES, MEMORY_SETS, TYPER_SNIPPETS } from './gameData';
import { QuizRush } from './QuizRush';
import { BugHunter } from './BugHunter';
import { CodeOrder } from './CodeOrder';
import { MemoryMatch } from './MemoryMatch';
import { BinaryBlitz } from './BinaryBlitz';
import { CodeTyper } from './CodeTyper';
import { CompanyRound, RoundConfig } from './CompanyRound';
import { APTITUDE_BANK, REASONING_BANK, PSEUDOCODE_BANK, VERBAL_BANK } from './companyRoundData';
import { Gamepad2, Trophy, Flame, Zap, Play, Sparkles } from 'lucide-react';

type GameId = 'daily' | 'quiz' | 'bug' | 'order' | 'memory' | 'binary' | 'typer' | 'aptitude' | 'reasoning' | 'pseudo' | 'verbal';

interface Mode { id: GameId; scoreKey: string[]; title: string; icon: string; tag: string; desc: string; detail: string; gradient: string; glow: string }

const MODES: Mode[] = [
  { id: 'daily', scoreKey: ['daily'], title: 'Daily Challenge', icon: '📅', tag: 'Once a day', desc: 'Five fresh questions, the same for everyone today.', detail: 'Up to +100 XP', gradient: 'from-amber-500 via-orange-500 to-rose-600', glow: 'shadow-orange-500/30' },
  { id: 'quiz', scoreKey: ['quiz'], title: 'Quiz Rush', icon: '🚀', tag: `${QUIZ_BANK.length} questions`, desc: 'Race the clock across 11 topics. Three lives, streak bonuses.', detail: 'Up to +150 XP', gradient: 'from-purple-600 via-fuchsia-600 to-pink-600', glow: 'shadow-fuchsia-500/30' },
  { id: 'bug', scoreKey: ['bug'], title: 'Bug Hunter', icon: '🐞', tag: `${BUG_SNIPPETS.length} bugs`, desc: 'Spot the one broken line in real Python, JS, Java, C and SQL.', detail: 'Up to +120 XP', gradient: 'from-rose-600 via-red-600 to-orange-600', glow: 'shadow-rose-500/30' },
  { id: 'order', scoreKey: ['order'], title: 'Code Order', icon: '🧱', tag: `${ORDER_PUZZLES.length} puzzles`, desc: 'Scrambled lines, rebuild the working program.', detail: '+10 to +50 XP each', gradient: 'from-emerald-600 via-teal-600 to-cyan-600', glow: 'shadow-emerald-500/30' },
  { id: 'memory', scoreKey: MEMORY_SETS.map(s => `memory-${s.id}`), title: 'Memory Match', icon: '🧠', tag: `${MEMORY_SETS.length} decks`, desc: 'Flip cards to pair Big-O, ports, HTTP codes and Git commands.', detail: '+15 to +60 XP', gradient: 'from-cyan-600 via-sky-600 to-blue-700', glow: 'shadow-sky-500/30' },
  { id: 'binary', scoreKey: ['binary'], title: 'Binary Blitz', icon: '💾', tag: '60 seconds', desc: 'Binary, decimal and hex conversions at increasing speed.', detail: 'Up to +100 XP', gradient: 'from-lime-600 via-green-600 to-emerald-700', glow: 'shadow-green-500/30' },
  { id: 'aptitude', scoreKey: ['aptitude'], title: 'Aptitude Sprint', icon: '🧮', tag: 'Selection round', desc: 'Quant questions from TCS NQT, Infosys and Wipro online tests.', detail: 'Up to +120 XP', gradient: 'from-pink-600 via-rose-600 to-red-600', glow: 'shadow-rose-500/30' },
  { id: 'reasoning', scoreKey: ['reasoning'], title: 'Logic Lab', icon: '🔢', tag: 'Selection round', desc: 'Number series, coding-decoding, blood relations and directions.', detail: 'Up to +120 XP', gradient: 'from-violet-600 via-purple-600 to-indigo-700', glow: 'shadow-violet-500/30' },
  { id: 'pseudo', scoreKey: ['pseudo'], title: 'Pseudocode Tracer', icon: '📟', tag: 'Selection round', desc: 'Predict the output, as in Accenture, Capgemini and Cognizant tests.', detail: 'Up to +120 XP', gradient: 'from-teal-600 via-emerald-600 to-green-700', glow: 'shadow-emerald-500/30' },
  { id: 'verbal', scoreKey: ['verbal'], title: 'Verbal Ability', icon: '📚', tag: 'Selection round', desc: 'Synonyms, grammar and idioms from English and communication rounds.', detail: 'Up to +120 XP', gradient: 'from-amber-500 via-yellow-600 to-orange-600', glow: 'shadow-amber-500/30' },
  { id: 'typer', scoreKey: ['typer'], title: 'Code Typer', icon: '⌨️', tag: `${TYPER_SNIPPETS.length} snippets`, desc: 'Type real code as fast and cleanly as you can.', detail: 'Up to +100 XP', gradient: 'from-blue-600 via-indigo-600 to-violet-700', glow: 'shadow-indigo-500/30' },
];

/** Games that mirror the stages of real company selection processes (TCS NQT, Infosys, Wipro, Accenture, Capgemini...). */
const ROUND_GAMES: Record<'aptitude' | 'reasoning' | 'pseudo' | 'verbal', RoundConfig> = {
  aptitude: { gameId: 'aptitude', title: 'Aptitude Sprint', icon: '🧮', gradient: 'from-pink-600 via-rose-600 to-red-600', bank: APTITUDE_BANK, blurb: 'Quantitative aptitude as seen in the first online round of TCS NQT, Infosys, Wipro and Cognizant. 25 seconds per question.' },
  reasoning: { gameId: 'reasoning', title: 'Logic Lab', icon: '🔢', gradient: 'from-violet-600 via-purple-600 to-indigo-700', bank: REASONING_BANK, blurb: 'Series, coding-decoding, blood relations and directions from the reasoning sections of campus drives. 25 seconds per question.' },
  pseudo: { gameId: 'pseudo', title: 'Pseudocode Tracer', icon: '📟', gradient: 'from-teal-600 via-emerald-600 to-green-700', bank: PSEUDOCODE_BANK, blurb: 'Trace the code and predict the output, like the pseudocode sections of Accenture, Capgemini and Cognizant. 25 seconds per question.' },
  verbal: { gameId: 'verbal', title: 'Verbal Ability', icon: '📚', gradient: 'from-amber-500 via-yellow-600 to-orange-600', bank: VERBAL_BANK, blurb: 'Synonyms, grammar and idioms from the English and communication rounds of service-company drives. 25 seconds per question.' },
};

const RIVALS = [
  { name: 'Priya S.', pts: 4820 }, { name: 'Rohan K.', pts: 4110 }, { name: 'Meera T.', pts: 3675 },
  { name: 'Arjun V.', pts: 2990 }, { name: 'Sneha R.', pts: 2410 },
];

export const TechnicalGames: React.FC = () => {
  const { user } = useAuth();
  const [active, setActive] = useState<GameId | null>(null);

  // Re-read the saved scores whenever the hub is shown again.
  const book = useMemo(() => loadScores(user.id), [user.id, active]);
  const bestOf = (m: Mode) => Math.max(0, ...m.scoreKey.map(k => book[k]?.best ?? 0));
  const playsOf = (m: Mode) => m.scoreKey.reduce((s, k) => s + (book[k]?.plays ?? 0), 0);
  const arcadePoints = MODES.reduce((s, m) => s + bestOf(m), 0);
  const totalPlays = MODES.reduce((s, m) => s + playsOf(m), 0);
  const level = Math.floor(user.xp / 500) + 1;
  const levelPct = Math.round(((user.xp % 500) / 500) * 100);
  const dailyDone = localStorage.getItem(`nexcode_daily_${user.id}`) === todayKey();

  const board = [...RIVALS, { name: `${user.name.split(' ')[0]} (you)`, pts: arcadePoints }].sort((a, b) => b.pts - a.pts);

  const exit = () => setActive(null);

  if (active) {
    return (
      <div className="p-4 sm:p-8 max-w-5xl mx-auto">
        {active === 'daily' && <QuizRush mode="daily" onExit={exit} />}
        {active === 'quiz' && <QuizRush mode="rush" onExit={exit} />}
        {active === 'bug' && <BugHunter onExit={exit} />}
        {active === 'order' && <CodeOrder onExit={exit} />}
        {active === 'memory' && <MemoryMatch onExit={exit} />}
        {active === 'binary' && <BinaryBlitz onExit={exit} />}
        {active === 'typer' && <CodeTyper onExit={exit} />}
        {(active === 'aptitude' || active === 'reasoning' || active === 'pseudo' || active === 'verbal') && <CompanyRound config={ROUND_GAMES[active]} onExit={exit} />}
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-purple-950 via-navy-900 to-brand-950 animate-gradient border border-purple-900/50 shadow-2xl">
        <div className="absolute -top-16 -right-10 w-72 h-72 rounded-full bg-accent-purple/25 blur-3xl animate-float" />
        <div className="absolute -bottom-20 left-1/3 w-72 h-72 rounded-full bg-brand-500/20 blur-3xl animate-float-slow" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-purple/20 text-purple-200 text-xs font-semibold border border-accent-purple/30">
              <Gamepad2 className="w-4 h-4" /> <span>Gamified Learning Arcade</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Technical <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">Game Zone</span>
            </h1>
            <p className="text-sm text-slate-300">Eleven arcade modes that train debugging instincts, recall, speed and the rounds of real company selection processes. Every round pays real XP into your profile.</p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            {[
              { label: 'Level', value: level, icon: Sparkles, tone: 'text-purple-300' },
              { label: 'Arcade pts', value: arcadePoints, icon: Trophy, tone: 'text-amber-300' },
              { label: 'Rounds', value: totalPlays, icon: Flame, tone: 'text-rose-300' },
            ].map(s => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="px-4 py-3 rounded-2xl bg-black/30 border border-white/10 backdrop-blur text-center min-w-[88px]">
                  <Icon className={`w-4 h-4 mx-auto ${s.tone}`} />
                  <p className="text-xl font-extrabold text-white mt-1">{s.value}</p>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 mt-6 max-w-xl">
          <div className="flex items-center justify-between text-[11px] text-slate-300 mb-1.5">
            <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-brand-300" /> {user.xp} XP total</span>
            <span>{500 - (user.xp % 500)} XP to level {level + 1}</span>
          </div>
          <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-brand-400 via-accent-purple to-pink-400 transition-all duration-700" style={{ width: `${levelPct}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Mode grid */}
        <div className="xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {MODES.map(m => {
            const best = bestOf(m);
            return (
              <button
                key={m.id}
                onClick={() => setActive(m.id)}
                className={`game-card text-left rounded-3xl p-6 bg-gradient-to-br ${m.gradient} shadow-xl ${m.glow} focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-5xl drop-shadow-lg">{m.icon}</span>
                  <span className="px-2.5 py-1 rounded-full bg-black/25 text-[10px] font-bold text-white/90 uppercase tracking-wider">
                    {m.id === 'daily' && dailyDone ? 'Done today ✓' : m.tag}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-white mt-4">{m.title}</h3>
                <p className="text-xs text-white/85 mt-1 leading-relaxed min-h-[2.5rem]">{m.desc}</p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="text-[11px] text-white/80">
                    <span className="font-bold text-white">{m.detail}</span>
                    {best > 0 && <span> · Best {best}</span>}
                  </div>
                  <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white text-slate-900 text-xs font-extrabold shadow">
                    <Play className="w-3 h-3" /> Play
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Leaderboard */}
        <aside className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xl h-fit">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-500" /> Arcade Leaderboard
          </h2>
          <p className="text-[10px] text-slate-400 mb-3">Sum of your best score in each mode. Other players are sample data.</p>
          <ol className="space-y-1.5">
            {board.map((p, idx) => {
              const you = p.name.endsWith('(you)');
              return (
                <li key={p.name} className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs ${you ? 'bg-brand-500/10 border border-brand-500/40 font-bold' : 'bg-slate-50 dark:bg-slate-800/60'}`}>
                  <span className="w-5 text-center font-extrabold text-slate-400">{idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}</span>
                  <span className="flex-1 truncate text-slate-800 dark:text-slate-100">{p.name}</span>
                  <span className="font-mono text-slate-600 dark:text-slate-300">{p.pts}</span>
                </li>
              );
            })}
          </ol>
        </aside>
      </div>
    </div>
  );
};
