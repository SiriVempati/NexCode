import React, { useState } from 'react';
import { CompanyPrep } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, Circle, Zap, ArrowRight } from 'lucide-react';

interface Activity {
  id: string;
  icon: string;
  title: string;
  detail: string;
  xp: number;
  action?: { label: string; run: () => void };
}

const storeKey = (uid: string) => `nexcode_placement_activities_${uid}`;

const load = (uid: string): Record<string, boolean> => {
  try {
    const raw = localStorage.getItem(storeKey(uid));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

export const PlacementActivities: React.FC<{ company: CompanyPrep }> = ({ company }) => {
  const { user, addXP } = useAuth();
  const { setCurrentView, setSelectedProblemId, setIsAIAssistantOpen, setAiAssistantTab } = useApp();
  const [done, setDone] = useState<Record<string, boolean>>(() => load(user.id));

  const short = company.name.replace(/\s*\(.*\)/, '');
  const key = (id: string) => `${company.id}:${id}`;

  const activities: Activity[] = [
    {
      id: 'pipeline', icon: '🗺️', title: `Map the ${short} hiring pipeline`, xp: 10,
      detail: `Read all ${company.hiringProcess.length} rounds and note the eligibility cut-off before you plan your preparation.`,
    },
    {
      id: 'pattern', icon: '📊', title: 'Study the exam pattern and set a time plan', xp: 10,
      detail: `Total test time is about ${company.assessmentPattern.reduce((s, p) => s + p.durationMins, 0)} minutes. Decide how long you will spend on each section.`,
    },
    {
      id: 'aptitude', icon: '🧮', title: 'Aptitude drill', xp: 20,
      detail: `Practise: ${company.aptitudeTopics.join(', ')}. Solve 15 questions against a timer.`,
      action: { label: 'Play Game Zone', run: () => setCurrentView('games') },
    },
    {
      id: 'technical', icon: '💡', title: 'Revise technical topics', xp: 20,
      detail: `Revise: ${company.technicalTopics.join(', ')}. Write down one example for each.`,
      action: { label: 'Ask AI Coach', run: () => { setIsAIAssistantOpen(true); setAiAssistantTab('tutor'); } },
    },
    {
      id: 'pyq', icon: '📝', title: 'Attempt every practice question', xp: 15,
      detail: `Open the Questions tab and answer all ${company.sampleQuestions.length} sample questions before revealing the solution.`,
    },
    {
      id: 'coding', icon: '💻', title: 'Solve a coding round problem', xp: 30,
      detail: company.codingRoundQuestions.length
        ? `Try "${company.codingRoundQuestions[0].title}" and analyse its time and space complexity.`
        : 'Solve one problem from the Coding Arena.',
      action: { label: 'Open Coding Arena', run: () => { setSelectedProblemId('prob-1'); setCurrentView('arena'); } },
    },
    {
      id: 'mock', icon: '🎤', title: 'Take a mock interview', xp: 30,
      detail: `Run one full mock interview and rehearse your answer to "${company.hrQuestions[0]?.question ?? 'Tell me about yourself'}".`,
      action: { label: 'Mock Interview', run: () => setCurrentView('interview') },
    },
    {
      id: 'resume', icon: '📄', title: 'Tailor your resume and projects', xp: 15,
      detail: `Prepare a two-minute pitch for your best project that fits the ${short} role and its tech stack.`,
      action: { label: 'Career Center', run: () => setCurrentView('career') },
    },
  ];

  const finished = activities.filter(a => done[key(a.id)]).length;
  const pct = Math.round((finished / activities.length) * 100);
  const totalXp = activities.reduce((s, a) => s + a.xp, 0);

  const toggle = (a: Activity) => {
    const k = key(a.id);
    const next = { ...done, [k]: !done[k] };
    setDone(next);
    try { localStorage.setItem(storeKey(user.id), JSON.stringify(next)); } catch { /* storage unavailable */ }
    // Pay XP only the first time an activity is ever completed.
    const paidKey = `${storeKey(user.id)}_paid`;
    let paid: Record<string, boolean> = {};
    try { paid = JSON.parse(localStorage.getItem(paidKey) || '{}'); } catch { /* ignore */ }
    if (next[k] && !paid[k]) {
      paid[k] = true;
      try { localStorage.setItem(paidKey, JSON.stringify(paid)); } catch { /* ignore */ }
      addXP(a.xp, `Placement activity: ${short}`);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-white">Preparation Activities for {short}</h3>
          <p className="text-xs text-slate-400 mt-0.5">Tick each activity as you finish it. Earn up to {totalXp} XP.</p>
        </div>
        <div className="flex items-center gap-3 min-w-[200px]">
          <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-brand-500 to-emerald-400 transition-all" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-xs font-bold text-brand-400 font-mono">{finished}/{activities.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activities.map(a => {
          const isDone = !!done[key(a.id)];
          return (
            <div key={a.id} className={`p-4 rounded-xl border space-y-3 transition-all ${isDone ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-slate-800/40 border-slate-700/60'}`}>
              <div className="flex items-start gap-3">
                <span className="text-2xl">{a.icon}</span>
                <div className="flex-1">
                  <p className="text-xs font-bold text-white">{a.title}</p>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{a.detail}</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 flex items-center gap-1 shrink-0">
                  <Zap className="w-3 h-3" />+{a.xp}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <button onClick={() => toggle(a)} className={`flex items-center gap-1.5 text-xs font-semibold ${isDone ? 'text-emerald-400' : 'text-slate-300 hover:text-white'}`}>
                  {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                  {isDone ? 'Completed' : 'Mark as done'}
                </button>
                {a.action && (
                  <button onClick={a.action.run} className="flex items-center gap-1 text-xs font-bold text-brand-400 hover:text-brand-300">
                    {a.action.label} <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
