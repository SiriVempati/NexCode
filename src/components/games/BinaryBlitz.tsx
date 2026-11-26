import React, { useEffect, useRef, useState } from 'react';
import { GameFrame, StatPill, ResultPanel, useArcade } from './gameShared';
import { Play } from 'lucide-react';

type Prompt = { text: string; from: number; to: number; value: number };
const DURATION = 60;

const rnd = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1));

const makePrompt = (level: number): Prompt => {
  const kinds: Prompt[] = [];
  if (level === 0) {
    const v = rnd(1, 15);
    kinds.push({ text: `Decimal ${v} in binary?`, from: 10, to: 2, value: v });
    const w = rnd(1, 15);
    kinds.push({ text: `Binary ${w.toString(2)} in decimal?`, from: 2, to: 10, value: w });
  } else if (level === 1) {
    const v = rnd(16, 63);
    kinds.push({ text: `Decimal ${v} in binary?`, from: 10, to: 2, value: v });
    const w = rnd(16, 63);
    kinds.push({ text: `Binary ${w.toString(2)} in decimal?`, from: 2, to: 10, value: w });
  } else {
    const v = rnd(32, 255);
    kinds.push({ text: `Decimal ${v} in hex?`, from: 10, to: 16, value: v });
    const w = rnd(32, 255);
    kinds.push({ text: `Hex ${w.toString(16).toUpperCase()} in decimal?`, from: 16, to: 10, value: w });
    const x = rnd(32, 255);
    kinds.push({ text: `Decimal ${x} in binary?`, from: 10, to: 2, value: x });
  }
  return kinds[rnd(0, kinds.length - 1)];
};

const isRight = (p: Prompt, raw: string): boolean => {
  const a = raw.trim();
  if (!a) return false;
  if (p.to === 2) return /^[01]+$/.test(a) && parseInt(a, 2) === p.value;
  if (p.to === 16) return /^[0-9a-fA-F]+$/.test(a) && parseInt(a, 16) === p.value;
  return /^\d+$/.test(a) && parseInt(a, 10) === p.value;
};

export const BinaryBlitz: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const { record } = useArcade();
  const [phase, setPhase] = useState<'ready' | 'play' | 'done'>('ready');
  const [timeLeft, setTimeLeft] = useState(DURATION);
  const [prompt, setPrompt] = useState<Prompt>(() => makePrompt(0));
  const [input, setInput] = useState('');
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [flash, setFlash] = useState<'ok' | 'bad' | null>(null);
  const [xp, setXp] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const paid = useRef(false);

  const level = Math.min(2, Math.floor(correct / 5));

  const start = () => {
    setPhase('play'); setTimeLeft(DURATION); setCorrect(0); setWrong(0); setCombo(0); setScore(0); setInput('');
    setPrompt(makePrompt(0)); paid.current = false; setFlash(null);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  useEffect(() => {
    if (phase !== 'play') return;
    if (timeLeft <= 0) {
      if (!paid.current) {
        paid.current = true;
        const earned = Math.min(100, correct * 6);
        setXp(earned);
        record('binary', score, earned);
      }
      setPhase('done');
      return;
    }
    const t = setTimeout(() => setTimeLeft(v => v - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, phase]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase !== 'play') return;
    if (isRight(prompt, input)) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setCorrect(c => c + 1);
      setScore(s => s + 10 + Math.min(nextCombo, 10) * 2);
      setFlash('ok');
      setPrompt(makePrompt(Math.min(2, Math.floor((correct + 1) / 5))));
    } else {
      setCombo(0);
      setWrong(w => w + 1);
      setFlash('bad');
    }
    setInput('');
    setTimeout(() => setFlash(null), 300);
  };

  const gradient = 'from-lime-600 via-green-600 to-emerald-700';

  if (phase === 'ready') {
    return (
      <GameFrame title="Binary Blitz" icon="💾" gradient={gradient} onExit={onExit}>
        <div className="text-center space-y-4 py-6">
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            Convert as many numbers as you can in {DURATION} seconds. It starts with small binary values and moves up to hexadecimal. Combos add bonus points; a miss resets the combo.
          </p>
          <button onClick={start} className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-lime-600 to-emerald-600 text-white font-bold text-sm shadow-lg hover:brightness-110 transition-all animate-glowPulse">
            <Play className="w-4 h-4" /> Start
          </button>
        </div>
      </GameFrame>
    );
  }

  if (phase === 'done') {
    const total = correct + wrong;
    return (
      <GameFrame title="Binary Blitz" icon="💾" gradient={gradient} onExit={onExit}>
        <ResultPanel headline="Time!" sub={`${correct} correct, ${wrong} missed`} score={score} xp={xp} rows={[['Accuracy', total ? `${Math.round((correct / total) * 100)}%` : '0%']]} onReplay={start} onExit={onExit} />
      </GameFrame>
    );
  }

  return (
    <GameFrame title="Binary Blitz" icon="💾" gradient={gradient} onExit={onExit} stats={<><StatPill label="Time" value={`${timeLeft}s`} tone={timeLeft <= 10 ? 'text-rose-300' : 'text-white'} /><StatPill label="Combo" value={`${combo}x`} tone="text-amber-300" /><StatPill label="Score" value={score} /></>}>
      <div className="max-w-md mx-auto space-y-5 text-center">
        <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-lime-500 to-emerald-500 transition-all duration-1000 ease-linear" style={{ width: `${(timeLeft / DURATION) * 100}%` }} />
        </div>
        <div className={`rounded-2xl p-8 border-2 transition-colors ${flash === 'ok' ? 'border-emerald-500 bg-emerald-500/10' : flash === 'bad' ? 'border-rose-500 bg-rose-500/10 animate-shake' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'}`}>
          <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Level {level + 1}</p>
          <p className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">{prompt.text}</p>
        </div>
        <form onSubmit={submit} className="flex gap-2">
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            autoFocus
            autoComplete="off"
            spellCheck={false}
            placeholder="Type your answer and press Enter"
            aria-label="Your answer"
            className="flex-1 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 font-mono text-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button type="submit" className="px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm">Go</button>
        </form>
      </div>
    </GameFrame>
  );
};
