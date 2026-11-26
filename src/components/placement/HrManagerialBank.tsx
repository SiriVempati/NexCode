import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

type Kind = 'HR' | 'Managerial' | 'Behavioural' | 'Situational';
interface HrQ { kind: Kind; q: string; why: string; approach: string; sample: string }

const BANK: HrQ[] = [
  { kind: 'HR', q: 'Tell me about yourself.', why: 'Opens almost every interview and tests how clearly you can summarise yourself.', approach: 'Present, past, future: current degree and skills, one or two key projects, then why this role.', sample: 'I am a final-year CSE student who enjoys building full stack apps. I built a placement portal used by 300 students and completed an internship in backend development. I want to start my career in a team where I can keep learning at scale, which is why this role at {company} excites me.' },
  { kind: 'HR', q: 'What are your strengths and weaknesses?', why: 'Checks self-awareness and honesty.', approach: 'Choose a strength relevant to the job with proof. For the weakness, pick a real but non-critical one and show your fix.', sample: 'My strength is learning quickly: I picked up React in three weeks for a hackathon and shipped a working demo. My weakness is that I used to over-polish before asking for feedback, so now I share early drafts with my team.' },
  { kind: 'HR', q: 'Why should we hire you?', why: 'Invites you to sell your fit.', approach: 'Match two or three of your proven skills to the job description, plus your attitude to learning.', sample: 'You need someone who can contribute quickly and keep learning. I have hands-on project experience with the core stack in the job description, solid problem-solving practice, and I take feedback well.' },
  { kind: 'HR', q: 'Why do you want to join {company}?', why: 'Tests research and genuine interest.', approach: 'Name one product, value or growth programme of the company and connect it to your goals.', sample: 'I admire {company}\'s scale and the learning culture for freshers. The training and the variety of projects will help me grow into a strong engineer while contributing to real clients.' },
  { kind: 'HR', q: 'Are you willing to relocate or work in shifts?', why: 'Service companies need flexibility.', approach: 'Be positive and specific. Do not say yes if you really cannot, but explain what you can do.', sample: 'Yes, I am comfortable relocating. I see it as a chance to learn from different teams, and I can adapt to shift timings when the project needs it.' },
  { kind: 'HR', q: 'Where do you see yourself in five years?', why: 'Checks ambition and commitment.', approach: 'Show a growth ladder inside the company, not a different career.', sample: 'In five years I want to be a confident senior engineer who owns modules end to end and mentors new joiners, and I hope to be on that path at {company}.' },
  { kind: 'HR', q: 'What are your salary expectations?', why: 'Checks realism and flexibility.', approach: 'Defer politely or give a market-based range. Mention that learning and growth matter to you.', sample: 'I am open to the standard package for this role and would like to understand the full growth path. I am sure the offer will be fair for my skills.' },
  { kind: 'HR', q: 'Do you have any questions for us?', why: 'Shows curiosity and preparation.', approach: 'Ask about training, team structure, or what success looks like in the first six months.', sample: 'What does the onboarding and training programme look like for freshers, and what would success look like in my first six months?' },

  { kind: 'Managerial', q: 'How do you prioritise when you have several deadlines at once?', why: 'Tests planning and judgement.', approach: 'Describe a framework (urgency vs impact), communication with stakeholders, and an example.', sample: 'I list tasks by impact and deadline, confirm priorities with my lead, and break big items into small deliverables. During exams and a hackathon in the same week, I finished the critical demo first and delegated documentation to a teammate.' },
  { kind: 'Managerial', q: 'Describe how you would lead a team that is behind schedule.', why: 'Tests leadership under pressure.', approach: 'Diagnose first, then re-plan, remove blockers, communicate early and track progress daily.', sample: 'I would first find the cause of the delay, then cut scope to the must-haves, assign work by strength, hold short daily check-ins, and keep stakeholders informed with a revised timeline.' },
  { kind: 'Managerial', q: 'How do you handle a team member who is not contributing?', why: 'Tests people management.', approach: 'Talk privately, seek the reason, offer help, set clear expectations, and escalate only if needed.', sample: 'I would speak with them one-to-one to understand if something is blocking them, offer help, agree on small clear tasks, and only involve the mentor if things did not improve.' },
  { kind: 'Managerial', q: 'How do you make decisions with incomplete information?', why: 'Tests judgement and risk handling.', approach: 'Gather the key facts quickly, weigh risks, choose a reversible option, and review the result.', sample: 'I collect the critical facts within a time limit, list options with risks, pick the one that is easiest to reverse, and review the outcome so the team learns from it.' },
  { kind: 'Managerial', q: 'How would you motivate a team during a stressful project?', why: 'Tests leadership style.', approach: 'Clarify goals, recognise small wins, share workload fairly, and stay approachable.', sample: 'I would break the goal into milestones, celebrate each one, make sure the workload is fair, and keep communication open so people can raise problems early.' },
  { kind: 'Managerial', q: 'How do you give or receive critical feedback?', why: 'Tests maturity and communication.', approach: 'Be specific, kind and focused on behaviour. When receiving, listen, thank, and act.', sample: 'I give feedback privately with a specific example and a suggestion. When I receive it, I listen without defending, ask clarifying questions, and show improvement in the next iteration.' },

  { kind: 'Behavioural', q: 'Tell me about a time you failed.', why: 'Tests accountability and learning.', approach: 'STAR: a real failure, what you owned, what you changed, and the improved result.', sample: 'In a group project I underestimated the time for integration and we missed an internal deadline. I owned it, created a weekly integration schedule, and the next project shipped two days early.' },
  { kind: 'Behavioural', q: 'Describe a time you worked in a team to achieve a goal.', why: 'Tests collaboration.', approach: 'Explain your specific role, how you handled differences, and the measurable result.', sample: 'In a four-member hackathon team I built the backend APIs while others handled UI and design. We resolved disagreements by testing both options, and finished in the top 10 out of 120 teams.' },
  { kind: 'Behavioural', q: 'Tell me about a time you resolved a conflict.', why: 'Tests emotional intelligence.', approach: 'Show that you listened, found common ground, and kept the relationship intact.', sample: 'Two teammates disagreed on the database design. I asked each to present trade-offs, we compared them against our needs, and agreed on a hybrid that both supported.' },
  { kind: 'Behavioural', q: 'Describe a situation where you learned a new skill quickly.', why: 'Tests adaptability.', approach: 'Show your learning method and the result you produced with that skill.', sample: 'For my internship I needed Docker. I followed a structured tutorial, containerised a sample app in two days, and then used it to simplify deployment for the whole team.' },
  { kind: 'Behavioural', q: 'Tell me about a time you showed initiative.', why: 'Tests ownership.', approach: 'Describe something you started without being asked and its impact.', sample: 'I noticed our club tracked attendance on paper, so I built a simple web form and spreadsheet automation that saved the coordinators about two hours each week.' },

  { kind: 'Situational', q: 'Your manager gives you a task you have never done before. What do you do?', why: 'Tests resourcefulness.', approach: 'Clarify requirements, research, ask targeted questions, and deliver in small steps with early feedback.', sample: 'I would clarify the expected outcome, research for a few hours, ask a senior a focused question if blocked, and share an early version for feedback.' },
  { kind: 'Situational', q: 'You find a serious bug just before a release. What will you do?', why: 'Tests ethics and communication.', approach: 'Report immediately, assess impact, propose a fix or rollback, and document it.', sample: 'I would tell my lead right away with the impact and reproduction steps, propose a quick fix or a delayed release, and make sure a test covers it afterwards.' },
  { kind: 'Situational', q: 'The client changes requirements late in the project. How do you respond?', why: 'Tests flexibility and scope control.', approach: 'Understand the reason, assess effort, discuss trade-offs and agree on revised timeline.', sample: 'I would understand why the change is needed, estimate the effort, and discuss options with my manager such as adjusting scope or timeline, then confirm the decision in writing.' },
  { kind: 'Situational', q: 'You disagree with your manager\'s technical approach. What do you do?', why: 'Tests respectful assertiveness.', approach: 'Raise it privately with data, listen to their reasoning, and commit to the final decision.', sample: 'I would share my concern privately with a concrete comparison. If they still prefer their approach, I would fully support it and help it succeed.' },
];

const KINDS: ('All' | Kind)[] = ['All', 'HR', 'Managerial', 'Behavioural', 'Situational'];

export const HrManagerialBank: React.FC<{ companyName: string }> = ({ companyName }) => {
  const [kind, setKind] = useState<'All' | Kind>('All');
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const short = companyName.replace(/\s*\(.*\)/, '');
  const fill = (t: string) => t.split('{company}').join(short);
  const list = BANK.map((b, i) => ({ b, i })).filter(x => kind === 'All' || x.b.kind === kind);

  return (
    <div className="space-y-4 pt-4 border-t border-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-white">HR & Managerial Question Bank ({BANK.length})</h3>
          <p className="text-xs text-slate-400 mt-0.5">Common questions across campus interviews, with how to answer and a sample answer tailored to {short}.</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {KINDS.map(k => (
            <button key={k} onClick={() => setKind(k)} className={`px-3 py-1 rounded-lg text-[11px] font-semibold border transition-all ${kind === k ? 'bg-brand-600 border-brand-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'}`}>
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {list.map(({ b, i }) => {
          const isOpen = !!open[i];
          return (
            <div key={i} className="rounded-xl bg-slate-800/40 border border-slate-700">
              <button onClick={() => setOpen(o => ({ ...o, [i]: !isOpen }))} className="w-full flex items-center justify-between gap-3 p-4 text-left">
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${b.kind === 'HR' ? 'bg-sky-500/20 text-sky-300' : b.kind === 'Managerial' ? 'bg-purple-500/20 text-purple-300' : b.kind === 'Behavioural' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>{b.kind}</span>
                  <span className="text-xs font-bold text-white">{fill(b.q)}</span>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
              </button>
              {isOpen && (
                <div className="px-4 pb-4 space-y-2 text-xs animate-fadeIn">
                  <p className="text-amber-400 font-semibold">💡 Why they ask: <span className="font-normal text-slate-300">{b.why}</span></p>
                  <p className="text-slate-300"><strong className="text-white">How to answer:</strong> {b.approach}</p>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 leading-relaxed">
                    <strong className="text-emerald-400">Sample answer:</strong> {fill(b.sample)}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
