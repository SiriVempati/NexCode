import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Trophy, Users, Calendar, Zap, ExternalLink, CheckCircle2, Send, Rocket } from 'lucide-react';

interface Hack {
  id: string; title: string; icon: string; theme: string; desc: string; startInDays: number; durationHrs: number;
  teamSize: string; skills: string[]; xp: number; prize: string;
}

const HACKS: Hack[] = [
  { id: 'h-campus-build', title: 'Campus Build-a-thon', icon: '🏗️', theme: 'Full Stack', desc: 'Build a working web app that solves a real campus problem such as attendance, notes sharing or events.', startInDays: 7, durationHrs: 24, teamSize: '1 to 4', skills: ['React', 'Node.js', 'SQL'], xp: 150, prize: 'Gold Hackathon Certificate' },
  { id: 'h-ai-sprint', title: 'GenAI Sprint', icon: '🤖', theme: 'AI & LLMs', desc: 'Create an AI assistant or RAG tool for students using any LLM API within the time limit.', startInDays: 14, durationHrs: 36, teamSize: '2 to 4', skills: ['Python', 'LLMs', 'RAG'], xp: 200, prize: 'AI Innovator Certificate' },
  { id: 'h-green-code', title: 'Code for Good', icon: '🌱', theme: 'Social Impact', desc: 'Design a technology solution for sustainability, accessibility or rural education.', startInDays: 21, durationHrs: 48, teamSize: '2 to 5', skills: ['Product thinking', 'Any stack'], xp: 180, prize: 'Impact Maker Certificate' },
  { id: 'h-sec-ctf', title: 'Secure-the-Flag', icon: '🛡️', theme: 'Cybersecurity', desc: 'Solve web, crypto and forensics challenges and write up how you cracked them.', startInDays: 30, durationHrs: 12, teamSize: '1 to 3', skills: ['Networking', 'Linux', 'Security'], xp: 120, prize: 'Security Ace Certificate' },
];

const EXTERNAL = [
  { name: 'Smart India Hackathon', note: 'Nationwide government problem statements for students.', url: 'https://www.sih.gov.in/' },
  { name: 'Devpost', note: 'Global online hackathons with prizes and portfolio exposure.', url: 'https://devpost.com/hackathons' },
  { name: 'Major League Hacking', note: 'Student hackathon league with weekend events.', url: 'https://mlh.io/' },
  { name: 'Unstop', note: 'Campus hackathons, coding contests and company challenges in India.', url: 'https://unstop.com/hackathons' },
  { name: 'HackerEarth', note: 'Hackathons and hiring challenges from top companies.', url: 'https://www.hackerearth.com/challenges/hackathon/' },
];

interface Entry { registered: boolean; teamName?: string; project?: string; link?: string; submitted?: boolean }
type Book = Record<string, Entry>;
const storeKey = (uid: string) => `nexcode_hackathons_${uid}`;
const load = (uid: string): Book => { try { return JSON.parse(localStorage.getItem(storeKey(uid)) || '{}'); } catch { return {}; } };

const dateIn = (days: number) => new Date(Date.now() + days * 86400000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export const HackathonsTab: React.FC = () => {
  const { user, addXP } = useAuth();
  const [book, setBook] = useState<Book>(() => load(user.id));
  const [openForm, setOpenForm] = useState<string | null>(null);
  const [form, setForm] = useState({ teamName: '', project: '', link: '' });

  const save = (next: Book) => {
    setBook(next);
    try { localStorage.setItem(storeKey(user.id), JSON.stringify(next)); } catch { /* storage unavailable */ }
  };

  const register = (h: Hack) => save({ ...book, [h.id]: { ...(book[h.id] || {}), registered: true } });
  const withdraw = (h: Hack) => { const n = { ...book }; delete n[h.id]; save(n); };

  const submit = (h: Hack) => {
    if (!form.project.trim()) return;
    save({ ...book, [h.id]: { registered: true, teamName: form.teamName.trim() || 'Solo', project: form.project.trim(), link: form.link.trim(), submitted: true } });
    addXP(h.xp, `Hackathon: ${h.title}`);
    setOpenForm(null);
    setForm({ teamName: '', project: '', link: '' });
  };

  const registeredCount = HACKS.filter(h => book[h.id]?.registered).length;
  const submitted = HACKS.filter(h => book[h.id]?.submitted);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-r from-purple-950/50 via-navy-900 to-slate-900 border border-purple-800/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-white flex items-center gap-2"><Rocket className="w-5 h-5 text-purple-400" /><span>Hackathons</span></h2>
          <p className="text-xs text-slate-300 max-w-2xl">Register for campus hackathons, submit your project to earn XP and a participation record for your skill passport, and discover external hackathons to build your portfolio.</p>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 rounded-xl bg-black/30 border border-white/10 text-center"><p className="text-lg font-extrabold text-white">{registeredCount}</p><p className="text-[10px] uppercase tracking-wider text-slate-400">Registered</p></div>
          <div className="px-4 py-2 rounded-xl bg-black/30 border border-white/10 text-center"><p className="text-lg font-extrabold text-white">{submitted.length}</p><p className="text-[10px] uppercase tracking-wider text-slate-400">Submitted</p></div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white">Upcoming Campus Hackathons <span className="text-[11px] font-normal text-slate-500">(sample schedule)</span></h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {HACKS.map(h => {
            const e = book[h.id];
            return (
              <div key={h.id} className="rounded-2xl bg-navy-900 border border-slate-800 p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-3xl p-2.5 rounded-xl bg-slate-800 border border-slate-700">{h.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-white">{h.title}</h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">{h.theme}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{h.desc}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300">
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-brand-400" />Starts {dateIn(h.startInDays)}</span>
                  <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-amber-400" />{h.durationHrs} hours · +{h.xp} XP</span>
                  <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-emerald-400" />Team of {h.teamSize}</span>
                  <span className="flex items-center gap-1.5"><Trophy className="w-3.5 h-3.5 text-amber-400" />{h.prize}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">{h.skills.map(s => <span key={s} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">{s}</span>)}</div>

                {e?.submitted ? (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-xs space-y-1">
                    <p className="font-bold text-emerald-400 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" />Project submitted: {e.project}</p>
                    <p className="text-slate-400">Team: {e.teamName}{e.link ? <> · <a href={e.link} target="_blank" rel="noopener noreferrer" className="text-brand-400 hover:underline">Project link</a></> : null}</p>
                  </div>
                ) : e?.registered ? (
                  <div className="space-y-3">
                    {openForm === h.id ? (
                      <div className="space-y-2">
                        <input value={form.teamName} onChange={ev => setForm(f => ({ ...f, teamName: ev.target.value }))} placeholder="Team name (optional)" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none" />
                        <input value={form.project} onChange={ev => setForm(f => ({ ...f, project: ev.target.value }))} placeholder="Project title *" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none" />
                        <input value={form.link} onChange={ev => setForm(f => ({ ...f, link: ev.target.value }))} placeholder="GitHub / demo link (optional)" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none" />
                        <div className="flex gap-2">
                          <button onClick={() => submit(h)} disabled={!form.project.trim()} className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold text-xs flex items-center justify-center gap-1.5"><Send className="w-3.5 h-3.5" />Submit & earn {h.xp} XP</button>
                          <button onClick={() => setOpenForm(null)} className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold">Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <button onClick={() => setOpenForm(h.id)} className="flex-1 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs">Submit project</button>
                        <button onClick={() => withdraw(h)} className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold">Withdraw</button>
                      </div>
                    )}
                    <p className="text-[11px] text-emerald-400 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" />You are registered</p>
                  </div>
                ) : (
                  <button onClick={() => register(h)} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-brand-600 hover:from-purple-500 hover:to-brand-500 text-white font-bold text-xs shadow-lg transition-all">Register now</button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {submitted.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-white">My Hackathon Record</h3>
          <div className="rounded-xl border border-slate-800 overflow-hidden">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-800 text-slate-300"><tr><th className="p-3">Hackathon</th><th className="p-3">Team</th><th className="p-3">Project</th><th className="p-3">XP</th></tr></thead>
              <tbody className="divide-y divide-slate-800 text-slate-200">
                {submitted.map(h => (
                  <tr key={h.id}><td className="p-3 font-medium text-white">{h.icon} {h.title}</td><td className="p-3">{book[h.id].teamName}</td><td className="p-3">{book[h.id].project}</td><td className="p-3 font-mono text-amber-400">+{h.xp}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white">Explore External Hackathons</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {EXTERNAL.map(x => (
            <a key={x.name} href={x.url} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-navy-900 border border-slate-800 hover:border-brand-500 transition-all space-y-1.5 block">
              <p className="text-sm font-bold text-white flex items-center justify-between">{x.name}<ExternalLink className="w-3.5 h-3.5 text-slate-500" /></p>
              <p className="text-xs text-slate-400">{x.note}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
