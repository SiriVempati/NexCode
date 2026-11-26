import React, { useEffect, useRef, useState } from 'react';
import { TYPER_SNIPPETS, TyperSnippet } from './gameData';
import { GameFrame, StatPill, ResultPanel, shuffle, useArcade } from './gameShared';

export const CodeTyper: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const { record } = useArcade();
  const [queue, setQueue] = useState<TyperSnippet[]>(() => shuffle(TYPER_SNIPPETS));
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [result, setResult] = useState<{ wpm: number; acc: number; score: number; xp: number } | null>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);

  const snip = queue[i % queue.length];
  const target = snip.text;

  useEffect(() => {
    if (startedAt === null || result) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [startedAt, result]);

  useEffect(() => { areaRef.current?.focus(); }, [i]);

  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (result) return;
    const v = e.target.value.slice(0, target.length);
    const t0 = startedAt ?? Date.now();
    if (startedAt === null) { setStartedAt(t0); setNow(t0); }
    setTyped(v);
    if (v.length >= target.length) {
      const minutes = Math.max((Date.now() - t0) / 60000, 1 / 600);
      let ok = 0;
      for (let k = 0; k < target.length; k++) if (v[k] === target[k]) ok++;
      const acc = ok / target.length;
      const wpm = Math.round(target.length / 5 / minutes);
      const score = Math.round(wpm * acc * 10);
      const xp = Math.min(100, Math.max(5, Math.round(wpm * acc * 0.8)));
      setResult({ wpm, acc: Math.round(acc * 100), score, xp });
      record('typer', score, xp);
    }
  };

  const next = () => { setI(n => n + 1); setTyped(''); setStartedAt(null); setResult(null); };
  const elapsed = startedAt ? Math.max(0, (now - startedAt) / 1000) : 0;
  const liveWpm = startedAt && elapsed > 1 ? Math.round(typed.length / 5 / (elapsed / 60)) : 0;
  const gradient = 'from-blue-600 via-indigo-600 to-violet-700';

  if (result) {
    return (
      <GameFrame title="Code Typer" icon="⌨️" gradient={gradient} onExit={onExit}>
        <ResultPanel headline={result.wpm >= 40 ? 'Blazing fingers!' : 'Snippet complete'} sub={snip.lang} score={result.score} xp={result.xp} rows={[['Speed', `${result.wpm} WPM`], ['Accuracy', `${result.acc}%`]]} onReplay={next} onExit={onExit} />
      </GameFrame>
    );
  }

  return (
    <GameFrame title="Code Typer" icon="⌨️" gradient={gradient} onExit={onExit} stats={<><StatPill label="Time" value={`${elapsed.toFixed(0)}s`} /><StatPill label="WPM" value={liveWpm} /></>}>
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">{snip.lang}</span>
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{snip.level}</span>
          <span className="text-xs text-slate-500 dark:text-slate-400">The timer starts with your first key. Paste is disabled.</span>
        </div>

        <div
          className="p-5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-base leading-8 break-words cursor-text"
          onClick={() => areaRef.current?.focus()}
          aria-hidden="true"
        >
          {target.split('').map((ch, k) => {
            let cls = 'text-slate-500';
            if (k < typed.length) cls = typed[k] === ch ? 'text-emerald-400' : 'text-rose-300 bg-rose-500/30 rounded';
            else if (k === typed.length) cls = 'text-white bg-white/20 rounded animate-pulse';
            return <span key={k} className={cls}>{ch}</span>;
          })}
        </div>

        <textarea
          ref={areaRef}
          value={typed}
          onChange={onChange}
          onPaste={e => e.preventDefault()}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          rows={2}
          aria-label="Type the snippet here"
          placeholder="Start typing the snippet above..."
          className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
    </GameFrame>
  );
};
