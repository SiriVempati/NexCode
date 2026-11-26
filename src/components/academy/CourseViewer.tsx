import React, { useState } from 'react';
import { Course, Lesson } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Play,
  Award,
  Sparkles,
  HelpCircle,
  FileCode2,
  Check,
  X,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';

interface CourseViewerProps {
  course: Course;
  onBack: () => void;
}

export const CourseViewer: React.FC<CourseViewerProps> = ({ course, onBack }) => {
  const { user, completeLesson, awardCertificate } = useAuth();
  const { setIsAIAssistantOpen, setAiAssistantTab } = useApp();

  // Find first lesson or currently selected
  const allLessons = course.modules.flatMap(m => m.lessons);
  const [activeLessonId, setActiveLessonId] = useState<string>(allLessons[0]?.id || '');
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showCertificateClaim, setShowCertificateClaim] = useState(false);

  const activeLesson = allLessons.find(l => l.id === activeLessonId) || allLessons[0];
  const isLessonCompleted = user.completedLessonIds.includes(activeLesson?.id || '');

  const totalCourseCompleted = allLessons.filter(l => user.completedLessonIds.includes(l.id)).length;
  const isCourse100Percent = totalCourseCompleted === allLessons.length && allLessons.length > 0;

  const handleQuizSelect = (questionId: string, optionIndex: number) => {
    setSelectedQuizAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleLessonComplete = () => {
    if (activeLesson) {
      completeLesson(activeLesson.id, course.id);
    }
  };

  const handleClaimCertificate = () => {
    const certId = `SKV-2026-${Math.floor(1000 + Math.random() * 9000)}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`;
    awardCertificate({
      id: certId,
      userId: user.id,
      studentName: user.name,
      title: `${course.title} Professional Certification`,
      category: 'Platform',
      issuer: 'NexCode Academic Board',
      issuedDate: new Date().toISOString().split('T')[0],
      skills: course.skillsGained,
      grade: 'Distinction',
      qrCodeVerificationUrl: `https://nexcode.ai/verify/${certId}`,
      status: 'Valid'
    });
    setShowCertificateClaim(true);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-navy-950 text-slate-100 overflow-hidden">
      {/* Top Bar */}
      <div className="h-14 border-b border-slate-800 bg-navy-900 px-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-sm font-bold text-white flex items-center gap-2">
              <span>{course.icon}</span>
              <span>{course.title}</span>
            </h1>
            <p className="text-[10px] text-slate-400">
              {totalCourseCompleted} of {allLessons.length} lessons completed ({Math.round((totalCourseCompleted / allLessons.length) * 100)}%)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Prerequisite Detector Notice (Section 4) */}
          {course.prerequisites.length > 0 && (
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Prereq: {course.prerequisites.join(', ')}</span>
            </div>
          )}

          <button
            onClick={() => {
              setIsAIAssistantOpen(true);
              setAiAssistantTab('tutor');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-brand-300 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent-purple" />
            <span>Ask AI Tutor</span>
          </button>

          {isCourse100Percent && (
            <button
              onClick={handleClaimCertificate}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition-all"
            >
              <Award className="w-4 h-4" />
              <span>Claim Certificate</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Learning Split: Left Sidebar Syllabus, Right Content Reader */}
      <div className="flex-1 flex overflow-hidden">
        {/* Module & Lesson Outline Sidebar */}
        <aside className="w-80 border-r border-slate-800 bg-navy-900/60 overflow-y-auto custom-scrollbar p-4 space-y-4">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            Course Curriculum
          </div>

          {course.modules.map(mod => (
            <div key={mod.id} className="space-y-1.5">
              <div className="text-xs font-semibold text-slate-300 px-2 py-1 bg-slate-800/40 rounded-lg">
                {mod.title}
              </div>
              <div className="space-y-1 pl-1">
                {mod.lessons.map(lesson => {
                  const isCompleted = user.completedLessonIds.includes(lesson.id);
                  const isCurrent = lesson.id === activeLessonId;

                  return (
                    <button
                      key={lesson.id}
                      onClick={() => {
                        setActiveLessonId(lesson.id);
                        setQuizSubmitted(false);
                      }}
                      className={`w-full flex items-center justify-between p-2.5 rounded-lg text-xs font-medium transition-all text-left ${
                        isCurrent
                          ? 'bg-brand-600/20 text-brand-300 border border-brand-500/40 font-semibold'
                          : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {isCompleted ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                        <span className="truncate">{lesson.title}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 shrink-0">{lesson.duration}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </aside>

        {/* Lesson Reading & Interactive Practice Workspace */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-8 max-w-4xl mx-auto space-y-8">
          {activeLesson ? (
            <>
              {/* Lesson Title Header */}
              <div className="border-b border-slate-800 pb-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-400 mb-1">
                  <span>{course.title}</span>
                  <span>/</span>
                  <span>{activeLesson.duration}</span>
                </div>
                <h1 className="text-2xl font-extrabold text-white">{activeLesson.title}</h1>
              </div>

              {/* Theory Content */}
              <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-4">
                <div className="p-5 rounded-2xl bg-navy-900/80 border border-slate-800 whitespace-pre-line">
                  {activeLesson.content}
                </div>
              </div>

              {/* Interactive Code Snippet (Section 4) */}
              {activeLesson.codeSnippet && (
                <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl">
                  <div className="bg-slate-800/80 px-4 py-2.5 border-b border-slate-700/80 flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-300 flex items-center gap-2">
                      <FileCode2 className="w-4 h-4 text-brand-400" />
                      Interactive Code Playground ({activeLesson.language || 'code'})
                    </span>
                    <span className="text-[11px] text-slate-400">Read & Test</span>
                  </div>
                  <pre className="p-5 font-mono text-xs text-brand-300 overflow-x-auto bg-navy-950/70">
                    <code>{activeLesson.codeSnippet}</code>
                  </pre>
                </div>
              )}

              {/* Topic-Wise Assessment MCQs (Section 4 & 14) */}
              {activeLesson.quiz && activeLesson.quiz.length > 0 && (
                <div className="rounded-2xl bg-navy-900 border border-slate-800 p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-white text-sm">
                      <HelpCircle className="w-4 h-4 text-amber-400" />
                      <span>Topic Assessment Quiz</span>
                    </div>
                    <span className="text-xs text-slate-400">
                      Answer to unlock lesson completion
                    </span>
                  </div>

                  <div className="space-y-6">
                    {activeLesson.quiz.map((q, qIndex) => {
                      const userSelection = selectedQuizAnswers[q.id];
                      const isAnswered = userSelection !== undefined;
                      const isCorrect = userSelection === q.correctIndex;

                      return (
                        <div key={q.id} className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-3">
                          <p className="text-xs font-semibold text-white">
                            {qIndex + 1}. {q.question}
                          </p>

                          <div className="space-y-2">
                            {q.options.map((opt, optIndex) => {
                              const isThisSelected = userSelection === optIndex;
                              let optionClass = 'bg-slate-800 hover:bg-slate-750 text-slate-300 border-slate-700';

                              if (quizSubmitted) {
                                if (optIndex === q.correctIndex) {
                                  optionClass = 'bg-emerald-950/40 border-emerald-500 text-emerald-200 font-semibold';
                                } else if (isThisSelected) {
                                  optionClass = 'bg-rose-950/40 border-rose-500 text-rose-200 font-semibold';
                                }
                              } else if (isThisSelected) {
                                optionClass = 'bg-brand-600/30 border-brand-500 text-brand-300 font-semibold';
                              }

                              return (
                                <button
                                  key={optIndex}
                                  onClick={() => handleQuizSelect(q.id, optIndex)}
                                  className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex items-center justify-between ${optionClass}`}
                                >
                                  <span>{opt}</span>
                                  {quizSubmitted && optIndex === q.correctIndex && (
                                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                                  )}
                                  {quizSubmitted && isThisSelected && !isCorrect && (
                                    <X className="w-4 h-4 text-rose-400 shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {quizSubmitted && (
                            <div className="mt-2 p-2.5 rounded-lg bg-slate-800 text-[11px] text-slate-300 border-l-2 border-brand-400">
                              <span className="font-bold text-white">Explanation: </span>
                              {q.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {!quizSubmitted && (
                    <button
                      onClick={() => setQuizSubmitted(true)}
                      className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs shadow-md transition-all"
                    >
                      Submit Quiz Answers
                    </button>
                  )}
                </div>
              )}

              {/* Lesson Action Footer */}
              <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
                <div>
                  {isLessonCompleted ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      Completed (+40 XP)
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">Earn +40 XP upon completion</span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {!isLessonCompleted && (
                    <button
                      onClick={handleLessonComplete}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 hover:scale-105 active:scale-95 transition-all"
                    >
                      <Check className="w-4 h-4" />
                      <span>Mark Lesson as Completed</span>
                    </button>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-20 text-slate-400 text-sm">
              Select a lesson from the curriculum outline on the left.
            </div>
          )}
        </main>
      </div>

      {/* Claim Certificate Modal */}
      {showCertificateClaim && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="max-w-md w-full rounded-2xl bg-navy-900 border border-brand-500 p-6 space-y-5 text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center mx-auto text-3xl">
              🏆
            </div>
            <h2 className="text-xl font-bold text-white">Congratulations, {user.name}!</h2>
            <p className="text-xs text-slate-300">
              You have completed 100% of the lessons in <strong className="text-brand-300">{course.title}</strong>. Your verifiable certificate and Digital Skill Passport endorsement have been officially issued!
            </p>
            <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700 text-xs text-slate-300 font-mono">
              Status: Valid & Verifiable on Blockchain Ledger
            </div>
            <button
              onClick={() => setShowCertificateClaim(false)}
              className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-all"
            >
              Close & View in Certificates Tab
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
