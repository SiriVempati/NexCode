import React from 'react';
import { useApp, NavView } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { canAccess } from '../../services/access';
import {
  LayoutDashboard,
  GraduationCap,
  Sparkles,
  Code2,
  Gamepad2,
  Building2,
  Video,
  FolderGit2,
  Briefcase,
  Award,
  Users,
  ShieldCheck,
  UserCheck,
  ChevronRight,
  Flame,
  Zap,
  LogOut,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { currentView, setCurrentView, setIsAIAssistantOpen, setAiAssistantTab } = useApp();
  const { user, logout } = useAuth();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'academy', label: 'Learning Academy', icon: GraduationCap, badge: '15+ Langs' },
    { id: 'ai-center', label: 'AI Intelligence Center', icon: Sparkles, badge: 'Pro', action: () => { setIsAIAssistantOpen(true); setAiAssistantTab('tutor'); } },
    { id: 'arena', label: 'Coding Arena', icon: Code2, badge: 'Live' },
    { id: 'games', label: 'Technical Game Zone', icon: Gamepad2, badge: '11 Modes' },
    { id: 'placement', label: 'Placement Hub', icon: Building2, badge: '13+ Co.' },
    { id: 'interview', label: 'Mock Interview', icon: Video, badge: 'Proctored' }, // Renamed to Mock Interview
    { id: 'projects', label: 'Project Studio', icon: FolderGit2, badge: 'Milestones' },
    { id: 'career', label: 'Career Development', icon: Briefcase, badge: 'ATS Resume' },
    { id: 'certificates', label: 'Certificates & Passport', icon: Award, badge: 'Verifiable' },
    { id: 'community', label: 'Community & Peer Study', icon: Users, badge: null },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-navy-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen sticky top-0 select-none z-30 transition-colors">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 via-accent-purple to-brand-400 flex items-center justify-center shadow-lg shadow-brand-500/20 text-white font-bold text-xl">
            ⚡
          </div>
          <div>
            <h1 className="font-extrabold text-base tracking-tight text-slate-900 dark:bg-gradient-to-r dark:from-white dark:via-slate-100 dark:to-brand-300 dark:bg-clip-text dark:text-transparent">
              NexCode
            </h1>
            <p className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold uppercase tracking-wider">
              Zero to Industry Ready
            </p>
          </div>
        </div>
      </div>

      {/* User Quick Stats Bar in Sidebar */}
      {user.role === 'student' && (
        <div className="px-4 py-3 mx-3 my-2 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-amber-500 font-semibold">
            <Flame className="w-4 h-4 fill-amber-500 animate-pulse" />
            <span>{user.streakCount}d Streak</span>
          </div>
          <div className="h-3 w-px bg-slate-300 dark:bg-slate-700" />
          <div className="flex items-center gap-1.5 text-brand-600 dark:text-brand-400 font-semibold">
            <Zap className="w-4 h-4 fill-brand-500" />
            <span>{user.xp} XP</span>
          </div>
        </div>
      )}

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto custom-scrollbar">
        <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
          Main Learning Modules
        </div>

        {navItems.filter(item => (item.id === 'ai-center' ? user.role !== 'recruiter' : canAccess(user.role, item.id as NavView))).map(item => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.action) {
                  item.action();
                } else {
                  setCurrentView(item.id as any);
                }
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                isActive
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30 font-bold'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand-500'}`} />
                <span>{item.label}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {item.badge && (
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-70" />}
              </div>
            </button>
          );
        })}

        {/* Roles & Administration Section */}
        {(canAccess(user.role, 'recruiter') || canAccess(user.role, 'admin')) && (
        <div className="pt-3 px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
          Ecosystem Portals
        </div>

        )}

        {canAccess(user.role, 'recruiter') && (
        <button
          onClick={() => setCurrentView('recruiter')}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
            currentView === 'recruiter'
              ? 'bg-gradient-to-r from-accent-purple to-indigo-600 text-white shadow-md'
              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
          }`}
        >
          <div className="flex items-center gap-3">
            <UserCheck className={`w-4 h-4 ${currentView === 'recruiter' ? 'text-white' : 'text-accent-purple'}`} />
            <span>Recruiter Portal</span>
          </div>
          <span className="text-[10px] bg-accent-purple/20 text-purple-700 dark:text-purple-300 px-1.5 py-0.5 rounded font-bold">Hiring</span>
        </button>

        )}

        {canAccess(user.role, 'admin') && (
        <button
          onClick={() => setCurrentView('admin')}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
            currentView === 'admin'
              ? 'bg-gradient-to-r from-rose-600 to-red-700 text-white shadow-md'
              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
          }`}
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className={`w-4 h-4 ${currentView === 'admin' ? 'text-white' : 'text-rose-500'}`} />
            <span>Admin Master Panel</span>
          </div>
          <span className="text-[10px] bg-rose-500/20 text-rose-700 dark:text-rose-300 px-1.5 py-0.5 rounded font-bold">Super</span>
        </button>
        )}
      </nav>

      {/* Footer: current account + sign out */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-navy-950/60">
        <div className="flex items-center gap-3 p-2 rounded-xl bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 shadow-sm">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-9 h-9 rounded-xl object-cover ring-2 ring-brand-500/40"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 capitalize truncate">{user.role} • {user.learningLevel}</p>
          </div>
          <button
            onClick={logout}
            title="Sign out"
            aria-label="Sign out"
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-all"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
