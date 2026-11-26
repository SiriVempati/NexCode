import React, { useRef, useState } from 'react';
import { CAREER_PATHS } from '../../services/mockData';
import { ROLE_PROFILES, analyzeResumeForRole, extractResumeText, AtsResult } from '../../services/atsService';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  Briefcase,
  FileText,
  Sparkles,
  TrendingUp,
  Search,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Award,
  Globe,
  Upload,
  XCircle,
  X,
} from 'lucide-react';

export const CareerCenter: React.FC = () => {
  const { user, updateCareerGoal } = useAuth();
  const { setCurrentView, setSelectedCourseId } = useApp();

  const [activeTab, setActiveTab] = useState<'paths' | 'resume' | 'jobs'>('paths');

  // Resume ATS Analyzer state
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState<string>('');
  const [uploadError, setUploadError] = useState<string>('');
  const [isReading, setIsReading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [roleId, setRoleId] = useState<string>(ROLE_PROFILES[0].id);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AtsResult | null>(null);

  // Job Applications Tracker
  const [jobs, setJobs] = useState([
    { id: 'j1', role: 'Frontend Software Engineer Intern', company: 'Google', location: 'Remote / Bangalore', type: 'Internship', status: 'Applied', date: '2 days ago' },
    { id: 'j2', role: 'Graduate Engineer Trainee', company: 'TCS', location: 'Hyderabad / Pune', type: 'Full-time', status: 'Shortlisted', date: '5 days ago' },
    { id: 'j3', role: 'Junior AI/ML Engineer', company: 'Microsoft', location: 'Bangalore', type: 'Full-time', status: 'Interviewing', date: '1 week ago' },
  ]);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploadError('');
    setIsReading(true);
    setAnalysisResult(null);
    try {
      if (file.size > 5 * 1024 * 1024) throw new Error('File is larger than 5 MB.');
      const text = (await extractResumeText(file)).trim();
      if (text.length < 40) throw new Error('Could not read any text. Scanned or image-only PDFs are not supported; try a text-based PDF or DOCX.');
      setResumeText(text);
      setFileName(file.name);
    } catch (e: any) {
      setUploadError(e?.message || 'Could not read this file.');
      setFileName('');
    } finally {
      setIsReading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAnalyzeResume = async () => {
    const role = ROLE_PROFILES.find(r => r.id === roleId) || ROLE_PROFILES[0];
    setIsAnalyzing(true);
    await new Promise(r => setTimeout(r, 500));
    setAnalysisResult(analyzeResumeForRole(resumeText, role));
    setIsAnalyzing(false);
  };

  const scoreTone = (n: number) => (n >= 75 ? 'emerald' : n >= 55 ? 'amber' : 'rose');

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-slate-900 to-brand-950 border border-slate-800 p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30">
            <Briefcase className="w-4 h-4 text-brand-400" />
            <span>Career Development Center</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Accelerate Your <span className="text-brand-400">Career Trajectory</span>
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Explore industry roadmaps, run your resume through our AI ATS Analyzer for keyword gaps, and apply directly to vetted internships and entry-level engineering roles.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
        {[
          { id: 'paths', label: 'Career Roadmaps & Paths', icon: TrendingUp },
          { id: 'resume', label: 'AI Resume & ATS Scanner', icon: FileText },
          { id: 'jobs', label: 'Job & Internship Tracker', icon: Briefcase },
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === t.id
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'bg-navy-900 border border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Career Roadmaps */}
      {activeTab === 'paths' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAREER_PATHS.map(path => {
              const isSelected = user.careerGoal === path.title;

              return (
                <div
                  key={path.id}
                  className={`rounded-2xl border p-6 flex flex-col justify-between transition-all ${
                    isSelected
                      ? 'bg-brand-950/20 border-brand-500/60 shadow-xl shadow-brand-500/10'
                      : 'bg-navy-900 border-slate-800'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white">{path.title}</h3>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        {path.demandLevel} Demand
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">{path.description}</p>

                    <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs">
                      <span className="text-slate-400 font-medium">Average Industry Compensation:</span>
                      <p className="text-brand-300 font-bold mt-0.5">{path.avgSalaryRange}</p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] font-bold text-slate-400 uppercase">Core Required Skills:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {path.coreSkills.map(skill => (
                          <span key={skill} className="text-[10px] bg-slate-800 text-slate-200 px-2.5 py-1 rounded-md border border-slate-700">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1 text-xs text-slate-400 pt-1">
                      <p>Top Hiring: <strong className="text-white">{path.topHiringCompanies.join(', ')}</strong></p>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
                    <button
                      onClick={() => {
                        updateCareerGoal(path.title);
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        isSelected
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700'
                      }`}
                    >
                      {isSelected ? '✓ Current Target Goal' : 'Set as Career Goal'}
                    </button>

                    <button
                      onClick={() => {
                        setSelectedCourseId(path.recommendedCourses[0]);
                        setCurrentView('academy');
                      }}
                      className="text-xs text-brand-400 hover:underline font-semibold flex items-center gap-1"
                    >
                      <span>Explore Academy Track</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: AI Resume & ATS Scanner */}
      {activeTab === 'resume' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Upload + Target Role */}
          <div className="rounded-2xl bg-navy-900 border border-slate-800 p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-brand-400" />
                <span>Upload Resume & Pick Target Role</span>
              </h2>
              <span className="text-xs text-slate-400">PDF, DOCX or TXT</span>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">1. Target Role (the score is calculated for this role):</label>
              <select
                value={roleId}
                onChange={e => { setRoleId(e.target.value); setAnalysisResult(null); }}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
              >
                {ROLE_PROFILES.map(r => <option key={r.id} value={r.id}>{r.title}</option>)}
              </select>
              <p className="text-[11px] text-slate-500">
                Core skills checked: {(ROLE_PROFILES.find(r => r.id === roleId) || ROLE_PROFILES[0]).core.map(g => g[0]).join(', ')}
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">2. Upload your resume:</label>
              <div
                onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={e => { e.preventDefault(); setIsDragging(false); handleFile(e.dataTransfer.files?.[0]); }}
                onClick={() => fileInputRef.current?.click()}
                className={`cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-all ${isDragging ? 'border-brand-400 bg-brand-500/10' : 'border-slate-700 hover:border-brand-500 bg-slate-900/60'}`}
              >
                <input ref={fileInputRef} type="file" accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" className="hidden" onChange={e => handleFile(e.target.files?.[0])} />
                <Upload className="w-7 h-7 text-brand-400 mx-auto" />
                {isReading ? (
                  <p className="text-xs text-slate-300 mt-2">Reading resume...</p>
                ) : fileName ? (
                  <p className="text-xs text-emerald-400 font-semibold mt-2 flex items-center justify-center gap-1.5"><CheckCircle2 className="w-4 h-4" />{fileName} loaded. Click to replace.</p>
                ) : (
                  <>
                    <p className="text-xs text-slate-200 font-semibold mt-2">Drag and drop your resume here, or click to browse</p>
                    <p className="text-[11px] text-slate-500 mt-1">Max 5 MB. Your file is read in your browser and never uploaded to a server.</p>
                  </>
                )}
              </div>
              {uploadError && (
                <p className="text-xs text-rose-400 flex items-start gap-1.5"><XCircle className="w-4 h-4 shrink-0 mt-px" />{uploadError}</p>
              )}
            </div>

            <details className="group" open={!!resumeText}>
              <summary className="text-xs font-semibold text-slate-300 cursor-pointer select-none">Extracted resume text (edit or paste if needed)</summary>
              <textarea
                value={resumeText}
                onChange={e => { setResumeText(e.target.value); setAnalysisResult(null); }}
                rows={10}
                placeholder="Upload a file above, or paste your resume text here..."
                className="mt-2 w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-200 font-mono leading-relaxed focus:outline-none"
              />
            </details>

            <button
              disabled={isAnalyzing || isReading || resumeText.trim().length < 40}
              onClick={handleAnalyzeResume}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-accent-purple hover:from-brand-500 hover:to-purple-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{isAnalyzing ? 'Scanning ATS Match...' : `Check ATS Score for ${(ROLE_PROFILES.find(r => r.id === roleId) || ROLE_PROFILES[0]).title}`}</span>
            </button>
          </div>

          {/* Right: Role-specific ATS Score & Recommendations */}
          <div className="rounded-2xl bg-navy-900 border border-slate-800 p-6 space-y-6 shadow-xl">
            {analysisResult ? (
              <div className="space-y-6 animate-fadeIn">
                {(() => {
                  const tone = scoreTone(analysisResult.atsScore);
                  const toneText = tone === 'emerald' ? 'text-emerald-400' : tone === 'amber' ? 'text-amber-400' : 'text-rose-400';
                  const toneBorder = tone === 'emerald' ? 'border-emerald-500' : tone === 'amber' ? 'border-amber-500' : 'border-rose-500';
                  return (
                    <div className="p-5 rounded-xl bg-slate-800/60 border border-slate-700 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-semibold text-slate-400 uppercase">ATS Score for {analysisResult.role}</span>
                        <p className={`text-3xl font-extrabold font-mono mt-1 ${toneText}`}>{analysisResult.atsScore} / 100</p>
                        <p className="text-xs text-slate-400 mt-0.5">Role keyword match: {analysisResult.matchRate}%</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{analysisResult.atsScore >= 75 ? 'Strong match for this role' : analysisResult.atsScore >= 55 ? 'Decent match, with clear gaps to close' : 'Low match, needs work before applying'}</p>
                      </div>
                      <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center font-bold text-sm ${toneBorder} ${toneText}`}>
                        {analysisResult.atsScore}%
                      </div>
                    </div>
                  );
                })()}

                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Score Breakdown</h4>
                  {analysisResult.breakdown.map(b => (
                    <div key={b.label} className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-300 font-semibold">{b.label}</span>
                        <span className="font-mono text-slate-400">{b.score}/{b.max}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full rounded-full bg-brand-500" style={{ width: `${(b.score / b.max) * 100}%` }} />
                      </div>
                      <p className="text-[10px] text-slate-500">{b.note}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Keywords Found ({analysisResult.matchedKeywords.length + analysisResult.matchedBonus.length}):</h4>
                  <div className="flex flex-wrap gap-2">
                    {[...analysisResult.matchedKeywords, ...analysisResult.matchedBonus].map(kw => (
                      <span key={kw} className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">{kw}</span>
                    ))}
                    {analysisResult.matchedKeywords.length + analysisResult.matchedBonus.length === 0 && <span className="text-xs text-slate-500">None of this role's keywords were found.</span>}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Missing Keywords to Add:</h4>
                  <div className="flex flex-wrap gap-2">
                    {[...analysisResult.missingKeywords, ...analysisResult.missingBonus.slice(0, 4)].map(kw => (
                      <span key={kw} className="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">+ {kw}</span>
                    ))}
                    {analysisResult.missingKeywords.length === 0 && analysisResult.missingBonus.length === 0 && <span className="text-xs text-slate-500">Nothing missing.</span>}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Section Check</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {analysisResult.sections.map(sec => (
                      <div key={sec.name} className="flex items-center gap-2 text-xs text-slate-300">
                        {sec.found ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-400" />}
                        <span className={sec.found ? '' : 'text-slate-500'}>{sec.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {analysisResult.strengths.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Strengths</h4>
                    <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4">
                      {analysisResult.strengths.map(st => <li key={st}>{st}</li>)}
                    </ul>
                  </div>
                )}

                {analysisResult.suggestions.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">How to Raise Your Score</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-4">
                      {analysisResult.suggestions.map(sg => <li key={sg}>{sg}</li>)}
                    </ul>
                  </div>
                )}

                {analysisResult.bulletImprovements.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Bullets from Your Resume to Strengthen:</h4>
                    {analysisResult.bulletImprovements.map((imp, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/60 space-y-2 text-xs">
                        <p className="text-slate-400 line-through">"{imp.original}"</p>
                        <p className="text-emerald-300 font-semibold bg-emerald-950/30 p-2.5 rounded-lg border border-emerald-800/30">"{imp.improved}"</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400 text-xs space-y-3">
                <FileText className="w-12 h-12 text-slate-600" />
                <p>Choose your target role, upload your resume, and run the check to see a role-specific ATS score, keyword gaps and fixes.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Job & Internship Portal */}
      {activeTab === 'jobs' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">Active Job & Internship Openings</h3>
            <span className="text-xs text-slate-400">Direct applications with Digital Skill Passport</span>
          </div>

          <div className="space-y-3">
            {jobs.map(job => (
              <div
                key={job.id}
                className="p-5 rounded-2xl bg-navy-900 border border-slate-800 hover:border-slate-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-sm">{job.role}</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-500/20 text-brand-400 border border-brand-500/30">
                      {job.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{job.company} • {job.location}</p>
                </div>

                <div className="flex items-center gap-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    job.status === 'Shortlisted'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : job.status === 'Interviewing'
                      ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                      : 'bg-slate-800 text-slate-300'
                  }`}>
                    {job.status}
                  </span>

                  <button
                    onClick={() => alert(`Application submitted for ${job.role} at ${job.company} with Alex Mercer's Digital Skill Passport.`)}
                    className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow transition-all"
                  >
                    1-Click Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
