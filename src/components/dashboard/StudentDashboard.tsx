import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { INITIAL_COURSES, INITIAL_PROBLEMS, DEFAULT_SKILL_PASSPORT } from '../../services/mockData';
import {
  Flame,
  Zap,
  Target,
  Trophy,
  CheckCircle2,
  TrendingUp,
  Award,
  AlertTriangle,
  Play,
  ArrowRight,
  Sparkles,
  BookOpen,
  Code2,
  Gamepad2,
  Briefcase,
  ChevronRight,
} from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const { user, addXP } = useAuth();
  const { setCurrentView, setSelectedCourseId, setSelectedProblemId, setIsAIAssistantOpen, setAiAssistantTab } = useApp();

  const enrolledCourses = INITIAL_COURSES.filter(c => user.enrolledCourseIds.includes(c.id));
  const solvedProblemsCount = user.solvedProblemIds.length;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* 1. Welcome & Career Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy-900 via-slate-900 to-brand-950 border border-slate-800 p-8 shadow-2xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              <span>Target: {user.careerGoal}</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Welcome back, <span className="bg-gradient-to-r from-brand-400 via-accent-purple to-pink-400 bg-clip-text text-transparent">{user.name}</span>! 👋
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              You're currently at <span className="text-white font-semibold">{user.learningLevel} Level</span> with a <span className="text-amber-400 font-semibold">{user.streakCount}-day streak</span>. Continue your personalized roadmap below to reach industry readiness.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                setSelectedCourseId('course-python');
                setCurrentView('academy');
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 text-white font-semibold text-sm shadow-lg shadow-brand-600/30 hover:scale-105 active:scale-95 transition-all"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Resume Learning</span>
            </button>
            <button
              onClick={() => {
                setIsAIAssistantOpen(true);
                setAiAssistantTab('planner');
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 hover:border-brand-500 text-slate-200 text-sm font-semibold transition-all"
            >
              <Sparkles className="w-4 h-4 text-accent-purple" />
              <span>AI Study Plan</span>
            </button>
          </div>
        </div>

        {/* Profile Completion Bar */}
        <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="text-slate-400 font-medium">Profile Completion:</span>
            <div className="w-48 bg-slate-800 rounded-full h-2.5 overflow-hidden border border-slate-700">
              <div
                className="bg-gradient-to-r from-brand-500 to-accent-emerald h-full rounded-full transition-all duration-500"
                style={{ width: `${user.profileCompletion}%` }}
              />
            </div>
            <span className="font-bold text-white">{user.profileCompletion}%</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Rank #{user.rank} Global</span>
            <span>•</span>
            <span>{user.certificates.length} Verifiable Certs</span>
            <span>•</span>
            <span>Placement Readiness: <strong className="text-emerald-400">{user.placementProgress}%</strong></span>
          </div>
        </div>
      </div>

      {/* 2. Key Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Daily Streak</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{user.streakCount} Days</p>
            <p className="text-[11px] text-amber-500 font-medium mt-1">🔥 Top 5% Learner</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
            <Flame className="w-6 h-6 fill-amber-500" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Experience</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{user.xp.toLocaleString()} XP</p>
            <p className="text-[11px] text-brand-600 dark:text-brand-400 font-medium mt-1">⚡ Level {user.learningLevel}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-500">
            <Zap className="w-6 h-6 fill-brand-500" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Problems Solved</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{solvedProblemsCount}</p>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">✓ Tested & Evaluated</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
            <Code2 className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Interview Readiness</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{user.interviewReadinessScore}%</p>
            <p className="text-[11px] text-accent-purple font-medium mt-1">🎯 FAANG / Product Ready</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-accent-purple/10 border border-accent-purple/30 flex items-center justify-center text-accent-purple">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* 3. Main Dashboard Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Learning Trajectory & In-Progress Courses */}
        <div className="lg:col-span-2 space-y-8">
          {/* Courses in Progress */}
          <div className="rounded-2xl bg-navy-900 border border-slate-800 p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-brand-400" />
                <h2 className="text-lg font-bold text-white">Courses in Progress</h2>
              </div>
              <button
                onClick={() => setCurrentView('academy')}
                className="text-xs font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1"
              >
                <span>View All 15+ Subjects</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-4">
              {enrolledCourses.map(course => {
                const completedInThisCourse = course.modules.flatMap(m => m.lessons).filter(l => user.completedLessonIds.includes(l.id)).length;
                const progressPct = Math.round((completedInThisCourse / course.totalLessons) * 100);

                return (
                  <div
                    key={course.id}
                    className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 hover:border-slate-600 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-3xl p-2.5 rounded-xl bg-slate-800 border border-slate-700 group-hover:scale-105 transition-transform">
                        {course.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-sm group-hover:text-brand-300 transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {course.instructorName} • {course.level} Level • {completedInThisCourse}/{course.totalLessons} Lessons
                        </p>
                        <div className="mt-2.5 w-48 bg-slate-700/70 rounded-full h-1.5 overflow-hidden">
                          <div
                            className="bg-brand-500 h-full rounded-full transition-all"
                            style={{ width: `${Math.max(5, progressPct)}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center">
                      <span className="text-xs font-bold text-slate-300">{progressPct}%</span>
                      <button
                        onClick={() => {
                          setSelectedCourseId(course.id);
                          setCurrentView('academy');
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow transition-all"
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Daily Missions & Streak Goals (Section 7 Gamification) */}
          <div className="rounded-2xl bg-navy-900 border border-slate-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <Target className="w-5 h-5 text-amber-400" />
                <h2 className="text-lg font-bold text-white">Today's Missions & Rewards</h2>
              </div>
              <span className="text-xs text-amber-400 font-semibold bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                +185 XP Available Today
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {user.dailyMissions.map(m => (
                <div
                  key={m.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                    m.isCompleted
                      ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300'
                      : 'bg-slate-800/40 border-slate-700/60 text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className={`w-5 h-5 ${m.isCompleted ? 'text-emerald-400 fill-emerald-400/20' : 'text-slate-500'}`} />
                    <div>
                      <p className="text-xs font-semibold">{m.title}</p>
                      <p className="text-[11px] text-slate-400">
                        Progress: {m.currentCount} / {m.targetCount}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2 py-1 rounded bg-brand-500/20 text-brand-400 border border-brand-500/30">
                    +{m.xpReward} XP
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Radar / Attributes Chart */}
          <div className="rounded-2xl bg-navy-900 border border-slate-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <h2 className="text-lg font-bold text-white">Skill Development Proficiency</h2>
              </div>
              <button
                onClick={() => setCurrentView('certificates')}
                className="text-xs text-brand-400 hover:underline font-semibold"
              >
                View Skill Passport →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {DEFAULT_SKILL_PASSPORT.radarData.map(stat => (
                <div key={stat.attribute} className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/50">
                  <div className="flex justify-between items-center text-xs mb-1.5">
                    <span className="font-medium text-slate-300">{stat.attribute}</span>
                    <span className="font-bold text-brand-400">{stat.score}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-500 to-accent-purple rounded-full"
                      style={{ width: `${stat.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Weak Topics, Quick Practice, Leaderboard */}
        <div className="space-y-8">
          {/* Weak Topics & AI Recovery Recommendations (Section 15.C) */}
          <div className="rounded-2xl bg-navy-900 border border-amber-500/30 p-6 bg-gradient-to-b from-navy-900 to-amber-950/10">
            <div className="flex items-center gap-2 mb-3 text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>AI Skill Gap Alert</span>
            </div>
            <p className="text-xs text-slate-300">
              NexCode detected lower accuracy in these topics:
            </p>
            <div className="mt-3 space-y-2">
              {user.weakTopics.map(topic => (
                <div
                  key={topic}
                  className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-between text-xs"
                >
                  <span className="font-semibold text-amber-200">{topic}</span>
                  <button
                    onClick={() => {
                      setIsAIAssistantOpen(true);
                      setAiAssistantTab('tutor');
                    }}
                    className="text-[10px] bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded transition-colors"
                  >
                    AI Lesson
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="rounded-2xl bg-navy-900 border border-slate-800 p-6 space-y-3">
            <h3 className="text-sm font-bold text-white mb-2">Instant Practice Portals</h3>

            <button
              onClick={() => {
                setSelectedProblemId('prob-1');
                setCurrentView('arena');
              }}
              className="w-full p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-brand-500/20 text-brand-400">
                  <Code2 className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white group-hover:text-brand-300">Daily Coding Challenge</p>
                  <p className="text-[10px] text-slate-400">Two Sum • Hash Map Pattern</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
            </button>

            <button
              onClick={() => setCurrentView('games')}
              className="w-full p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                  <Gamepad2 className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white group-hover:text-amber-300">Play Technical Games</p>
                  <p className="text-[10px] text-slate-400">15 Playable Challenges</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
            </button>

            <button
              onClick={() => setCurrentView('interview')}
              className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent-purple/20 text-purple-500">
                  <Trophy className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-purple-400">Mock Interview Studio</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">AI Video Proctoring & Voice</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white" />
            </button>
          </div>

          {/* Global Leaderboard Snapshot */}
          <div className="rounded-2xl bg-navy-900 border border-slate-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-bold text-white">Weekly Leaderboard</h3>
              </div>
              <span className="text-[10px] text-slate-400">Live</span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 font-semibold text-amber-200">
                <span className="flex items-center gap-2">🥇 1. Priya S.</span>
                <span className="text-amber-400">4,820 XP</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800 text-slate-200">
                <span className="flex items-center gap-2">🥈 2. Vikram R.</span>
                <span className="text-slate-400">4,150 XP</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800 text-slate-200">
                <span className="flex items-center gap-2">🥉 3. Ananya K.</span>
                <span className="text-slate-400">3,790 XP</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-brand-600/20 border border-brand-500/40 text-brand-300 font-bold">
                <span className="flex items-center gap-2">👉 14. You ({user.name})</span>
                <span>{user.xp} XP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
