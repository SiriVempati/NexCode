import React, { useState } from 'react';
import { INITIAL_COURSES } from '../../services/mockData';
import { Course } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { CourseViewer } from './CourseViewer';
import { VideoClasses } from './videoClassesView';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Code2,
  Clock,
  CheckCircle,
  Filter,
  Search,
  ShieldCheck,
  ChevronRight,
  Flame,
} from 'lucide-react';

export const LearningAcademy: React.FC = () => {
  const { user } = useAuth();
  const { selectedCourseId, setSelectedCourseId, searchQuery } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [section, setSection] = useState<'academies' | 'videos'>('academies');

  const categories = [
    { id: 'all', label: 'All Academies', icon: '🌟' },
    { id: 'languages', label: '15+ Programming Languages', icon: '💻' },
    { id: 'cs-fundamentals', label: 'CS Fundamentals & DSA', icon: '🌳' },
    { id: 'web-dev', label: 'Web & App Development', icon: '🌐' },
    { id: 'ai-ml', label: 'AI, LLMs & Agents', icon: '🧠' },
    { id: 'cloud-devops', label: 'Cloud, Docker & DevOps', icon: '☁️' },
    { id: 'placement', label: 'Placement & Aptitude', icon: '🎯' },
  ];

  const filteredCourses = INITIAL_COURSES.filter(course => {
    const matchesCat = activeCategory === 'all' || course.category === activeCategory;
    const matchesLevel = levelFilter === 'all' || course.level === levelFilter;
    const matchesSearch = !searchQuery || 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.skillsGained.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCat && matchesLevel && matchesSearch;
  });

  const selectedCourse = INITIAL_COURSES.find(c => c.id === selectedCourseId);

  if (selectedCourse) {
    return <CourseViewer course={selectedCourse} onBack={() => setSelectedCourseId(null)} />;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Academy Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-slate-900 to-brand-950 border border-slate-800 p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30">
            <GraduationCap className="w-4 h-4 text-brand-400" />
            <span>Smart Learning Academy</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Learn Everything from <span className="text-brand-400">Zero to Hero</span>
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Structured curricula covering 15+ programming languages, Computer Science fundamentals, full-stack systems, Generative AI, cloud infrastructure, and placement aptitude. Built-in prerequisite checks, interactive quizzes, and verifiable credentials.
          </p>
        </div>
      </div>

      {/* Section switch: Academies / Video Classes */}
      <div className="flex items-center gap-2">
        {[
          { id: 'academies', label: '📚 Academies' },
          { id: 'videos', label: '🎬 Video Classes' },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setSection(t.id as 'academies' | 'videos')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${section === t.id ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/30' : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {section === 'videos' && <VideoClasses searchQuery={searchQuery} />}

      {section === 'academies' && (<>
      {/* Categories Horizontal Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                : 'bg-navy-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Filter Row: Level Filter & Search Counter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <span className="text-slate-600 dark:text-slate-400 font-semibold">Filter by Level:</span>
          {['all', 'Beginner', 'Intermediate', 'Advanced'].map(lvl => (
            <button
              key={lvl}
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1 rounded-lg border transition-all ${
                levelFilter === lvl
                  ? 'bg-slate-800 dark:bg-slate-700 text-white border-slate-700 dark:border-slate-600 font-bold'
                  : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {lvl === 'all' ? 'All Levels' : lvl}
            </button>
          ))}
        </div>

        <div className="text-slate-600 dark:text-slate-400">
          Showing <strong className="text-slate-900 dark:text-white">{filteredCourses.length}</strong> specialized academies
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => {
          const isEnrolled = user.enrolledCourseIds.includes(course.id);
          const completedCount = course.modules.flatMap(m => m.lessons).filter(l => user.completedLessonIds.includes(l.id)).length;
          const progressPct = Math.round((completedCount / course.totalLessons) * 100);

          return (
            <div
              key={course.id}
              className="rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 p-6 flex flex-col justify-between transition-all group hover:shadow-xl hover:shadow-brand-500/5"
            >
              <div className="space-y-4">
                {/* Header Icon + Level Badge */}
                <div className="flex items-center justify-between">
                  <div className="text-3xl p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 group-hover:scale-110 transition-transform">
                    {course.icon}
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                    course.level === 'Beginner'
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                      : course.level === 'Intermediate'
                      ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/30'
                      : 'bg-accent-purple/10 text-purple-600 dark:text-purple-400 border border-accent-purple/30'
                  }`}>
                    {course.level}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                {/* Prerequisites Badge if any (Section 4) */}
                {course.prerequisites.length > 0 && (
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-[11px] text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                    <span className="truncate">Prereq: {course.prerequisites.join(', ')}</span>
                  </div>
                )}

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {course.skillsGained.slice(0, 3).map(skill => (
                    <span
                      key={skill}
                      className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                  {course.skillsGained.length > 3 && (
                    <span className="text-[10px] text-slate-500 px-1 py-0.5">
                      +{course.skillsGained.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Course Card Footer */}
              <div className="pt-5 mt-5 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {course.durationHours} hrs
                  </span>
                  <span>{course.totalLessons} Lessons</span>
                </div>

                {isEnrolled && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-500 dark:text-slate-400">Progress</span>
                      <span className="font-bold text-brand-600 dark:text-brand-400">{progressPct}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-brand-500 h-full rounded-full transition-all"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setSelectedCourseId(course.id)}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    isEnrolled
                      ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span>{isEnrolled ? 'Continue Academy' : 'Start Academy'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      </>)}
    </div>
  );
};
