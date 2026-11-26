import React, { useRef, useState } from 'react';
import { BUG_SNIPPETS, BugSnippet } from './gameData';
import { GameFrame, StatPill, ResultPanel, shuffle, useArcade } from './gameShared';
import { ChevronRight, CheckCircle2 } from 'lucide-react';

const ROUND = 6;

export const BugHunter: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const { record } = useArcade();
  const newRound = (): BugSnippet[] => shuffle(BUG_SNIPPETS).slice(0, ROUND);

  const [round, setRound] = useState<BugSnippet[]>(newRound);
  const [idx, setIdx] = useState(0);
  const [wrong, setWrong] = useState<number[]>([]);
  const [found, setFound] = useState(false);
  const [score, setScore] = useState(0);
  const [firstTry, setFirstTry] = useState(0);
  const [done, setDone] = useState(false);
  const [xp, setXp] = useState(0);
  const [shakeLine, setShakeLine] = useState<number | null>(null);
  const paid = useRef(false);

  const snip = round[idx];
  const attemptsLeft = 2 - wrong.length;
  const revealed = found || attemptsLeft <= 0;

  const click = (line: number) => {
    if (revealed || wrong.includes(line)) return;
    if (line === snip.bugLine) {
      const pts = wrong.length === 0 ? 30 : 15;
      setScore(s => s + pts);
      if (wrong.length === 0) setFirstTry(f => f + 1);
      setFound(true);
    } else {
      setWrong(w => [...w, line]);
      setShakeLine(line);
      setTimeout(() => setShakeLine(null), 400);
    }
  };

  const next = () => {
    if (idx + 1 >= round.length) {
      if (!paid.current) {
        paid.current = true;
        const earned = Math.min(120, score);
        setXp(earned);
        record('bug', score, earned);
      }
      setDone(true);
      return;
    }
    setIdx(idx + 1);
    setWrong([]);
    setFound(false);
  };

  const replay = () => {
    setRound(newRound()); setIdx(0); setWrong([]); setFound(false); setScore(0); setFirstTry(0); setDone(false); setXp(0); paid.current = false;
  };

  const gradient = 'from-rose-600 via-red-600 to-orange-600';

  if (done) {
    return (
      <GameFrame title="Bug Hunter" icon="🐞" gradient={gradient} onExit={onExit}>
        <ResultPanel headline="Hunt complete!" sub={`${firstTry} of ${round.length} bugs found on the first click`} score={score} xp={xp} onReplay={replay} onExit={onExit} />
      </GameFrame>
    );
  }

  return (
    <GameFrame
      title="Bug Hunter"
      icon="🐞"
      gradient={gradient}
      onExit={onExit}
      stats={<><StatPill label="Bug" value={`${idx + 1}/${round.length}`} /><StatPill label="Score" value={score} /><StatPill label="Tries" value={Math.max(0, attemptsLeft)} tone="text-amber-300" /></>}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-500/15 text-rose-600 dark:text-rose-300">{snip.lang}</span>
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{snip.level}</span>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">{snip.title}</h3>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">Click the single line that contains the bug. You get two tries.</p>

        <div className="rounded-xl bg-slate-950 border border-slate-800 overflow-x-auto py-2 font-mono text-xs">
          {snip.lines.map((text, i) => {
            const n = i + 1;
            const isBug = n === snip.bugLine;
            const isWrong = wrong.includes(n);
            let cls = 'hover:bg-white/5 cursor-pointer';
            if (revealed && isBug) cls = found ? 'bg-emerald-500/20 ring-1 ring-emerald-500/60' : 'bg-amber-500/20 ring-1 ring-amber-500/60';
            else if (isWrong) cls = 'bg-rose-500/20 cursor-not-allowed';
            if (revealed && !isBug) cls = 'cursor-default';
            return (
              <button
                key={n}
                type="button"
                onClick={() => click(n)}
                className={`w-full text-left flex items-center px-3 py-1 transition-colors ${cls} ${shakeLine === n ? 'animate-shake' : ''}`}
              >
                <span className="w-7 shrink-0 text-slate-600 select-none">{n}</span>
                <span className="whitespace-pre text-brand-200">{text || ' '}</span>
              </button>
            );
          })}
        </div>

        {revealed && (
          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2 animate-fadeIn">
            <p className={`text-xs font-bold flex items-center gap-1.5 ${found ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
              {found ? <><CheckCircle2 className="w-4 h-4" /> Bug squashed! +{wrong.length === 0 ? 30 : 15}</> : <>Out of tries. The bug is on line {snip.bugLine}.</>}
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{snip.explanation}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Fix: <code className="font-mono bg-slate-200 dark:bg-slate-900 px-1.5 py-0.5 rounded">{snip.fix}</code></p>
            <button onClick={next} className="mt-1 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-all">
              <span>{idx + 1 >= round.length ? 'See results' : 'Next bug'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </GameFrame>
  );
};
