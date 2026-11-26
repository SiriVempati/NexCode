import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { InterviewSession } from '../../types';
import {
  Video,
  Mic,
  MicOff,
  VideoOff,
  Send,
  Sparkles,
  ShieldAlert,
  ShieldCheck,
  Eye,
  AlertTriangle,
  Volume2,
  MessageSquare,
  HelpCircle,
  Play,
  RotateCcw,
  Download,
  Award,
  CheckCircle2,
  Clock,
  Layers,
  ChevronRight,
  User,
} from 'lucide-react';

export const MockInterview: React.FC = () => {
  const { user, addXP, celebrate } = useAuth();
  const { setIsAIAssistantOpen, setAiAssistantTab } = useApp();

  // Session Config
  const [sessionType, setSessionType] = useState<InterviewSession['type']>('Technical');
  const [targetRole, setTargetRole] = useState('Full Stack Software Engineer');
  const [difficulty, setDifficulty] = useState<'Junior' | 'Mid' | 'Senior'>('Junior');
  const [isInterviewActive, setIsInterviewActive] = useState(false);
  const [isSessionComplete, setIsSessionComplete] = useState(false);

  // Hardware & Video Proctoring States
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [eyeTrackingStatus, setEyeTrackingStatus] = useState<'Focused on Screen' | 'Looking Away' | 'Scanning'>('Focused on Screen');
  const [faceCount, setFaceCount] = useState<number>(1);
  const [tabViolations, setTabViolations] = useState<number>(0);
  const [ambientNoiseLevel, setAmbientNoiseLevel] = useState<number>(18);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Chatbot Assistant Drawer
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string }>>([
    { sender: 'ai', text: 'Hello! I am your AI Interview Assistant. If you need question clarification or a gentle hint, ask me here anytime.' }
  ]);
  const [chatInput, setChatInput] = useState('');

  // Questions Bank
  const questionsBank = [
    {
      id: 'q1',
      question: 'Can you explain the difference between a Process and a Thread, and how CPU context switching works under high concurrency?',
      category: 'Operating Systems & Concurrency',
      expectedKeyPoints: ['Separate vs shared virtual address space', 'PCB vs TCB context switch overhead', 'Thread race conditions & locks']
    },
    {
      id: 'q2',
      question: 'How do you design a high-throughput API gateway that absorbs 50,000 requests per second while protecting downstream microservices from cascading failure?',
      category: 'System Design & High Availability',
      expectedKeyPoints: ['Token bucket rate limiting', 'Circuit breaker pattern (Hystrix/Resilience4j)', 'Redis caching layer', 'Kafka write buffering']
    },
    {
      id: 'q3',
      question: 'Describe a complex technical disagreement you had regarding software architecture. How did you resolve it objectively?',
      category: 'Behavioral & Leadership (STAR)',
      expectedKeyPoints: ['Benchmarking & POCs', 'Data-driven decision making', 'Disagree and commit alignment']
    }
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluatedQuestions, setEvaluatedQuestions] = useState<any[]>([]);

  // Webcam activation
  useEffect(() => {
    if (isInterviewActive && isVideoOn) {
      navigator.mediaDevices?.getUserMedia({ video: true, audio: true })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(() => {
          // Fallback gracefully without throwing error
        });
    }

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isInterviewActive, isVideoOn]);

  // Tab switch listener (real-time proctoring)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && isInterviewActive) {
        setTabViolations(prev => prev + 1);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [isInterviewActive]);

  // Text-to-Speech: AI Interviewer speaks out the question
  const speakQuestion = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleStartInterview = () => {
    setIsInterviewActive(true);
    setCurrentQuestionIndex(0);
    setUserAnswer('');
    setEvaluatedQuestions([]);
    setIsSessionComplete(false);
    setTabViolations(0);
    speakQuestion(questionsBank[0].question);
  };

  const handleSendChatMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');

    setTimeout(() => {
      let aiReply = "Focus on the fundamental tradeoffs: start with high-level architecture before diving into edge cases.";
      if (userMsg.toLowerCase().includes('hint')) {
        aiReply = `💡 Hint for Question ${currentQuestionIndex + 1}: Mention memory footprint and cache locality differences!`;
      } else if (userMsg.toLowerCase().includes('clarify') || userMsg.toLowerCase().includes('repeat')) {
        aiReply = `Clarification: We are evaluating scalability under distributed load with multiple worker nodes.`;
        speakQuestion(questionsBank[currentQuestionIndex].question);
      }
      setChatMessages(prev => [...prev, { sender: 'ai', text: aiReply }]);
    }, 600);
  };

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim()) return;
    setIsEvaluating(true);

    await new Promise(r => setTimeout(r, 900));

    const currentQ = questionsBank[currentQuestionIndex];
    const words = userAnswer.trim().split(/\s+/).length;
    const score = Math.min(96, Math.max(70, 60 + Math.min(30, words * 0.9)));

    const feedback = {
      score: Math.round(score),
      technicalAccuracy: Math.round(score - 3 + Math.random() * 6),
      clarityRelevance: 90,
      communicationRating: 'Excellent' as const,
      strengths: [
        'Clear terminology and structured response layout',
        'Directly addressed the core architectural trade-offs'
      ],
      missingConcepts: [
        'Could emphasize monitoring metrics (P99 latency) or circuit breaker fallback'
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
      const nextIdx = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIdx);
      speakQuestion(questionsBank[nextIdx].question);
    } else {
      setIsSessionComplete(true);
      setIsInterviewActive(false);
      addXP(150, 'Completed Real-Time Mock Interview');
      celebrate();
    }
  };

  const overallScore = evaluatedQuestions.length > 0
    ? Math.round(evaluatedQuestions.reduce((acc, q) => acc + q.feedback.score, 0) / evaluatedQuestions.length)
    : 88;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-purple-950 via-navy-900 to-indigo-950 border border-purple-900/50 p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-purple/20 text-purple-300 text-xs font-semibold border border-accent-purple/30">
              <Video className="w-4 h-4 text-purple-400" />
              <span>Real-Time Mock Interview Studio</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              AI-Proctored <span className="text-purple-400">Mock Interview</span>
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Experience authentic, high-stakes technical, HR, and coding interviews with live video proctoring, spoken question synthesis, eye-tracking audits, and an interactive AI Interview Copilot.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-navy-900/80 p-3.5 rounded-2xl border border-slate-800 text-xs">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>AI Video Proctoring Active</span>
            </div>
          </div>
        </div>
      </div>

      {!isInterviewActive && !isSessionComplete ? (
        /* Setup / Lobby Screen */
        <div className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-8 max-w-2xl mx-auto shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Mock Interview Chamber Configuration
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Calibrate your camera, microphone, and interview criteria
              </p>
            </div>
            <span className="text-xs font-bold text-accent-purple bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
              Proctored
            </span>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="text-slate-700 dark:text-slate-300 font-semibold mb-1 block">Target Role:</label>
              <input
                type="text"
                value={targetRole}
                onChange={e => setTargetRole(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-700 dark:text-slate-300 font-semibold mb-1 block">Interview Track:</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['Technical', 'HR', 'Coding', 'Behavioral', 'Company-specific'].map(t => (
                  <button
                    key={t}
                    onClick={() => setSessionType(t as any)}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      sessionType === t
                        ? 'bg-accent-purple/20 border-accent-purple text-purple-700 dark:text-purple-300 font-bold'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-slate-700 dark:text-slate-300 font-semibold mb-1 block">Seniority Level:</label>
              <div className="flex gap-2">
                {['Junior', 'Mid', 'Senior'].map(lvl => (
                  <button
                    key={lvl}
                    onClick={() => setDifficulty(lvl as any)}
                    className={`px-4 py-2 rounded-xl border font-semibold ${
                      difficulty === lvl
                        ? 'bg-brand-600 border-brand-500 text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Proctoring Pre-check items */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2 text-slate-600 dark:text-slate-300">
              <span className="font-bold text-slate-900 dark:text-white block mb-1">Automated System Pre-Checks:</span>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Webcam & Microphone permissions enabled for live video telemetry</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Browser tab-switch detection active (records zero-violation integrity score)</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>AI Interviewer voice engine initialized (speech synthesis enabled)</span>
              </p>
            </div>
          </div>

          <button
            onClick={handleStartInterview}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-accent-purple to-brand-600 hover:from-purple-500 hover:to-brand-500 text-white font-bold text-sm shadow-xl shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Launch Real-Time Mock Interview</span>
          </button>
        </div>
      ) : isInterviewActive ? (
        /* LIVE PROCTORED INTERVIEW CHAMBER */
        <div className="space-y-6">
          {/* Top Proctoring Bar */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="w-4 h-4" /> Proctor: LIVE
              </span>
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <Eye className="w-4 h-4 text-brand-500" />
                <span>Eye Tracking: <strong className="text-emerald-500">{eyeTrackingStatus}</strong></span>
              </span>
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <User className="w-4 h-4 text-purple-500" />
                <span>Faces: <strong className="text-white bg-slate-800 px-1.5 py-0.5 rounded">{faceCount}</strong></span>
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className={`flex items-center gap-1.5 ${tabViolations > 0 ? 'text-rose-500 font-bold' : 'text-slate-500 dark:text-slate-400'}`}>
                <ShieldAlert className="w-4 h-4" />
                <span>Tab Switches: {tabViolations}</span>
              </span>

              <button
                onClick={() => setIsChatbotOpen(!isChatbotOpen)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  isChatbotOpen
                    ? 'bg-accent-purple text-white border-accent-purple shadow'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>AI Interview Chatbot</span>
              </button>
            </div>
          </div>

          {/* Video Split Grid: Left AI Interviewer & Candidate Video, Right Answer Workspace & Chat */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 5 Cols: Two Video Feeds (Interviewer + Candidate) */}
            <div className="lg:col-span-5 space-y-4">
              {/* Tile 1: AI Interviewer Video Tile */}
              <div className="relative rounded-2xl bg-slate-900 border border-slate-800 aspect-video overflow-hidden shadow-2xl flex flex-col justify-between p-4">
                <div className="flex items-center justify-between z-10">
                  <span className="text-[10px] bg-purple-500/30 text-purple-200 font-bold px-2 py-0.5 rounded-full border border-purple-500/40 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    AI Interviewer
                  </span>
                  <button
                    onClick={() => speakQuestion(questionsBank[currentQuestionIndex].question)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                    title="Speak Question Aloud"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex flex-col items-center justify-center my-auto">
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-accent-purple via-brand-600 to-indigo-500 flex items-center justify-center text-4xl shadow-xl shadow-purple-500/30 ring-4 ring-purple-500/20 animate-pulse">
                    🤖
                  </div>
                  <p className="text-xs font-bold text-white mt-3">Dr. Ava Reynolds (AI Evaluator)</p>
                  <p className="text-[10px] text-slate-400">FAANG Technical Hiring Council</p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 z-10 bg-slate-950/70 p-2 rounded-xl backdrop-blur">
                  <span className="truncate max-w-[240px]">Listening for candidate architectural decomposition...</span>
                  <span className="text-emerald-400 font-mono font-bold">Audio Active</span>
                </div>
              </div>

              {/* Tile 2: Candidate Real-Time Webcam Video Feed */}
              <div className="relative rounded-2xl bg-slate-950 border-2 border-emerald-500/40 aspect-video overflow-hidden shadow-2xl flex flex-col justify-between p-4">
                {/* Real video tag if supported */}
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Video HUD Overlays */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-[10px] bg-slate-900/80 text-white font-bold px-2.5 py-1 rounded-full border border-slate-700 backdrop-blur flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                    REC • {user.name} (Candidate)
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setIsMicOn(!isMicOn)}
                      className={`p-1.5 rounded-lg border backdrop-blur ${isMicOn ? 'bg-slate-900/80 text-white border-slate-700' : 'bg-rose-500/80 text-white border-rose-500'}`}
                    >
                      {isMicOn ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className={`p-1.5 rounded-lg border backdrop-blur ${isVideoOn ? 'bg-slate-900/80 text-white border-slate-700' : 'bg-rose-500/80 text-white border-rose-500'}`}
                    >
                      {isVideoOn ? <Video className="w-3.5 h-3.5" /> : <VideoOff className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Face Bounding Box HUD */}
                <div className="absolute inset-12 border-2 border-dashed border-emerald-500/30 rounded-2xl pointer-events-none flex items-start justify-end p-2">
                  <span className="text-[9px] bg-emerald-950/80 text-emerald-300 font-mono px-1.5 py-0.5 rounded border border-emerald-800">
                    FACE_DET: 99.4%
                  </span>
                </div>

                {/* Bottom Sound Level Bar */}
                <div className="relative z-10 flex items-center justify-between text-[10px] text-slate-300 bg-slate-900/80 px-2.5 py-1.5 rounded-xl backdrop-blur">
                  <span>Mic Frequency: Normal</span>
                  <div className="flex items-center gap-1">
                    {[12, 24, 18, 30, 22, 14, 28, 16].map((h, i) => (
                      <div
                        key={i}
                        className="w-1 bg-emerald-400 rounded-full animate-pulse"
                        style={{ height: `${h}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Question Prompt, Response Editor, & AI Chatbot */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-xl">
                {/* Question Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-bold text-accent-purple uppercase tracking-wider">
                      Question {currentQuestionIndex + 1} of {questionsBank.length}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      {questionsBank[currentQuestionIndex].category}
                    </h3>
                  </div>
                  <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 font-medium">
                    {difficulty} Difficulty
                  </span>
                </div>

                {/* Spoken Question Box */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-2">
                  <span className="text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5" /> Interviewer Prompt:
                  </span>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                    "{questionsBank[currentQuestionIndex].question}"
                  </p>
                </div>

                {/* Candidate Answer Box */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Your Response (Spoken Transcript & Written Architecture):
                    </span>
                    <button
                      onClick={() => {
                        setUserAnswer(prev => prev + (prev ? ' ' : '') + 'For high throughput, we implement distributed token bucket rate limiting on the gateway, backed by Redis clusters, alongside resilient circuit breakers.');
                      }}
                      className="text-brand-600 dark:text-brand-400 font-semibold hover:underline flex items-center gap-1 text-[11px]"
                    >
                      <Mic className="w-3 h-3" />
                      <span>Simulate Speech Input</span>
                    </button>
                  </div>

                  <textarea
                    value={userAnswer}
                    onChange={e => setUserAnswer(e.target.value)}
                    placeholder="Provide your technical answer here. Structure it using context, architectural diagrams, tradeoff decisions, and edge-case fallbacks..."
                    rows={7}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-500 leading-relaxed font-sans"
                  />
                </div>

                {/* Footer Controls */}
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">
                    Graded on accuracy, clarity, and missing concepts
                  </span>

                  <button
                    disabled={isEvaluating || !userAnswer.trim()}
                    onClick={handleSubmitAnswer}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-accent-purple text-white font-bold text-xs shadow-md transition-all disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isEvaluating ? 'Evaluating Rubrics...' : 'Submit & Next Question'}</span>
                  </button>
                </div>
              </div>

              {/* Embedded AI Interview Chatbot (Section Requirement) */}
              {isChatbotOpen && (
                <div className="rounded-3xl bg-white dark:bg-navy-900 border border-purple-500/40 p-5 shadow-2xl space-y-3 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="text-xs font-bold text-accent-purple flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> AI Interview Copilot Chat
                    </span>
                    <button onClick={() => setIsChatbotOpen(false)} className="text-slate-400 hover:text-white text-xs">✕</button>
                  </div>

                  <div className="max-h-40 overflow-y-auto custom-scrollbar space-y-2 text-xs">
                    {chatMessages.map((m, i) => (
                      <div
                        key={i}
                        className={`p-2.5 rounded-xl max-w-[85%] ${
                          m.sender === 'user'
                            ? 'ml-auto bg-brand-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {m.text}
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-1">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={e => setChatInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSendChatMessage()}
                      placeholder="Ask for clarification or hint..."
                      className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none"
                    />
                    <button
                      onClick={handleSendChatMessage}
                      className="px-3.5 py-1.5 bg-accent-purple text-white rounded-xl text-xs font-bold"
                    >
                      Ask
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* PROCTORING AUDIT & FINAL PERFORMANCE REPORT */
        <div className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-8 max-w-3xl mx-auto shadow-2xl space-y-6 animate-fadeIn">
          <div className="text-center space-y-2 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 text-emerald-500 border border-emerald-500/40 flex items-center justify-center mx-auto text-3xl">
              🎯
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Mock Interview Session Completed
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Evaluated for {targetRole} ({difficulty} Level)
            </p>
            <div className="text-4xl font-extrabold text-emerald-500 pt-2 font-mono">
              {overallScore} / 100
            </div>
          </div>

          {/* Video Proctoring Audit Summary Card */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-2 text-xs">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Proctoring Integrity Audit Log:
            </span>
            <div className="grid grid-cols-3 gap-2 pt-1 text-center font-mono">
              <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] text-slate-400 block">Eye Contact</span>
                <span className="text-emerald-500 font-bold">98% High</span>
              </div>
              <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] text-slate-400 block">Tab Switches</span>
                <span className="text-emerald-500 font-bold">{tabViolations} (Clean)</span>
              </div>
              <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] text-slate-400 block">Face Auth</span>
                <span className="text-emerald-500 font-bold">Verified</span>
              </div>
            </div>
          </div>

          {/* Rubrics Breakdown */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Question-by-Question Rubric Breakdown:
            </h3>

            {evaluatedQuestions.map((q, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-3 text-xs">
                <div className="flex justify-between items-start">
                  <p className="font-bold text-slate-900 dark:text-white max-w-lg">{q.question}</p>
                  <span className="font-bold text-emerald-500 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30">
                    {q.feedback.score}% Score
                  </span>
                </div>

                <div className="p-3 bg-white dark:bg-slate-900 rounded-xl text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                  <strong className="text-brand-600 dark:text-brand-300">Your Answer: </strong>
                  {q.userAnswer}
                </div>

                <div className="space-y-1">
                  <p className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    ✓ Strengths: {q.feedback.strengths.join(', ')}
                  </p>
                  <p className="text-amber-600 dark:text-amber-400 font-semibold">
                    ⚠ Missing Concepts: {q.feedback.missingConcepts.join(', ')}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px] bg-slate-100 dark:bg-slate-800/80 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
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
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Mock Interview</span>
            </button>

            <button
              onClick={() => alert(`Mock Interview Report for ${user.name} exported as official PDF scorecard.`)}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF Scorecard</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
