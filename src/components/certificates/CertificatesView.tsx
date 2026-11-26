import React, { useState } from 'react';
import { HackathonsTab } from './HackathonsTab';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Certificate } from '../../types';
import { DEFAULT_SKILL_PASSPORT } from '../../services/mockData';
import {
  Award,
  QrCode,
  ShieldCheck,
  Download,
  Share2,
  ExternalLink,
  Lock,
  Eye,
  CheckCircle2,
  FileBadge,
  Sparkles,
  Printer,
  Copy,
  Check,
  Palette,
  Cpu,
  BookmarkCheck,
  Flame,
  ArrowUpRight,
  BadgeCheck,
} from 'lucide-react';

type CertificateTheme = 'classic-gold' | 'cyber-neon' | 'modern-minimal';

interface ClaimableTrack {
  id: string;
  title: string;
  category: 'Platform' | 'Partner' | 'Industry';
  issuer: string;
  skills: string[];
  grade: 'Distinction' | 'Merit' | 'Pass';
  description: string;
  minXpRequired: number;
}

const CLAIMABLE_TRACKS: ClaimableTrack[] = [
  {
    id: 'track-fullstack',
    title: 'Full-Stack React & Node.js System Architecture',
    category: 'Industry',
    issuer: 'NexCode Engineering Council',
    skills: ['React 18', 'TypeScript', 'Node.js', 'Express', 'JWT Auth', 'REST APIs', 'PostgreSQL'],
    grade: 'Distinction',
    description: 'Mastery in building end-to-end full stack distributed web applications with production-grade security, database modeling, and performant user interfaces.',
    minXpRequired: 300,
  },
  {
    id: 'track-ai-genai',
    title: 'Artificial Intelligence & Large Language Model Engineering',
    category: 'Platform',
    issuer: 'NexCode Intelligence Labs',
    skills: ['Generative AI', 'Prompt Engineering', 'LangChain', 'RAG Pipelines', 'Vector Databases', 'Python AI'],
    grade: 'Distinction',
    description: 'Demonstrated competency in deploying generative AI applications, prompt optimization, embeddings, and context-grounded retrieval architectures.',
    minXpRequired: 500,
  },
  {
    id: 'track-dsa-mastery',
    title: 'Mastery of Algorithmic Problem Solving & Competitive Programming',
    category: 'Partner',
    issuer: 'International Coding Standards Board',
    skills: ['Dynamic Programming', 'Graph Theory', 'Trees & Heaps', 'Binary Search', 'Big-O Optimization', 'Greedy'],
    grade: 'Merit',
    description: 'Rigorous validation across 100+ LeetCode, CodeChef, and HackerRank algorithmic benchmarks with optimal time and space complexity.',
    minXpRequired: 250,
  },
  {
    id: 'track-java-cloud',
    title: 'Enterprise Java 21 & Cloud Microservices Architecture',
    category: 'Industry',
    issuer: 'Enterprise Software Consortium',
    skills: ['Java 21', 'Virtual Threads', 'Spring Boot 3', 'Docker', 'Kubernetes', 'Microservices', 'Kafka'],
    grade: 'Distinction',
    description: 'Engineered high-throughput enterprise backends leveraging Project Loom virtual threads, reactive streams, and distributed message queues.',
    minXpRequired: 400,
  },
];

import { BUILT_TRACKS, progressFor, examQuestions, savePassedExam, BuiltTrack } from './certTracks';
import { ExamModal } from './ExamModal';

const ALL_TRACKS: (ClaimableTrack & { reqs?: BuiltTrack['reqs'] })[] = [...BUILT_TRACKS, ...CLAIMABLE_TRACKS];

export const CertificatesView: React.FC = () => {
  const { user, awardCertificate } = useAuth();
  const { setPublicVerifyCertId, setCurrentView } = useApp();

  const [activeTab, setActiveTab] = useState<'passport' | 'certificates' | 'claim' | 'hackathons'>('passport');
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<CertificateTheme>('classic-gold');
  const [isPassportPublic, setIsPassportPublic] = useState(DEFAULT_SKILL_PASSPORT.isPublicToRecruiters);
  const [copiedLink, setCopiedLink] = useState(false);
  const [claimedAlert, setClaimedAlert] = useState<string | null>(null);
  const [examTrack, setExamTrack] = useState<BuiltTrack | null>(null);
  const [, bump] = useState(0);

  const handleCopyPassportLink = () => {
    navigator.clipboard.writeText(`https://nexcode.ai/passport/${DEFAULT_SKILL_PASSPORT.shareableToken}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleMintCertificate = (track: ClaimableTrack) => {
    // Generate pseudo-cryptographic hash & unique verifiable certificate ID
    const randomHex = Math.random().toString(16).substring(2, 6).toUpperCase();
    const certId = `SKV-2026-${randomHex}`;
    const chars = '0123456789abcdef';
    let hash = '0x';
    for (let i = 0; i < 64; i++) {
      hash += chars[Math.floor(Math.random() * chars.length)];
    }

    const today = new Date().toISOString().split('T')[0];

    const newCert: Certificate = {
      id: certId,
      userId: user.id,
      studentName: user.name,
      title: track.title,
      category: track.category,
      issuer: track.issuer,
      issuedDate: today,
      skills: track.skills,
      grade: track.grade,
      qrCodeVerificationUrl: `https://nexcode.ai/verify/${certId}`,
      status: 'Valid',
      designStyle: selectedTheme,
      blockchainHash: hash,
      signatureName: 'Dr. Sarah Jenkins',
      signatureRole: 'Academic Dean, NexCode',
    };

    awardCertificate(newCert);
    setSelectedCert(newCert);
    setClaimedAlert(`Certificate ${certId} minted and secured on immutable ledger!`);
    setTimeout(() => setClaimedAlert(null), 4000);
  };

  const openLinkedInCert = (cert: Certificate) => {
    const certUrl = `https://nexcode.ai/verify/${cert.id}`;
    const linkedInUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(
      cert.title
    )}&organizationName=NexCode%20AI&issueYear=2026&certUrl=${encodeURIComponent(certUrl)}&certId=${encodeURIComponent(
      cert.id
    )}`;
    window.open(linkedInUrl, '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-navy-900 via-slate-900 to-amber-950/40 border border-amber-900/30 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Verifiable Credentials & Passport</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Digital Skill Passport & <span className="text-amber-400">Certifications</span>
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Tamper-proof verifiable credentials backed by cryptographic SHA-256 integrity hashes, live QR code validation, and a shareable Digital Skill Passport for global recruiters.
          </p>
        </div>
      </div>

      {/* Claimed Alert Toast */}
      {claimedAlert && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-between text-xs font-bold animate-fadeIn">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{claimedAlert}</span>
          </div>
          <button
            onClick={() => setClaimedAlert(null)}
            className="text-slate-400 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('passport')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'passport'
              ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/30'
              : 'bg-navy-900 border border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-brand-400" />
          <span>Digital Skill Passport</span>
        </button>

        <button
          onClick={() => setActiveTab('certificates')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'certificates'
              ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30'
              : 'bg-navy-900 border border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          <Award className="w-4 h-4 text-amber-400" />
          <span>Earned Certificates ({user.certificates.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('claim')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'claim'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
              : 'bg-navy-900 border border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>Claim & Mint Studio ({CLAIMABLE_TRACKS.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('hackathons')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'hackathons'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
              : 'bg-navy-900 border border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          <span>🚀</span>
          <span>Hackathons</span>
        </button>
      </div>

      {/* TAB 1: DIGITAL SKILL PASSPORT */}
      {activeTab === 'passport' && (
        <div className="space-y-8">
          <div className="rounded-3xl bg-gradient-to-br from-navy-900 via-slate-900 to-navy-950 border-2 border-brand-500/40 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Passport Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-800 gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-16 h-16 rounded-2xl object-cover ring-4 ring-brand-500/30 shadow-md"
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-extrabold text-white">{user.name}</h2>
                    <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Skill Verified
                    </span>
                    <span className="bg-brand-500/20 text-brand-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-brand-500/30">
                      {user.learningLevel} Level
                    </span>
                  </div>
                  <p className="text-xs text-brand-300 mt-1 font-medium">{DEFAULT_SKILL_PASSPORT.headline}</p>
                  <p className="text-[11px] text-slate-400 mt-1 font-mono">Token: {DEFAULT_SKILL_PASSPORT.shareableToken}</p>
                </div>
              </div>

              {/* Privacy Toggle for Recruiters */}
              <div className="flex items-center gap-3 bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
                <div className="text-left">
                  <p className="text-xs font-bold text-white flex items-center gap-1.5">
                    {isPassportPublic ? <Eye className="w-3.5 h-3.5 text-emerald-400" /> : <Lock className="w-3.5 h-3.5 text-amber-400" />}
                    <span>{isPassportPublic ? 'Public to Recruiters' : 'Private to Me'}</span>
                  </p>
                  <p className="text-[10px] text-slate-400">Discoverable by verified partner recruiters</p>
                </div>
                <button
                  onClick={() => setIsPassportPublic(!isPassportPublic)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow ${
                    isPassportPublic ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
                  }`}
                >
                  {isPassportPublic ? 'Active' : 'Hidden'}
                </button>
              </div>
            </div>

            {/* Radar Attributes Overview */}
            <div className="py-6 border-b border-slate-800">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                Core Engineering Competency Radar:
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {DEFAULT_SKILL_PASSPORT.radarData.map(item => (
                  <div key={item.attribute} className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700/60 text-center space-y-2">
                    <p className="text-[11px] text-slate-300 font-semibold truncate">{item.attribute}</p>
                    <div className="text-xl font-extrabold text-white">{item.score}%</div>
                    <div className="w-full bg-slate-700/60 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-brand-500 to-emerald-400 h-full rounded-full"
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Skills Grid */}
            <div className="py-6 space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Demonstrated & Evaluated Technical Skills:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {DEFAULT_SKILL_PASSPORT.verifiedSkills.map(sk => (
                  <div key={sk.skill} className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-2.5 hover:border-brand-500/40 transition-all">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-white">{sk.skill}</span>
                      <span className="text-[10px] font-bold text-brand-300 px-2 py-0.5 rounded bg-brand-500/20 border border-brand-500/30">
                        {sk.proficiency}
                      </span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-brand-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${sk.score}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 flex items-center justify-between">
                      <span>Evaluated Score: <strong className="text-white">{sk.score}/100</strong></span>
                      <span className="text-brand-400">{sk.evidenceCount} verified submissions</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Passport Footer Statistics & Share Actions */}
            <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex flex-wrap items-center gap-6 text-slate-300">
                <span>Projects Built: <strong className="text-white">{DEFAULT_SKILL_PASSPORT.projectsCount}</strong></span>
                <span>Certificates in Wallet: <strong className="text-white">{user.certificates.length}</strong></span>
                <span>Coding Problems Solved: <strong className="text-white">{user.solvedProblemIds.length}</strong></span>
                <span>Total XP Earned: <strong className="text-amber-400 font-bold">{user.xp.toLocaleString()} XP</strong></span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleCopyPassportLink}
                  className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Link Copied!' : 'Copy Recruiter URL'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MY EARNED CERTIFICATES */}
      {activeTab === 'certificates' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span>Issued Cryptographic Credentials ({user.certificates.length})</span>
            </h2>
            <p className="text-xs text-slate-400">Click any credential to preview, customize themes, or share to LinkedIn.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {user.certificates.map(cert => (
              <div
                key={cert.id}
                className="rounded-3xl bg-navy-900 border border-slate-800 p-6 flex flex-col justify-between space-y-4 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10 transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                      <FileBadge className="w-3 h-3 text-amber-400" />
                      <span>{cert.category} Credential</span>
                    </span>
                    <span className="font-mono text-xs text-brand-400 font-bold bg-navy-950 px-2 py-0.5 rounded border border-slate-800">
                      {cert.id}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white group-hover:text-amber-300 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Awarded to <strong className="text-white">{cert.studentName}</strong> by {cert.issuer}
                  </p>

                  <div className="grid grid-cols-2 gap-2 p-3 bg-slate-800/60 rounded-xl text-xs">
                    <div>
                      <p className="text-slate-500 text-[10px]">ISSUED DATE</p>
                      <p className="text-slate-200 font-medium">{cert.issuedDate}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-[10px]">HONOR / GRADE</p>
                      <p className="text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {cert.grade}
                      </p>
                    </div>
                  </div>

                  {cert.blockchainHash && (
                    <div className="p-2.5 bg-slate-950/80 rounded-xl border border-slate-800 text-[10px] font-mono text-slate-400 truncate flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                      <span className="truncate">Hash: {cert.blockchainHash}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.skills.map(s => (
                      <span key={s} className="text-[10px] bg-slate-800/80 text-slate-300 px-2.5 py-0.5 rounded-md border border-slate-700/60 font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        setPublicVerifyCertId(cert.id);
                        setCurrentView('public-verify');
                      }}
                      className="text-xs text-brand-400 hover:text-brand-300 hover:underline font-semibold flex items-center gap-1"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Ledger Verification</span>
                    </button>

                    <button
                      onClick={() => openLinkedInCert(cert)}
                      className="text-xs text-blue-400 hover:text-blue-300 hover:underline font-semibold flex items-center gap-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>LinkedIn</span>
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedCert(cert);
                      if (cert.designStyle) {
                        setSelectedTheme(cert.designStyle);
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View & Customize</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'hackathons' && <HackathonsTab />}

      {/* TAB 3: CLAIM & MINT STUDIO */}
      {activeTab === 'claim' && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-gradient-to-r from-emerald-950/40 via-navy-900 to-slate-900 border border-emerald-800/30 p-6 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <span>Certificate Minting & Exam Gateway</span>
              </h2>
              <p className="text-xs text-slate-300">
                Satisfied curriculum milestones and threshold XP allow you to mint official tamper-proof credentials directly to your Digital Skill Passport.
              </p>
            </div>
            <div className="hidden sm:block text-right">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Your Available XP</span>
              <div className="text-2xl font-extrabold text-amber-400">{user.xp.toLocaleString()} XP</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ALL_TRACKS.map(track => {
              const prog = track.reqs ? progressFor(user, track as BuiltTrack) : null;
              const alreadyClaimed = user.certificates.some(c => c.title === track.title);
              const eligible = prog ? prog.ready : user.xp >= track.minXpRequired;

              return (
                <div
                  key={track.id}
                  className={`rounded-3xl p-6 border flex flex-col justify-between space-y-4 transition-all shadow-xl ${
                    alreadyClaimed
                      ? 'bg-slate-900/60 border-slate-800'
                      : eligible
                      ? 'bg-navy-900 border-emerald-500/40 hover:border-emerald-400'
                      : 'bg-navy-950/70 border-slate-800/80 opacity-75'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
                        {track.category} Accreditation
                      </span>
                      <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-amber-400" />
                        {prog ? 'Exam + coursework' : `Requires ${track.minXpRequired} XP`}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white">{track.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{track.description}</p>
                    <p className="text-[11px] text-brand-300">Awarding Body: {track.issuer}</p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {track.skills.map(s => (
                        <span key={s} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {prog && track.reqs && (
                    <ul className="text-[11px] space-y-1 text-slate-300">
                      <li>{prog.lessonPct >= track.reqs.lessonPct ? '✅' : '⬜'} Lessons {prog.lessonsDone}/{prog.lessonsTotal} ({prog.lessonPct}% of {track.reqs.lessonPct}% needed)</li>
                      <li>{prog.solved >= track.reqs.problems ? '✅' : '⬜'} Arena problems solved {prog.solved}/{track.reqs.problems}</li>
                      <li>{prog.examPassed ? '✅' : '⬜'} Final exam ≥ {track.reqs.examPct}%</li>
                    </ul>
                  )}
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    {alreadyClaimed ? (
                      <div className="text-xs text-emerald-400 font-bold flex items-center gap-1.5">
                        <BadgeCheck className="w-4 h-4 text-emerald-400" />
                        <span>Already In Your Wallet</span>
                      </div>
                    ) : prog && prog.needsExam ? (
                      <button onClick={() => setExamTrack(track as BuiltTrack)} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-500 text-white font-extrabold text-xs">Take Final Exam</button>
                    ) : eligible ? (
                      <button
                        onClick={() => handleMintCertificate(track)}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs shadow-lg flex items-center justify-center gap-2 transition-all"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Mint Verifiable Credential (+200 XP)</span>
                      </button>
                    ) : (
                      <div className="text-xs text-slate-400 flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5 text-amber-400" />
                        <span>{prog ? 'Finish the checklist above to unlock' : `Need ${track.minXpRequired - user.xp} more XP to unlock`}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {examTrack && (
        <ExamModal title={examTrack.title} questions={examQuestions(examTrack)} passPct={examTrack.reqs.examPct}
          onClose={() => setExamTrack(null)} onPass={() => { savePassedExam(user, examTrack.id); bump(n => n + 1); }} />
      )}

      {/* CERTIFICATE VIEWER & THEME CUSTOMIZER MODAL */}
      {selectedCert && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 z-50 overflow-y-auto animate-fadeIn">
          <div className="max-w-4xl w-full rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl p-6 sm:p-8 relative space-y-6 my-auto">
            {/* Modal Controls Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <Palette className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">Choose Theme Style:</span>
                <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800">
                  <button
                    onClick={() => setSelectedTheme('classic-gold')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      selectedTheme === 'classic-gold'
                        ? 'bg-amber-500 text-slate-950 shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Classic Gold
                  </button>
                  <button
                    onClick={() => setSelectedTheme('cyber-neon')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      selectedTheme === 'cyber-neon'
                        ? 'bg-cyan-500 text-slate-950 shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Cyber Neon
                  </button>
                  <button
                    onClick={() => setSelectedTheme('modern-minimal')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      selectedTheme === 'modern-minimal'
                        ? 'bg-brand-500 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Modern Minimal
                  </button>
                </div>
              </div>

              <button
                onClick={() => setSelectedCert(null)}
                className="w-8 h-8 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center font-bold text-sm transition-all"
              >
                ✕
              </button>
            </div>

            {/* THEME 1: CLASSIC GOLD ACADEMIC */}
            {selectedTheme === 'classic-gold' && (
              <div className="rounded-3xl bg-[#0c1220] border-4 border-amber-500/70 p-8 sm:p-12 shadow-2xl text-center space-y-6 relative overflow-hidden">
                {/* Ornamental Corners */}
                <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-amber-400 pointer-events-none" />
                <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-amber-400 pointer-events-none" />
                <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-amber-400 pointer-events-none" />
                <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-amber-400 pointer-events-none" />

                <div className="space-y-2">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-amber-600 to-amber-300 p-0.5 shadow-xl">
                    <div className="w-full h-full bg-[#0c1220] rounded-full flex items-center justify-center text-amber-300 text-2xl font-serif">
                      🏛️
                    </div>
                  </div>
                  <h4 className="text-xs uppercase tracking-[0.3em] text-amber-300 font-extrabold">NexCode Academic Board</h4>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest">Global Accreditation Standards</p>
                  <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-white pt-2">
                    Certificate of Competency & Mastery
                  </h2>
                </div>

                <p className="text-xs text-slate-300 italic">This is officially presented to</p>
                <h3 className="text-3xl sm:text-4xl font-serif font-extrabold text-amber-200 tracking-wide">
                  {selectedCert.studentName}
                </h3>
                <p className="text-xs text-slate-300 max-w-lg mx-auto leading-relaxed">
                  who has satisfied all rigorous theoretical examinations, peer-reviewed engineering assessments, and capstone benchmarks in
                </p>
                <h4 className="text-xl sm:text-2xl font-bold text-white max-w-xl mx-auto">
                  {selectedCert.title}
                </h4>

                {/* Details Bar */}
                <div className="py-4 border-y border-amber-500/30 flex flex-wrap items-center justify-around text-xs gap-4">
                  <div>
                    <p className="text-amber-400/80 text-[10px] uppercase font-bold tracking-wider">Credential ID</p>
                    <p className="font-mono font-bold text-white">{selectedCert.id}</p>
                  </div>
                  <div>
                    <p className="text-amber-400/80 text-[10px] uppercase font-bold tracking-wider">Issue Date</p>
                    <p className="font-semibold text-white">{selectedCert.issuedDate}</p>
                  </div>
                  <div>
                    <p className="text-amber-400/80 text-[10px] uppercase font-bold tracking-wider">Classification</p>
                    <p className="font-bold text-emerald-400">{selectedCert.grade}</p>
                  </div>
                </div>

                {/* Signatures & Seal */}
                <div className="pt-4 flex flex-wrap items-end justify-between text-xs px-4 gap-4">
                  <div className="text-left space-y-1">
                    <p className="font-serif italic text-amber-300 text-sm">Sarah Jenkins, Ph.D.</p>
                    <div className="w-36 h-0.5 bg-amber-400/50" />
                    <p className="text-[10px] text-slate-400">Academic Director</p>
                  </div>

                  <div className="w-16 h-16 rounded-full border-2 border-amber-400 flex items-center justify-center text-amber-400 text-center text-[8px] font-bold p-1 uppercase shadow-lg">
                    VERIFIED SEAL 2026
                  </div>

                  <div className="text-right space-y-1">
                    <p className="font-serif italic text-amber-300 text-sm">Arjun Rao, M.Tech</p>
                    <div className="w-36 h-0.5 bg-amber-400/50 ml-auto" />
                    <p className="text-[10px] text-slate-400">Head of Evaluation</p>
                  </div>
                </div>
              </div>
            )}

            {/* THEME 2: CYBER NEON MATRIX */}
            {selectedTheme === 'cyber-neon' && (
              <div className="rounded-3xl bg-[#030712] border-2 border-cyan-500/80 p-8 sm:p-12 shadow-[0_0_50px_rgba(6,182,212,0.25)] text-center space-y-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

                <div className="space-y-2 relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 text-[10px] font-mono">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>LEDGER ID: {selectedCert.id}</span>
                  </div>
                  <h4 className="text-xs uppercase tracking-[0.4em] text-cyan-400 font-mono">
                    NEXCODE CRYPTOGRAPHIC ATTESTATION
                  </h4>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide">
                    VERIFIED ENGINEER CREDENTIAL
                  </h2>
                </div>

                <p className="text-xs text-slate-400 font-mono">CONFIRMED IDENTITY SUBJECT</p>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 font-mono tracking-wider">
                  {selectedCert.studentName}
                </h3>

                <p className="text-xs text-slate-300 max-w-lg mx-auto font-mono">
                  has demonstrated zero-knowledge verified algorithmic execution and architectural mastery in:
                </p>
                <h4 className="text-xl sm:text-2xl font-bold text-cyan-300 font-mono max-w-xl mx-auto">
                  {selectedCert.title}
                </h4>

                {/* High Tech Hash & QR Bar */}
                <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 text-left font-mono space-y-1">
                  <div className="text-[10px] text-cyan-400 flex items-center justify-between">
                    <span>IMMUTABLE LEDGER HASH (SHA-256)</span>
                    <span className="text-emerald-400 font-bold">STATUS: VALID</span>
                  </div>
                  <p className="text-xs text-slate-300 truncate">
                    {selectedCert.blockchainHash || '0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069'}
                  </p>
                </div>

                <div className="py-2 border-t border-cyan-500/20 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>BLOCK HEIGHT: #892,104</span>
                  <span>EVALUATION: {selectedCert.grade}</span>
                  <span>NETWORK: SECURE_MAINNET</span>
                </div>
              </div>
            )}

            {/* THEME 3: MODERN SILICON VALLEY MINIMAL */}
            {selectedTheme === 'modern-minimal' && (
              <div className="rounded-3xl bg-slate-900 border border-slate-700 p-8 sm:p-12 shadow-2xl text-center space-y-6 relative overflow-hidden">
                <div className="space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-brand-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    ⚡
                  </div>
                  <h4 className="text-xs uppercase tracking-widest text-brand-400 font-bold">
                    NexCode Professional Certification
                  </h4>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    Professional Certificate
                  </h2>
                </div>

                <p className="text-xs text-slate-400">Awarded in recognition of technical proficiency to</p>
                <h3 className="text-3xl font-extrabold text-white">
                  {selectedCert.studentName}
                </h3>
                <p className="text-xs text-slate-300 max-w-lg mx-auto">
                  for successfully meeting all industry-vetted standards and assessments for
                </p>
                <h4 className="text-xl font-bold text-brand-300 max-w-xl mx-auto">
                  {selectedCert.title}
                </h4>

                <div className="grid grid-cols-3 gap-4 py-4 border-y border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-500 text-[10px] block">ISSUED</span>
                    <strong className="text-white">{selectedCert.issuedDate}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">VERIFICATION ID</span>
                    <strong className="text-white font-mono">{selectedCert.id}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">LEVEL</span>
                    <strong className="text-emerald-400">{selectedCert.grade}</strong>
                  </div>
                </div>

                <div className="pt-2 text-slate-400 text-[11px] flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-brand-400" />
                  <span>Authorized by NexCode Industry Partner Advisory Committee</span>
                </div>
              </div>
            )}

            {/* Action Buttons Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setPublicVerifyCertId(selectedCert.id);
                    setCurrentView('public-verify');
                    setSelectedCert(null);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-brand-400 border border-slate-800 text-xs font-bold flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify on Public Ledger</span>
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrint}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 flex items-center gap-2 transition-all"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>

                <button
                  onClick={() => openLinkedInCert(selectedCert)}
                  className="px-5 py-2.5 rounded-xl bg-[#0077b5] hover:bg-[#006097] text-white font-bold text-xs shadow-lg flex items-center gap-2 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Add to LinkedIn Profile</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
