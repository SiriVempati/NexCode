import React, { useState } from 'react';
import { INITIAL_COURSES, INITIAL_PROBLEMS } from '../../services/mockData';
import {
  ShieldCheck,
  Users,
  BookOpen,
  Code2,
  Award,
  Activity,
  AlertTriangle,
  CheckCircle2,
  BarChart3,
  Search,
  Settings,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [activeAdminTab, setActiveAdminTab] = useState<'overview' | 'users' | 'courses' | 'logs'>('overview');

  const usersList = [
    { id: 'u1', name: 'Alex Mercer', email: 'alex@nexcode.ai', role: 'student', xp: 2840, status: 'Active' },
    { id: 'u2', name: 'Dr. Sarah Jenkins', email: 'sarah.j@nexcode.ai', role: 'instructor', xp: 9500, status: 'Active' },
    { id: 'u3', name: 'Vikram Mehta', email: 'vikram.m@nexcode.ai', role: 'mentor', xp: 7200, status: 'Active' },
    { id: 'u4', name: 'Tech Talent Acquisition', email: 'careers@amazon.com', role: 'recruiter', xp: 0, status: 'Verified' },
  ];

  const adminLogs = [
    { id: 'log-1', action: 'Certificate SKV-2026-9812A issued', target: 'Alex Mercer', timestamp: '10 mins ago', admin: 'System Engine' },
    { id: 'log-2', action: 'New lesson added to Python Academy', target: 'Python 3.12 Decorators', timestamp: '1 hour ago', admin: 'Dr. Sarah Jenkins' },
    { id: 'log-3', action: 'Community post upvote audit verified', target: 'Post #post-1', timestamp: '2 hours ago', admin: 'Auto Moderator' },
    { id: 'log-4', action: 'Recruiter access approved', target: 'careers@amazon.com', timestamp: '1 day ago', admin: 'Super Admin' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-slate-900 to-rose-950/40 border border-rose-900/40 p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-semibold border border-rose-500/30">
            <ShieldCheck className="w-4 h-4 text-rose-400" />
            <span>Master Administration Panel</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Platform Governance & <span className="text-rose-400">Operations</span>
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Monitor system telemetry, manage multi-role users, publish course modules and coding problems, audit certificate issuance, and review real-time AI invocation metrics.
          </p>
        </div>
      </div>

      {/* Admin KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800">
          <p className="text-xs text-slate-400 font-medium">Registered Users</p>
          <p className="text-2xl font-bold text-white mt-1">24,850</p>
          <p className="text-[11px] text-emerald-400 mt-1 font-semibold">+18% this month</p>
        </div>

        <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800">
          <p className="text-xs text-slate-400 font-medium">Live Academies</p>
          <p className="text-2xl font-bold text-white mt-1">{INITIAL_COURSES.length} Courses</p>
          <p className="text-[11px] text-brand-400 mt-1 font-semibold">15+ Programming Langs</p>
        </div>

        <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800">
          <p className="text-xs text-slate-400 font-medium">Code Submissions</p>
          <p className="text-2xl font-bold text-white mt-1">142,390</p>
          <p className="text-[11px] text-accent-purple mt-1 font-semibold">99.8% Sandbox Uptime</p>
        </div>

        <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800">
          <p className="text-xs text-slate-400 font-medium">Certificates Issued</p>
          <p className="text-2xl font-bold text-white mt-1">3,420</p>
          <p className="text-[11px] text-amber-400 mt-1 font-semibold">100% Verifiable QR</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 border-b border-slate-800 pb-3">
        {[
          { id: 'overview', label: 'Platform Telemetry', icon: Activity },
          { id: 'users', label: 'User & Role Management', icon: Users },
          { id: 'logs', label: 'Audit Activity Logs', icon: AlertTriangle },
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveAdminTab(t.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeAdminTab === t.id
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'bg-navy-900 border border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview */}
      {activeAdminTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-navy-900 border border-slate-800 space-y-4">
            <h3 className="font-bold text-white text-sm">Real-Time AI Gateway Invocations</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span>AI Personal Tutor Queries</span>
                <span className="font-mono font-bold text-white">45,120</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-brand-500 h-full w-[70%]" />
              </div>

              <div className="flex justify-between items-center text-slate-300">
                <span>AI Debugger & Code Reviews</span>
                <span className="font-mono font-bold text-white">28,400</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full w-[45%]" />
              </div>

              <div className="flex justify-between items-center text-slate-300">
                <span>AI Mock Interview Sessions</span>
                <span className="font-mono font-bold text-white">12,650</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[25%]" />
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-navy-900 border border-slate-800 space-y-4">
            <h3 className="font-bold text-white text-sm">Sandbox Health & Isolation</h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-3 bg-slate-800/60 rounded-xl flex items-center justify-between">
                <span>Execution Isolation Layer</span>
                <span className="text-emerald-400 font-bold">Secure Jail Active</span>
              </div>
              <div className="p-3 bg-slate-800/60 rounded-xl flex items-center justify-between">
                <span>Average Code Execution Latency</span>
                <span className="text-brand-300 font-bold font-mono">42 ms</span>
              </div>
              <div className="p-3 bg-slate-800/60 rounded-xl flex items-center justify-between">
                <span>Memory Cap Per Run</span>
                <span className="text-slate-300 font-mono">256 MB Max</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Users */}
      {activeAdminTab === 'users' && (
        <div className="rounded-2xl border border-slate-800 bg-navy-900 overflow-hidden shadow-xl">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-sm font-bold text-white">Platform User Directory</h3>
            <span className="text-xs text-slate-400">Total 4 sample accounts across roles</span>
          </div>
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-800/80 text-slate-300 border-b border-slate-700">
              <tr>
                <th className="p-3.5">User</th>
                <th className="p-3.5">Email</th>
                <th className="p-3.5">Role</th>
                <th className="p-3.5">XP Earned</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {usersList.map(u => (
                <tr key={u.id} className="hover:bg-slate-800/40">
                  <td className="p-3.5 font-bold text-white">{u.name}</td>
                  <td className="p-3.5 text-slate-400 font-mono">{u.email}</td>
                  <td className="p-3.5 capitalize">
                    <span className="bg-slate-800 px-2 py-0.5 rounded text-[10px] font-semibold">
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3.5 font-mono text-brand-300">{u.xp} XP</td>
                  <td className="p-3.5">
                    <span className="text-emerald-400 font-bold">{u.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: Logs */}
      {activeAdminTab === 'logs' && (
        <div className="rounded-2xl border border-slate-800 bg-navy-900 p-6 space-y-4 shadow-xl">
          <h3 className="text-sm font-bold text-white">Immutable Administrative Activity Logs</h3>
          <div className="space-y-3">
            {adminLogs.map(log => (
              <div
                key={log.id}
                className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-white">{log.action}</p>
                  <p className="text-[11px] text-slate-400">Target: {log.target} • Authorized By: {log.admin}</p>
                </div>
                <span className="text-[11px] text-slate-500 font-mono">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
