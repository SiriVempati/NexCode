import React, { useEffect, useRef, useState } from 'react';
import { MEMORY_SETS, MemorySet } from './gameData';
import { GameFrame, StatPill, ResultPanel, shuffle, useArcade } from './gameShared';

interface Card { id: number; pair: number; text: string }

const buildDeck = (set: MemorySet): Card[] =>
  shuffle(set.pairs.flatMap(([a, b], i) => [{ id: i * 2, pair: i, text: a }, { id: i * 2 + 1, pair: i, text: b }]));

export const MemoryMatch: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const { record } = useArcade();
  const [set, setSet] = useState<MemorySet | null>(null);
  const [deck, setDeck] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState({ score: 0, xp: 0 });
  const lock = useRef(false);

  const begin = (s: MemorySet) => {
    setSet(s); setDeck(buildDeck(s)); setFlipped([]); setMatched([]); setMoves(0); setSeconds(0); setDone(false); lock.current = false;
  };

  useEffect(() => {
    if (!set || done) return;
    const t = setInterval(() => setSeconds(v => v + 1), 1000);
    return () => clearInterval(t);
  }, [set, done]);

  const flip = (card: Card) => {
    if (lock.current || flipped.includes(card.id) || matched.includes(card.pair) || done) return;
    const nowFlipped = [...flipped, card.id];
    setFlipped(nowFlipped);
    if (nowFlipped.length === 2) {
      setMoves(m => m + 1);
      lock.current = true;
      const [a, b] = nowFlipped.map(id => deck.find(c => c.id === id)!);
      if (a.pair === b.pair) {
        setTimeout(() => {
          const newMatched = [...matched, a.pair];
          setMatched(newMatched);
          setFlipped([]);
          lock.current = false;
          if (set && newMatched.length === set.pairs.length) {
            const mv = moves + 1;
            const score = Math.max(50, 1000 - mv * 20 - seconds * 3);
            const xp = Math.max(15, 60 - Math.max(0, mv - set.pairs.length) * 3);
            setResult({ score, xp });
            setDone(true);
            record(`memory-${set.id}`, score, xp);
          }
        }, 450);
      } else {
        setTimeout(() => { setFlipped([]); lock.current = false; }, 900);
      }
    }
  };

  const gradient = 'from-cyan-600 via-sky-600 to-blue-700';

  if (!set) {
    return (
      <GameFrame title="Memory Match" icon="🧠" gradient={gradient} onExit={onExit}>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Flip two cards at a time and match each term with its meaning. Fewer moves and less time means a higher score.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {MEMORY_SETS.map(s => (
            <button key={s.id} onClick={() => begin(s)} className="text-left p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:border-cyan-500 hover:-translate-y-0.5 transition-all">
              <span className="text-3xl">{s.icon}</span>
              <p className="text-sm font-bold text-slate-900 dark:text-white mt-2">{s.title}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{s.pairs.length} pairs</p>
            </button>
          ))}
        </div>
      </GameFrame>
    );
  }

  if (done) {
    return (
      <GameFrame title={set.title} icon={set.icon} gradient={gradient} onExit={onExit}>
        <ResultPanel headline="All pairs matched!" sub={`${moves} moves in ${seconds}s`} score={result.score} xp={result.xp} rows={[['Moves', moves], ['Time', `${seconds}s`]]} onReplay={() => begin(set)} onExit={() => setSet(null)} />
      </GameFrame>
    );
  }

  return (
    <GameFrame title={set.title} icon={set.icon} gradient={gradient} onExit={() => setSet(null)} stats={<><StatPill label="Moves" value={moves} /><StatPill label="Time" value={`${seconds}s`} /><StatPill label="Pairs" value={`${matched.length}/${set.pairs.length}`} /></>}>
      <div className="grid grid-cols-4 gap-3 max-w-2xl mx-auto">
        {deck.map(card => {
          const isUp = flipped.includes(card.id) || matched.includes(card.pair);
          const isMatched = matched.includes(card.pair);
          return (
            <button key={card.id} onClick={() => flip(card)} aria-label={isUp ? card.text : 'Hidden card'} className="flip-scene h-24 sm:h-28">
              <div className={`flip-card w-full h-full ${isUp ? 'is-flipped' : ''}`}>
                <div className="flip-face rounded-xl bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center text-3xl text-white shadow-lg hover:brightness-110">?</div>
                <div className={`flip-face flip-back rounded-xl flex items-center justify-center p-2 text-center text-xs sm:text-sm font-bold border-2 ${isMatched ? 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300' : 'bg-white dark:bg-slate-800 border-cyan-500 text-slate-900 dark:text-white'}`}>
                  {card.text}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </GameFrame>
  );
};
