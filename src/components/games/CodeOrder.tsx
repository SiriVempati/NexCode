import React, { useState } from 'react';
import { ORDER_PUZZLES, OrderPuzzle } from './gameData';
import { GameFrame, StatPill, shuffle, useArcade } from './gameShared';
import { ChevronDown, CheckCircle2, RotateCcw } from 'lucide-react';

const scramble = (p: OrderPuzzle): string[] => {
  let s = shuffle(p.lines);
  let guard = 0;
  while (s.join('\n') === p.lines.join('\n') && guard++ < 10) s = shuffle(p.lines);
  return s;
};

export const CodeOrder: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const { record } = useArcade();
  const [active, setActive] = useState<OrderPuzzle | null>(null);
  const [lines, setLines] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [solved, setSolved] = useState<Record<string, number>>({});
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [wrongRows, setWrongRows] = useState<number[]>([]);

  const open = (p: OrderPuzzle) => {
    setActive(p); setLines(scramble(p)); setAttempts(0); setMessage(null); setWrongRows([]);
  };

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= lines.length) return;
    const copy = [...lines];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    setLines(copy);
    setMessage(null);
    setWrongRows([]);
  };

  const check = () => {
    if (!active) return;
    const wrongIdx = lines.map((l, i) => (l === active.lines[i] ? -1 : i)).filter(i => i >= 0);
    const n = attempts + 1;
    setAttempts(n);
    if (wrongIdx.length === 0) {
      const pts = Math.max(10, 50 - (n - 1) * 10);
      const first = solved[active.id] === undefined;
      setSolved(s => ({ ...s, [active.id]: Math.max(s[active.id] ?? 0, pts) }));
      setMessage({ ok: true, text: first ? `Correct! +${pts} XP` : 'Correct again! (XP is paid once per puzzle per session)' });
      record('order', pts, first ? pts : 0, first);
      setWrongRows([]);
    } else {
      setWrongRows(wrongIdx);
      setMessage({ ok: false, text: `${active.lines.length - wrongIdx.length} of ${active.lines.length} lines are in the right place.` });
    }
  };

  const gradient = 'from-emerald-600 via-teal-600 to-cyan-600';
  const total = Object.values(solved).reduce((a, b) => a + b, 0);

  if (!active) {
    return (
      <GameFrame title="Code Order" icon="🧱" gradient={gradient} onExit={onExit} stats={<StatPill label="Solved" value={`${Object.keys(solved).length}/${ORDER_PUZZLES.length}`} />}>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">The lines of a program are scrambled. Rebuild it in the right order. Fewer checks means more XP.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ORDER_PUZZLES.map(p => (
            <button key={p.id} onClick={() => open(p)} className="text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:border-emerald-500 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">{p.lang}</span>
                {solved[p.id] !== undefined ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <span className="text-[10px] text-slate-400">{p.level}</span>}
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-white mt-1">{p.title}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{p.goal}</p>
            </button>
          ))}
        </div>
      </GameFrame>
    );
  }

  return (
    <GameFrame title={`Code Order: ${active.title}`} icon="🧱" gradient={gradient} onExit={() => setActive(null)} stats={<><StatPill label="Checks" value={attempts} /><StatPill label="XP" value={total} /></>}>
      <div className="space-y-4">
        <p className="text-xs text-slate-500 dark:text-slate-400">{active.goal} Use the arrows to reorder the lines.</p>
        <div className="space-y-1.5">
          {lines.map((l, i) => (
            <div key={`${i}-${l}`} className={`flex items-center gap-2 rounded-xl border px-2 py-1.5 transition-colors ${wrongRows.includes(i) ? 'border-rose-500/60 bg-rose-500/10' : message?.ok ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'}`}>
              <div className="flex flex-col">
                <button aria-label="Move line up" onClick={() => move(i, -1)} disabled={i === 0} className="p-0.5 text-slate-400 hover:text-brand-500 disabled:opacity-25"><ChevronDown className="w-3.5 h-3.5 rotate-180" /></button>
                <button aria-label="Move line down" onClick={() => move(i, 1)} disabled={i === lines.length - 1} className="p-0.5 text-slate-400 hover:text-brand-500 disabled:opacity-25"><ChevronDown className="w-3.5 h-3.5" /></button>
              </div>
              <code className="font-mono text-xs whitespace-pre text-slate-800 dark:text-brand-200 overflow-x-auto">{l}</code>
            </div>
          ))}
        </div>

        {message && (
          <p className={`text-xs font-bold ${message.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>{message.text}</p>
        )}

        <div className="flex gap-2">
          <button onClick={check} className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all">Check order</button>
          <button onClick={() => { setLines(scramble(active)); setMessage(null); setWrongRows([]); }} className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs hover:border-emerald-500 transition-all"><RotateCcw className="w-3.5 h-3.5" /> Reshuffle</button>
          <button onClick={() => setActive(null)} className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">All puzzles</button>
        </div>
      </div>
    </GameFrame>
  );
};
