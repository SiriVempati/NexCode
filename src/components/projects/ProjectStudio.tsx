import React, { useState } from 'react';
import { INITIAL_PROJECTS } from '../../services/mockData';
import { ProjectTrack } from '../../types';
import { useAuth } from '../../context/AuthContext';
import {
  FolderGit2,
  CheckCircle2,
  Circle,
  Sparkles,
  GitBranch,
  ExternalLink,
  Code2,
  Clock,
  Send,
  Award,
} from 'lucide-react';

export const ProjectStudio: React.FC = () => {
  const { user, addXP, celebrate } = useAuth();

  const [projects, setProjects] = useState<ProjectTrack[]>(INITIAL_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0].id);
  const [repoInput, setRepoInput] = useState('');
  const [isReviewing, setIsReviewing] = useState(false);
  const [showIdeaModal, setShowIdeaModal] = useState(false);
  const [generatedIdeas, setGeneratedIdeas] = useState<any[]>([]);

  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const toggleMilestone = (projectId: string, milestoneId: string) => {
    setProjects(prev =>
      prev.map(p => {
        if (p.id !== projectId) return p;
        const updatedMilestones = p.milestones.map(m => {
          if (m.id !== milestoneId) return m;
          const willComplete = !m.isCompleted;
          if (willComplete) addXP(50, 'Completed Project Milestone');
          return { ...m, isCompleted: willComplete };
        });
        return { ...p, milestones: updatedMilestones };
      })
    );
  };

  const handleReviewProject = async () => {
    if (!repoInput.trim()) return;
    setIsReviewing(true);

    await new Promise(r => setTimeout(r, 1000));

    setProjects(prev =>
      prev.map(p => {
        if (p.id !== activeProject.id) return p;
        return {
          ...p,
          githubRepoUrl: repoInput,
          aiReviewScore: 94,
          aiFeedback: 'Excellent architecture: Codebase exhibits strong modularity, clean test mocks, and robust Dockerfile multi-stage builds. Production readiness rating: High.'
        };
      })
    );

    addXP(150, 'Project Reviewed & Verified');
    setIsReviewing(false);
    celebrate();
  };

  const handleGenerateIdeas = async () => {
    setShowIdeaModal(true);
    setGeneratedIdeas([
      {
        title: 'Distributed Rate Limiting Gateway',
        domain: 'Cloud / Systems',
        tech: ['Go', 'Redis', 'Docker'],
        desc: 'Implement a token-bucket algorithm reverse proxy that throttles malicious API traffic.'
      },
      {
        title: 'Multimodal RAG Resume Search Engine',
        domain: 'AI / ML',
        tech: ['Python', 'LangChain', 'ChromaDB', 'FastAPI'],
        desc: 'Vector embedding search that parses candidate PDFs and matches job descriptions semantically.'
      }
    ]);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-slate-900 to-brand-950 border border-slate-800 p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30">
              <FolderGit2 className="w-4 h-4 text-brand-400" />
              <span>Project Development Studio</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Build Real-World <span className="text-brand-400">Industry Projects</span>
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Step-by-step milestone roadmaps, architectural blueprints, GitHub code submission, and automated AI project code reviews to prove your engineering ability.
            </p>
          </div>

          <button
            onClick={handleGenerateIdeas}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-accent-purple to-brand-600 hover:from-purple-500 hover:to-brand-500 text-white font-bold text-xs shadow-lg shadow-purple-500/20 transition-all shrink-0"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>AI Project Generator</span>
          </button>
        </div>
      </div>

      {/* Projects Grid & Milestone Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Col: Projects List */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            Active Projects ({projects.length})
          </h2>

          <div className="space-y-3">
            {projects.map(proj => {
              const completedM = proj.milestones.filter(m => m.isCompleted).length;
              const isSelected = proj.id === activeProject.id;

              return (
                <button
                  key={proj.id}
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all ${
                    isSelected
                      ? 'bg-brand-950/20 border-brand-500 shadow-xl'
                      : 'bg-navy-900 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-500/20 text-brand-400 border border-brand-500/30">
                      {proj.category}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400">{proj.level}</span>
                  </div>

                  <h3 className="font-bold text-white text-sm mt-2">{proj.title}</h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{proj.description}</p>

                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{completedM}/{proj.milestones.length} Milestones</span>
                    <span className="font-mono">{proj.estimatedHours} Hours</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 2 Cols: Milestone Board & AI Reviewer */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl bg-navy-900 border border-slate-800 p-8 space-y-6 shadow-2xl">
            {/* Project Header */}
            <div className="border-b border-slate-800 pb-5 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-brand-400">{activeProject.category}</span>
                <span>•</span>
                <span className="text-xs text-slate-400">{activeProject.estimatedHours} Estimated Hours</span>
              </div>
              <h2 className="text-xl font-bold text-white">{activeProject.title}</h2>
              <p className="text-xs text-slate-300 leading-relaxed">{activeProject.description}</p>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {activeProject.techStack.map(tech => (
                  <span key={tech} className="text-[10px] bg-slate-800 text-brand-300 px-2.5 py-1 rounded-md border border-slate-700 font-mono">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Milestones Checklist */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Milestones & Architecture Checklist:
              </h3>

              <div className="space-y-3">
                {activeProject.milestones.map(m => (
                  <div
                    key={m.id}
                    onClick={() => toggleMilestone(activeProject.id, m.id)}
                    className={`p-4 rounded-xl border text-xs cursor-pointer transition-all flex items-start gap-3 ${
                      m.isCompleted
                        ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-200'
                        : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-800/70'
                    }`}
                  >
                    {m.isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <p className={`font-bold ${m.isCompleted ? 'text-white' : 'text-slate-200'}`}>
                        {m.title}
                      </p>
                      <p className="text-[11px] text-slate-400">{m.description}</p>
                      <p className="text-[10px] text-brand-400 font-mono">Deliverable: {m.deliverable}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* GitHub Repo Submission & AI Project Reviewer */}
            <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
              <div className="flex items-center gap-2 font-bold text-white text-xs">
                <GitBranch className="w-4 h-4 text-brand-400" />
                <span>Submit GitHub Repository for AI Verification</span>
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={repoInput}
                  onChange={e => setRepoInput(e.target.value)}
                  placeholder="https://github.com/username/project-repo"
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                />
                <button
                  disabled={isReviewing || !repoInput.trim()}
                  onClick={handleReviewProject}
                  className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isReviewing ? 'Analyzing...' : 'Run Review'}</span>
                </button>
              </div>

              {activeProject.aiReviewScore && (
                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/50 space-y-2 animate-fadeIn">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                      <Award className="w-4 h-4" /> AI Project Verification Score:
                    </span>
                    <span className="text-base font-extrabold text-emerald-300 font-mono">
                      {activeProject.aiReviewScore} / 100
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeProject.aiFeedback}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* AI Project Idea Modal */}
      {showIdeaModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="max-w-lg w-full rounded-2xl bg-navy-900 border border-slate-800 p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>AI Recommended Project Ideas</span>
              </h3>
              <button
                onClick={() => setShowIdeaModal(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              {generatedIdeas.map((idea, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white text-sm">{idea.title}</span>
                    <span className="text-[10px] bg-brand-500/20 text-brand-300 px-2 py-0.5 rounded font-semibold">
                      {idea.domain}
                    </span>
                  </div>
                  <p className="text-slate-300">{idea.desc}</p>
                  <p className="text-[11px] text-slate-400 font-mono">Tech Stack: {idea.tech.join(', ')}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowIdeaModal(false)}
              className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
