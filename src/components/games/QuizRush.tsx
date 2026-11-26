import React, { useEffect, useMemo, useRef, useState } from 'react';
import { QUIZ_BANK, QUIZ_CATEGORIES, CATEGORY_META, QuizCategory, QuizQ } from './gameData';
import { GameFrame, StatPill, ResultPanel, CodeBlock, shuffle, seededShuffle, todayKey, useArcade } from './gameShared';
import { CheckCircle2, XCircle, ChevronRight, Play } from 'lucide-react';

type Phase = 'setup' | 'play' | 'done';
const ROUND_SIZE = 10;
const DAILY_SIZE = 5;
const BASE: Record<string, number> = { Easy: 10, Medium: 15, Hard: 25 };
const TIME: Record<string, number> = { Easy: 20, Medium: 25, Hard: 30 };

const dailySeed = () => parseInt(todayKey().split('-').join(''), 10);

export const QuizRush: React.FC<{ mode: 'rush' | 'daily'; onExit: () => void }> = ({ mode, onExit }) => {
  const { record, user } = useArcade();
  const gameId = mode === 'daily' ? 'daily' : 'quiz';
  const dailyKey = `nexcode_daily_${user.id}`;
  const alreadyClaimed = mode === 'daily' && localStorage.getItem(dailyKey) === todayKey();

  const [phase, setPhase] = useState<Phase>(mode === 'daily' ? 'play' : 'setup');
  const [category, setCategory] = useState<QuizCategory | 'All'>('All');
  const [questions, setQuestions] = useState<QuizQ[]>([]);
  const [idx, setIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(20);
  const [earnedXp, setEarnedXp] = useState(0);
  const finished = useRef(false);

  const start = () => {
    const pool = category === 'All' || mode === 'daily' ? QUIZ_BANK : QUIZ_BANK.filter(x => x.category === category);
    const picked10 = mode === 'daily'
      ? seededShuffle(pool, dailySeed()).slice(0, DAILY_SIZE)
      : shuffle(pool).slice(0, ROUND_SIZE);
    const ready = picked10.map(x => ({ ...x, options: shuffle(x.options) }));
    setQuestions(ready);
    setIdx(0); setLives(3); setStreak(0); setBestStreak(0); setScore(0); setCorrect(0);
    setPicked(null); setEarnedXp(0); finished.current = false;
    setTimeLeft(TIME[ready[0].difficulty]);
    setPhase('play');
  };

  useEffect(() => {
    if (mode === 'daily' && phase === 'play' && questions.length === 0) start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const current = questions[idx];

  useEffect(() => {
    if (phase !== 'play' || picked !== null || !current) return;
    if (timeLeft <= 0) { answer(''); return; }
    const t = setTimeout(() => setTimeLeft(v => v - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, phase, picked, current]);

  const finish = (finalScore: number) => {
    if (finished.current) return;
    finished.current = true;
    const canPay = !(mode === 'daily' && alreadyClaimed);
    const xp = canPay ? Math.min(mode === 'daily' ? 100 : 150, finalScore) : 0;
    setEarnedXp(xp);
    record(gameId, finalScore, xp);
    if (mode === 'daily' && canPay) localStorage.setItem(dailyKey, todayKey());
    setPhase('done');
  };

  const answer = (opt: string) => {
    if (picked !== null || !current) return;
    setPicked(opt);
    if (opt === current.answer) {
      const nextStreak = streak + 1;
      const pts = BASE[current.difficulty] + Math.min(nextStreak, 5) * 2 + Math.floor(timeLeft / 5);
      setStreak(nextStreak);
      setBestStreak(b => Math.max(b, nextStreak));
      setScore(s => s + pts);
      setCorrect(c => c + 1);
    } else {
      setStreak(0);
      if (mode === 'rush') setLives(l => l - 1);
    }
  };

  const next = () => {
    const outOfLives = mode === 'rush' && lives <= 0;
    if (outOfLives || idx + 1 >= questions.length) {
      finish(score);
      return;
    }
    setIdx(idx + 1);
    setPicked(null);
    setTimeLeft(TIME[questions[idx + 1].difficulty]);
  };

  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    QUIZ_BANK.forEach(x => { m[x.category] = (m[x.category] || 0) + 1; });
    return m;
  }, []);

  const title = mode === 'daily' ? 'Daily Challenge' : 'Quiz Rush';
  const gradient = mode === 'daily' ? 'from-amber-500 via-orange-500 to-rose-600' : 'from-purple-600 via-fuchsia-600 to-pink-600';
  const icon = mode === 'daily' ? '📅' : '🚀';

  if (phase === 'setup') {
    return (
      <GameFrame title={title} icon={icon} gradient={gradient} onExit={onExit}>
        <div className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Pick a topic</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {ROUND_SIZE} questions, 3 lives, a countdown on every question. Streaks and fast answers earn bonus points. {QUIZ_BANK.length} questions in the bank.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['All', ...QUIZ_CATEGORIES] as (QuizCategory | 'All')[]).map(c => {
              const active = category === c;
              return (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-transparent shadow-lg scale-105'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-accent-purple'
                  }`}
                >
                  <span>{c === 'All' ? '🎲' : CATEGORY_META[c].icon}</span>
                  <span>{c === 'All' ? 'Mixed' : c}</span>
                  <span className="opacity-60">{c === 'All' ? QUIZ_BANK.length : counts[c]}</span>
                </button>
              );
            })}
          </div>
          <button onClick={start} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-sm shadow-lg hover:brightness-110 transition-all">
            <Play className="w-4 h-4" /> Start round
          </button>
        </div>
      </GameFrame>
    );
  }

  if (phase === 'done') {
    const pct = Math.round((correct / Math.max(1, questions.length)) * 100);
    return (
      <GameFrame title={title} icon={icon} gradient={gradient} onExit={onExit}>
        <ResultPanel
          headline={pct >= 80 ? 'Outstanding!' : pct >= 50 ? 'Nice run!' : 'Keep practising'}
          sub={alreadyClaimed && mode === 'daily' ? 'You already claimed today’s XP. Come back tomorrow for a new set.' : `${correct} of ${questions.length} correct`}
          score={score}
          xp={earnedXp}
          rows={[['Accuracy', `${pct}%`], ['Best streak', bestStreak]]}
          onReplay={mode === 'daily' ? onExit : () => { setPhase('setup'); }}
          onExit={onExit}
        />
      </GameFrame>
    );
  }

  if (!current) return null;
  const total = TIME[current.difficulty];
  const pctLeft = Math.max(0, (timeLeft / total) * 100);

  return (
    <GameFrame
      title={title}
      icon={icon}
      gradient={gradient}
      onExit={onExit}
      stats={
        <>
          {mode === 'rush' && <StatPill label="Lives" value={'❤️'.repeat(Math.max(0, lives)) || '💀'} />}
          <StatPill label="Streak" value={`${streak}x`} tone="text-amber-300" />
          <StatPill label="Score" value={score} />
        </>
      }
    >
      <div className="space-y-5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold">
            <span className="text-slate-500 dark:text-slate-400">Question {idx + 1} / {questions.length}</span>
            <span className={timeLeft <= 5 ? 'text-rose-500 animate-pulse' : 'text-brand-600 dark:text-brand-400'}>{Math.max(0, timeLeft)}s</span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-linear ${timeLeft <= 5 ? 'bg-rose-500' : 'bg-gradient-to-r from-brand-500 to-accent-purple'}`}
              style={{ width: `${pctLeft}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold text-white bg-gradient-to-r ${CATEGORY_META[current.category].chip}`}>
            {CATEGORY_META[current.category].icon} {current.category}
          </span>
          <span className="px-2 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{current.difficulty}</span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{current.question}</h3>
        {current.code && <CodeBlock code={current.code} />}

        <div key={current.id} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {current.options.map((opt, i) => {
            const isRight = opt === current.answer;
            const isPicked = picked === opt;
            let cls = 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-accent-purple hover:-translate-y-0.5';
            if (picked !== null) {
              if (isRight) cls = 'bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-semibold';
              else if (isPicked) cls = 'bg-rose-500/10 border-rose-500 text-rose-700 dark:text-rose-300 animate-shake';
              else cls = 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500';
            }
            return (
              <button
                key={opt}
                disabled={picked !== null}
                onClick={() => answer(opt)}
                className={`p-4 rounded-xl border text-sm text-left transition-all flex items-center gap-3 ${cls}`}
              >
                <span className="w-6 h-6 rounded-lg bg-black/10 dark:bg-white/10 flex items-center justify-center text-[11px] font-extrabold shrink-0">{'ABCD'[i]}</span>
                <span className="flex-1">{opt}</span>
                {picked !== null && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                {picked !== null && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3 animate-fadeIn">
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed flex-1 min-w-[200px]">
              <strong className={picked === current.answer ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                {picked === current.answer ? 'Correct! ' : picked === '' ? 'Time is up. ' : 'Not quite. '}
              </strong>
              {current.explanation}
            </p>
            <button onClick={next} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-all">
              <span>{idx + 1 >= questions.length || (mode === 'rush' && lives <= 0) ? 'See results' : 'Next'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </GameFrame>
  );
};
