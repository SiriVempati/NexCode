import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  Search,
  Sparkles,
  Flame,
  Zap,
  Coins,
  Bell,
  Sun,
  Moon,
  LogOut,
  X,
  ChevronDown,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { searchQuery, setSearchQuery, setIsAIAssistantOpen, setAiAssistantTab, setCurrentView } = useApp();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-navy-900/90 backdrop-blur sticky top-0 z-20 px-6 flex items-center justify-between gap-4 transition-colors">
      {/* Global Unified Smart Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search Python, DSA, Mock Interview, TCS, Amazon..."
          className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl pl-10 pr-9 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Right Controls: Stats, Theme Toggle, Role Switcher, Auth Trigger */}
      <div className="flex items-center gap-2.5">
        {/* Streak Flame (Students) */}
        {user.role === 'student' && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 font-semibold text-xs shadow-sm">
            <Flame className="w-4 h-4 fill-amber-500 animate-bounce" />
            <span>{user.streakCount}d Streak</span>
          </div>
        )}

        {/* XP Points */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-500/10 border border-brand-500/30 text-brand-600 dark:text-brand-400 font-bold text-xs shadow-sm">
          <Zap className="w-4 h-4 fill-brand-500" />
          <span>{user.xp} XP</span>
        </div>

        {/* AI Tutor Assistant Shortcut */}
        <button
          onClick={() => {
            setIsAIAssistantOpen(true);
            setAiAssistantTab('tutor');
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-accent-purple to-brand-600 text-white font-semibold text-xs shadow-md shadow-brand-500/20 hover:scale-105 active:scale-95 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
          <span>AI Tutor</span>
        </button>

        {/* Light / Dark Mode Toggle (Prompt Requirement) */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme mode"
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-700" />
          )}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-1.5 right-1.5" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-4 z-50 text-slate-900 dark:text-white">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold">Notifications</span>
                <span className="text-[10px] text-brand-600 dark:text-brand-400 font-medium">3 unread</span>
              </div>
              <div className="mt-2 space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/50">
                  <p className="font-semibold">🔥 Streak Kept Alive!</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">+25 XP awarded for maintaining daily momentum.</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/50">
                  <p className="font-semibold">🏢 Real-Time Mock Interview Ready</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Proctored session available in Mock Interview Studio.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Role & Account Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-brand-500 text-xs font-medium text-slate-800 dark:text-slate-200 transition-all"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-5 h-5 rounded-full object-cover ring-1 ring-brand-500/50"
            />
            <span className="capitalize hidden md:inline">{user.role}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-2 z-50 animate-fadeIn">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
              </div>

              <div className="px-3 py-2 text-[11px] text-slate-500 dark:text-slate-400">
                Signed in as <span className="font-bold capitalize text-slate-800 dark:text-slate-200">{user.role}</span>
                {user.company ? <span> · {user.company}</span> : null}
              </div>

              <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    setShowRoleMenu(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition-all"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
