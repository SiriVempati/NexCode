import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, Zap, RotateCcw, Trophy } from 'lucide-react';

export const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Deterministic shuffle (mulberry32) so the Daily Challenge is the same for everyone on a given day. */
export const seededShuffle = <T,>(arr: T[], seed: number): T[] => {
  const a = [...arr];
  let s = seed >>> 0;
  const rnd = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export const todayKey = (): string => new Date().toISOString().slice(0, 10);

export interface ScoreRec { best: number; plays: number; xp: number }
export type ScoreBook = Record<string, ScoreRec>;

const scoreKey = (uid: string) => `nexcode_arcade_${uid}`;

export const loadScores = (uid: string): ScoreBook => {
  try {
    const raw = localStorage.getItem(scoreKey(uid));
    return raw ? (JSON.parse(raw) as ScoreBook) : {};
  } catch {
    return {};
  }
};

/** Saves a finished round (best score, plays, XP) for the signed-in user and pays out the XP. */
export const useArcade = () => {
  const { user, addXP, celebrate } = useAuth();
  const record = (gameId: string, score: number, xp: number, celebrateWin = true) => {
    const book = loadScores(user.id);
    const prev = book[gameId] || { best: 0, plays: 0, xp: 0 };
    book[gameId] = { best: Math.max(prev.best, score), plays: prev.plays + 1, xp: prev.xp + xp };
    try {
      localStorage.setItem(scoreKey(user.id), JSON.stringify(book));
    } catch {
      /* storage full or blocked: scores just will not persist */
    }
    if (xp > 0) addXP(xp, `Game Zone: ${gameId}`);
    if (celebrateWin && xp > 0) celebrate();
  };
  const best = (gameId: string): number => loadScores(user.id)[gameId]?.best ?? 0;
  return { record, best, user };
};

export const GameFrame: React.FC<{
  title: string;
  icon: string;
  gradient: string;
  onExit: () => void;
  stats?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, icon, gradient, onExit, stats, children }) => (
  <div className="space-y-5 animate-fadeIn">
    <div className={`rounded-2xl bg-gradient-to-r ${gradient} p-5 flex flex-wrap items-center justify-between gap-4 shadow-xl`}>
      <div className="flex items-center gap-3">
        <button
          onClick={onExit}
          className="p-2 rounded-xl bg-black/25 hover:bg-black/40 text-white transition-all"
          aria-label="Back to Game Zone"
          title="Back to Game Zone"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="text-3xl drop-shadow">{icon}</span>
        <h2 className="text-xl font-extrabold text-white tracking-tight">{title}</h2>
      </div>
      {stats && <div className="flex items-center gap-2 flex-wrap">{stats}</div>}
    </div>
    <div className="rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl">{children}</div>
  </div>
);

export const StatPill: React.FC<{ label: string; value: React.ReactNode; tone?: string }> = ({ label, value, tone = 'text-white' }) => (
  <div className="px-3 py-1.5 rounded-xl bg-black/25 text-center min-w-[64px]">
    <p className="text-[10px] uppercase tracking-wider text-white/70">{label}</p>
    <p className={`text-sm font-extrabold ${tone}`}>{value}</p>
  </div>
);

export const ResultPanel: React.FC<{
  headline: string;
  sub?: string;
  score: number;
  xp: number;
  rows?: [string, string | number][];
  onReplay: () => void;
  onExit: () => void;
}> = ({ headline, sub, score, xp, rows = [], onReplay, onExit }) => (
  <div className="text-center space-y-5 py-4 animate-popIn">
    <div className="text-6xl">🏆</div>
    <div>
      <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{headline}</h3>
      {sub && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{sub}</p>}
    </div>
    <div className="flex flex-wrap justify-center gap-3">
      <div className="px-5 py-3 rounded-2xl bg-amber-500/10 border border-amber-500/30">
        <p className="text-[11px] uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1 justify-center"><Trophy className="w-3 h-3" /> Score</p>
        <p className="text-2xl font-extrabold text-amber-600 dark:text-amber-300">{score}</p>
      </div>
      <div className="px-5 py-3 rounded-2xl bg-brand-500/10 border border-brand-500/30">
        <p className="text-[11px] uppercase tracking-wider text-brand-600 dark:text-brand-400 flex items-center gap-1 justify-center"><Zap className="w-3 h-3" /> XP earned</p>
        <p className="text-2xl font-extrabold text-brand-600 dark:text-brand-300">+{xp}</p>
      </div>
      {rows.map(([label, value]) => (
        <div key={label} className="px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</p>
          <p className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">{value}</p>
        </div>
      ))}
    </div>
    <div className="flex justify-center gap-3">
      <button onClick={onReplay} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm shadow-lg transition-all">
        <RotateCcw className="w-4 h-4" /> Play again
      </button>
      <button onClick={onExit} className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm hover:border-brand-500 transition-all">
        Game Zone
      </button>
    </div>
  </div>
);

export const CodeBlock: React.FC<{ code: string }> = ({ code }) => (
  <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-brand-300 overflow-x-auto shadow-inner leading-relaxed"><code>{code}</code></pre>
);
