import React, { useState } from 'react';
import { DEFAULT_SKILL_PASSPORT } from '../../services/mockData';
import {
  UserCheck,
  Search,
  Filter,
  ShieldCheck,
  Award,
  CheckCircle2,
  ExternalLink,
  Mail,
  UserPlus,
  Briefcase,
} from 'lucide-react';

export const RecruiterPortal: React.FC = () => {
  const [skillSearch, setSkillSearch] = useState('');
  const [shortlisted, setShortlisted] = useState<string[]>([]);

  const candidates = [
    {
      id: 'cand-1',
      name: DEFAULT_SKILL_PASSPORT.studentName,
      headline: DEFAULT_SKILL_PASSPORT.headline,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      isPublic: DEFAULT_SKILL_PASSPORT.isPublicToRecruiters,
      verifiedSkills: DEFAULT_SKILL_PASSPORT.verifiedSkills,
      problemsSolved: DEFAULT_SKILL_PASSPORT.problemsSolved,
      interviewScore: 88,
      status: 'Available for Hire'
    },
    {
      id: 'cand-2',
      name: 'Rohan Sharma',
      headline: 'Backend Systems Engineer | Level 6 Learner',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      isPublic: true,
      verifiedSkills: [
        { skill: 'Java', proficiency: 'Advanced', score: 94 },
        { skill: 'Spring Boot', proficiency: 'Advanced', score: 90 },
        { skill: 'System Design', proficiency: 'Proficient', score: 85 },
      ],
      problemsSolved: 48,
      interviewScore: 91,
      status: 'Open to Offers'
    }
  ];

  const handleToggleShortlist = (id: string) => {
    setShortlisted(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const filteredCandidates = candidates.filter(c => {
    if (!c.isPublic) return false;
    if (!skillSearch) return true;
    return (
      c.name.toLowerCase().includes(skillSearch.toLowerCase()) ||
      c.headline.toLowerCase().includes(skillSearch.toLowerCase()) ||
      c.verifiedSkills.some(s => s.skill.toLowerCase().includes(skillSearch.toLowerCase()))
    );
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-slate-900 to-indigo-950 border border-slate-800 p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-purple/20 text-purple-300 text-xs font-semibold border border-accent-purple/30">
            <UserCheck className="w-4 h-4 text-purple-400" />
            <span>Recruiter & Evaluator Talent Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Discover Verified <span className="text-purple-400">Engineering Talent</span>
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Directly review candidate Digital Skill Passports, evaluated coding performance, verifiable certificates, and project milestones that students have explicitly approved for recruiter access.
          </p>
        </div>
      </div>

      {/* Candidate Search Bar */}
      <div className="rounded-2xl bg-navy-900 border border-slate-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={skillSearch}
            onChange={e => setSkillSearch(e.target.value)}
            placeholder="Search by verified skill: Python, Java, React, DSA, System Design..."
            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span>Shortlisted Candidates: <strong className="text-white font-mono">{shortlisted.length}</strong></span>
        </div>
      </div>

      {/* Candidates List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCandidates.map(cand => {
          const isShortlisted = shortlisted.includes(cand.id);

          return (
            <div
              key={cand.id}
              className="rounded-2xl bg-navy-900 border border-slate-800 p-6 flex flex-col justify-between space-y-5 hover:border-slate-700 transition-all shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={cand.avatar}
                      alt={cand.name}
                      className="w-14 h-14 rounded-2xl object-cover ring-2 ring-brand-500/40"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-white text-base">{cand.name}</h3>
                        <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> Verified
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{cand.headline}</p>
                    </div>
                  </div>
                </div>

                {/* Score Stats */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700">
                    <span className="text-[10px] text-slate-400">Coding Arena</span>
                    <p className="text-brand-300 font-bold mt-0.5">{cand.problemsSolved} Problems Tested</p>
                  </div>
                  <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700">
                    <span className="text-[10px] text-slate-400">Interview Studio</span>
                    <p className="text-emerald-400 font-bold mt-0.5">{cand.interviewScore}% Readiness</p>
                  </div>
                </div>

                {/* Verified Skills Tags */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Verified Skills:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {cand.verifiedSkills.map(sk => (
                      <span
                        key={sk.skill}
                        className="text-[10px] bg-slate-800 text-brand-300 px-2.5 py-1 rounded-md border border-slate-700 font-semibold"
                      >
                        {sk.skill} ({sk.score}%)
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => alert(`Opening official Digital Skill Passport verification for ${cand.name}.`)}
                  className="text-xs text-brand-400 hover:underline font-semibold flex items-center gap-1"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>View Passport</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleShortlist(cand.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isShortlisted
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700'
                    }`}
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>{isShortlisted ? 'Shortlisted' : 'Shortlist'}</span>
                  </button>

                  <button
                    onClick={() => alert(`Interview invitation email dispatched to ${cand.name}.`)}
                    className="px-3.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Contact</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
