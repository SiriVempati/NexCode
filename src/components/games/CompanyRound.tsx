import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GameFrame, StatPill, ResultPanel, CodeBlock, shuffle, useArcade } from './gameShared';
import { RoundQ } from './companyRoundData';
import { ChevronRight, CheckCircle2, XCircle } from 'lucide-react';

const ROUND = 8;
const SECONDS = 25;

export interface RoundConfig {
  gameId: string;
  title: string;
  icon: string;
  gradient: string;
  bank: RoundQ[];
  blurb: string;
}

interface Item { q: RoundQ; options: string[] }

const makeRound = (bank: RoundQ[]): Item[] =>
  shuffle(bank).slice(0, ROUND).map(q => ({ q, options: shuffle([q.answer, ...q.wrong]) }));

/** Timed multiple-choice round modelled on a stage of a company's selection process. */
export const CompanyRound: React.FC<{ config: RoundConfig; onExit: () => void }> = ({ config, onExit }) => {
  const { record } = useArcade();
  const [round, setRound] = useState<Item[]>(() => makeRound(config.bank));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(SECONDS);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const [xp, setXp] = useState(0);
  const paid = useRef(false);

  const item = round[idx];
  const revealed = picked !== null;
  const timedOut = picked === '';

  useEffect(() => {
    if (done || revealed) return;
    if (timeLeft <= 0) { setPicked(''); return; }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, revealed, done]);

  const choose = (opt: string) => {
    if (revealed) return;
    setPicked(opt);
    if (opt === item.q.answer) {
      setScore(s => s + 10 + Math.ceil((timeLeft / SECONDS) * 10));
      setCorrect(c => c + 1);
    }
  };

  const next = () => {
    if (idx + 1 >= round.length) {
      if (!paid.current) {
        paid.current = true;
        const earned = Math.min(120, Math.round(score * 0.75));
        setXp(earned);
        record(config.gameId, score, earned);
      }
      setDone(true);
      return;
    }
    setIdx(idx + 1);
    setPicked(null);
    setTimeLeft(SECONDS);
  };

  const replay = () => {
    setRound(makeRound(config.bank)); setIdx(0); setPicked(null); setTimeLeft(SECONDS);
    setScore(0); setCorrect(0); setDone(false); setXp(0); paid.current = false;
  };

  const pct = useMemo(() => (timeLeft / SECONDS) * 100, [timeLeft]);

  if (done) {
    return (
      <GameFrame title={config.title} icon={config.icon} gradient={config.gradient} onExit={onExit}>
        <ResultPanel
          headline={correct >= 7 ? 'Round cleared!' : correct >= 4 ? 'Good attempt' : 'Keep practising'}
          sub={`${correct} of ${round.length} correct`}
          score={score}
          xp={xp}
          onReplay={replay}
          onExit={onExit}
        />
      </GameFrame>
    );
  }

  return (
    <GameFrame
      title={config.title}
      icon={config.icon}
      gradient={config.gradient}
      onExit={onExit}
      stats={<><StatPill label="Question" value={`${idx + 1}/${round.length}`} /><StatPill label="Score" value={score} /><StatPill label="Time" value={`${timeLeft}s`} tone={timeLeft <= 5 ? 'text-rose-300' : 'text-white'} /></>}
    >
      <div className="space-y-5">
        <p className="text-xs text-slate-500 dark:text-slate-400">{config.blurb}</p>
        <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div className={`h-full transition-all duration-1000 ease-linear ${timeLeft <= 5 ? 'bg-rose-500' : 'bg-brand-500'}`} style={{ width: `${pct}%` }} />
        </div>

        <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.q.question}</h3>
        {item.q.code && <CodeBlock code={item.q.code} />}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {item.options.map(opt => {
            const isAnswer = opt === item.q.answer;
            let cls = 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-brand-500';
            if (revealed && isAnswer) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300';
            else if (revealed && picked === opt) cls = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
            else if (revealed) cls = 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400';
            return (
              <button key={opt} disabled={revealed} onClick={() => choose(opt)} className={`p-3.5 rounded-xl border text-sm text-left font-medium transition-all ${cls}`}>
                {opt}
              </button>
            );
          })}
        </div>

        {revealed && (
          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2 animate-fadeIn">
            <p className={`text-xs font-bold flex items-center gap-1.5 ${picked === item.q.answer ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              {picked === item.q.answer ? <><CheckCircle2 className="w-4 h-4" /> Correct!</> : <><XCircle className="w-4 h-4" /> {timedOut ? 'Time is up.' : 'Not quite.'} Answer: {item.q.answer}</>}
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{item.q.explanation}</p>
            <button onClick={next} className="mt-1 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-all">
              <span>{idx + 1 >= round.length ? 'See results' : 'Next question'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </GameFrame>
  );
};
