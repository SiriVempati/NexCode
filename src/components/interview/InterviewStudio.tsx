import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { InterviewSession } from '../../types';
import {
  Video,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Trophy,
  CheckCircle2,
  AlertCircle,
  Clock,
  Play,
  RotateCcw,
  Download,
  Award,
  ChevronRight,
} from 'lucide-react';

export const InterviewStudio: React.FC = () => {
  const { user, addXP, celebrate } = useAuth();
  const { setIsAIAssistantOpen, setAiAssistantTab } = useApp();

  // State
  const [sessionType, setSessionType] = useState<InterviewSession['type']>('Technical');
  const [targetRole, setTargetRole] = useState('Full Stack Software Engineer');
  const [difficulty, setDifficulty] = useState<'Junior' | 'Mid' | 'Senior'>('Junior');
  const [isInterviewActive, setIsInterviewActive] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isMicOn, setIsMicOn] = useState(false);
  const [isSessionComplete, setIsSessionComplete] = useState(false);

  // Simulated Interview Questions
  const questionsBank = [
    {
      id: 'q1',
      question: 'Can you explain the difference between Process and Thread, and how CPU context switching works?',
      category: 'Operating Systems & Concurrency',
      expectedKeyPoints: ['Shared memory vs separate address space', 'Context switch overhead', 'Thread safety']
    },
    {
      id: 'q2',
      question: 'How do you design an API that handles burst traffic of 50,000 requests per second without crashing your database?',
      category: 'System Design & Scalability',
      expectedKeyPoints: ['Rate limiting / Token Bucket', 'Redis caching', 'Message Queues (Kafka/RabbitMQ)', 'Read replicas']
    },
    {
      id: 'q3',
      question: 'Describe a situation where you had a disagreement with a team member over an architectural decision. How did you resolve it?',
      category: 'Behavioral & Leadership',
      expectedKeyPoints: ['Objective benchmarking', 'Data-driven discussion', 'Humility and disagree & commit']
    }
  ];

  const [evaluatedQuestions, setEvaluatedQuestions] = useState<any[]>([]);

  const handleStartSession = () => {
    setIsInterviewActive(true);
    setCurrentQuestionIndex(0);
    setUserAnswer('');
    setEvaluatedQuestions([]);
    setIsSessionComplete(false);
  };

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim()) return;
    setIsEvaluating(true);

    await new Promise(r => setTimeout(r, 900));

    const currentQ = questionsBank[currentQuestionIndex];
    const words = userAnswer.trim().split(/\s+/).length;
    const score = Math.min(95, Math.max(65, 55 + Math.min(30, words * 0.8)));

    const feedback = {
      score: Math.round(score),
      technicalAccuracy: Math.round(score - 4 + Math.random() * 8),
      clarityRelevance: 88,
      communicationRating: 'Excellent' as const,
      strengths: [
        'Clear terminology and structured response layout',
        'Directly addressed the core architectural trade-offs'
      ],
      missingConcepts: [
        'Could emphasize monitoring metrics (P99 latency) or graceful degradation fallback'
      ],
      betterApproach: `Start with high-level architecture: "First, introduce a Redis caching layer to absorb 85% of reads, then buffer write traffic via a RabbitMQ queue with backpressure."`
    };

    const evaluated = {
      ...currentQ,
      userAnswer,
      feedback
    };

    setEvaluatedQuestions(prev => [...prev, evaluated]);
    setIsEvaluating(false);
    setUserAnswer('');

    if (currentQuestionIndex + 1 < questionsBank.length) {
      setCurrentQuestionIndex(c => c + 1);
    } else {
      setIsSessionComplete(true);
      setIsInterviewActive(false);
      addXP(150, 'Completed AI Mock Interview');
      celebrate();
    }
  };

  const overallScore = evaluatedQuestions.length > 0 
    ? Math.round(evaluatedQuestions.reduce((acc, q) => acc + q.feedback.score, 0) / evaluatedQuestions.length)
    : 85;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-purple-950 via-navy-900 to-indigo-950 border border-purple-900/50 p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-purple/20 text-purple-300 text-xs font-semibold border border-accent-purple/30">
            <Video className="w-4 h-4 text-purple-400" />
            <span>AI Interview Studio</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Interactive AI <span className="text-purple-400">Mock Interviews</span>
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Practice realistic HR, Technical, Coding, and Behavioral interviews with instant AI evaluation. Receive answer accuracy feedback, missing concept highlights, communication ratings, and a downloadable scorecard.
          </p>
        </div>
      </div>

      {!isInterviewActive && !isSessionComplete ? (
        /* Configuration Screen */
        <div className="rounded-2xl bg-navy-900 border border-slate-800 p-8 max-w-2xl mx-auto shadow-2xl space-y-6">
          <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3">
            Configure Your Mock Interview
          </h2>

          <div className="space-y-4 text-xs">
            {/* Target Role */}
            <div>
              <label className="text-slate-400 font-semibold mb-1 block">Target Job Role:</label>
              <input
                type="text"
                value={targetRole}
                onChange={e => setTargetRole(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
              />
            </div>

            {/* Session Type */}
            <div>
              <label className="text-slate-400 font-semibold mb-1 block">Interview Round Type:</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['Technical', 'HR', 'Coding', 'Behavioral', 'Company-specific'].map(t => (
                  <button
                    key={t}
                    onClick={() => setSessionType(t as any)}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      sessionType === t
                        ? 'bg-accent-purple/20 border-accent-purple text-purple-200 font-bold'
                        : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Experience Level */}
            <div>
              <label className="text-slate-400 font-semibold mb-1 block">Seniority Target:</label>
              <div className="flex gap-2">
                {['Junior', 'Mid', 'Senior'].map(lvl => (
                  <button
                    key={lvl}
                    onClick={() => setDifficulty(lvl as any)}
                    className={`px-4 py-2 rounded-xl border font-semibold ${
                      difficulty === lvl
                        ? 'bg-brand-600 border-brand-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleStartSession}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-accent-purple to-brand-600 hover:from-purple-500 hover:to-brand-500 text-white font-bold text-sm shadow-xl shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Enter AI Interview Room</span>
          </button>
        </div>
      ) : isInterviewActive ? (
        /* Live Active Interview Session */
        <div className="rounded-2xl bg-navy-900 border border-slate-800 p-8 max-w-3xl mx-auto shadow-2xl space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">
                Question {currentQuestionIndex + 1} of {questionsBank.length}
              </span>
              <h2 className="text-base font-bold text-white mt-0.5">
                {questionsBank[currentQuestionIndex].category}
              </h2>
            </div>
            <span className="text-xs text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
              {difficulty} Level
            </span>
          </div>

          {/* AI Interviewer Avatar & Speech Bubble */}
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-800/50 border border-slate-700/60">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-accent-purple to-brand-500 flex items-center justify-center text-white font-bold text-xl shadow-md shrink-0">
              🤖
            </div>
            <div className="space-y-1">
              <span className="text-xs font-bold text-brand-300">AI Technical Interviewer:</span>
              <p className="text-sm font-medium text-slate-100 leading-relaxed">
                "{questionsBank[currentQuestionIndex].question}"
              </p>
            </div>
          </div>

          {/* User Response Area */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Your Spoken or Written Answer:</span>
              <button
                onClick={() => {
                  setIsMicOn(!isMicOn);
                  if (!isMicOn) {
                    setUserAnswer(prev => prev + (prev ? ' ' : '') + 'In a distributed system, we mitigate traffic spikes through rate limiting and message queues.');
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border transition-all ${
                  isMicOn
                    ? 'bg-rose-500/20 text-rose-400 border-rose-500 animate-pulse'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                }`}
              >
                {isMicOn ? <Mic className="w-3.5 h-3.5 text-rose-400" /> : <MicOff className="w-3.5 h-3.5" />}
                <span>{isMicOn ? 'Listening...' : 'Simulate Voice Input'}</span>
              </button>
            </div>

            <textarea
              value={userAnswer}
              onChange={e => setUserAnswer(e.target.value)}
              placeholder="Structure your answer clearly with context, implementation approach, and production considerations..."
              rows={6}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500 leading-relaxed font-sans"
            />
          </div>

          {/* Submit Answer */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] text-slate-500">
              Evaluated on technical accuracy, clarity, and missing concepts
            </span>

            <button
              disabled={isEvaluating || !userAnswer.trim()}
              onClick={handleSubmitAnswer}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-accent-purple text-white font-bold text-xs shadow-md transition-all disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isEvaluating ? 'Evaluating Response...' : 'Submit & Next Question'}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Final Interview Performance Report */
        <div className="rounded-2xl bg-navy-900 border border-slate-800 p-8 max-w-3xl mx-auto shadow-2xl space-y-6 animate-fadeIn">
          <div className="text-center space-y-2 border-b border-slate-800 pb-6">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto text-3xl">
              🎯
            </div>
            <h2 className="text-2xl font-bold text-white">Interview Assessment Completed</h2>
            <p className="text-xs text-slate-400">
              Performance report for {targetRole} ({difficulty} Level)
            </p>
            <div className="text-4xl font-extrabold text-emerald-400 pt-2 font-mono">
              {overallScore} / 100
            </div>
          </div>

          {/* Evaluated Questions Breakdown */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Question-by-Question Rubric Breakdown:
            </h3>

            {evaluatedQuestions.map((q, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-slate-800/50 border border-slate-700/60 space-y-3">
                <div className="flex justify-between items-start">
                  <p className="text-xs font-bold text-white max-w-lg">{q.question}</p>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30">
                    {q.feedback.score}% Score
                  </span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-lg text-slate-300 text-xs">
                  <strong className="text-brand-300">Your Answer: </strong>
                  {q.userAnswer}
                </div>

                <div className="space-y-1.5 text-xs">
                  <p className="text-emerald-400 font-semibold">
                    ✓ Strengths: {q.feedback.strengths.join(', ')}
                  </p>
                  <p className="text-amber-400 font-semibold">
                    ⚠ Missing Concepts: {q.feedback.missingConcepts.join(', ')}
                  </p>
                  <p className="text-slate-400 text-[11px] bg-slate-800 p-2.5 rounded-lg border border-slate-700">
                    💡 Ideal Answer Approach: {q.feedback.betterApproach}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => {
                setIsSessionComplete(false);
                setIsInterviewActive(false);
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Interview</span>
            </button>

            <button
              onClick={() => {
                alert(`Official NexCode Interview Performance Report for ${user.name} exported.`);
              }}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF Performance Report</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
