import React, { useState } from 'react';
import { QuizQuestion } from '../../types';

export const ExamModal: React.FC<{ title: string; questions: QuizQuestion[]; passPct: number; onClose: () => void; onPass: () => void }> = ({ title, questions, passPct, onClose, onPass }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  const score = questions.filter(q => answers[q.id] === q.correctIndex).length;
  const pct = questions.length ? Math.round((score / questions.length) * 100) : 0;
  const passed = pct >= passPct;
  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="max-w-2xl w-full rounded-3xl bg-slate-950 border border-slate-800 p-6 space-y-5 my-auto">
        <div className="flex justify-between items-start">
          <div><h3 className="text-lg font-extrabold text-white">Final Exam: {title}</h3><p className="text-xs text-slate-400">{questions.length} questions · pass mark {passPct}%</p></div>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-sm">Close</button>
        </div>
        {questions.map((q, i) => (
          <div key={q.id} className="space-y-2">
            <p className="text-sm font-semibold text-white">{i + 1}. {q.question}</p>
            <div className="grid gap-1.5">
              {q.options.map((o, oi) => {
                const sel = answers[q.id] === oi;
                const correct = done && oi === q.correctIndex;
                const wrong = done && sel && oi !== q.correctIndex;
                return (
                  <button key={oi} disabled={done} onClick={() => setAnswers({ ...answers, [q.id]: oi })}
                    className={`text-left text-xs px-3 py-2 rounded-lg border ${correct ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300' : wrong ? 'border-rose-500 bg-rose-500/10 text-rose-300' : sel ? 'border-brand-400 bg-brand-500/10 text-white' : 'border-slate-700 text-slate-300 hover:border-slate-500'}`}>{o}</button>
                );
              })}
            </div>
            {done && <p className="text-[11px] text-slate-400">{q.explanation}</p>}
          </div>
        ))}
        {!done ? (
          <button disabled={Object.keys(answers).length < questions.length} onClick={() => { setDone(true); if (pct >= passPct) onPass(); }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 disabled:opacity-40 text-white font-bold text-xs">Submit Exam</button>
        ) : (
          <div className={`rounded-xl p-4 text-sm font-bold ${passed ? 'bg-emerald-500/10 text-emerald-300' : 'bg-rose-500/10 text-rose-300'}`}>
            Score {score}/{questions.length} ({pct}%) — {passed ? 'Passed! You can now mint this certificate.' : 'Not passed. Review the course and retry.'}
          </div>
        )}
      </div>
    </div>
  );
};
