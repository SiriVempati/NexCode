import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { landingView } from '../../services/access';
import { UserRole } from '../../types';
import {
  Mail,
  Lock,
  Eye,
  User as UserIcon,
  GraduationCap,
  UserCheck,
  Shield,
  BookOpen,
  Users,
  AlertCircle,
  ArrowRight,
  Code2,
  Gamepad2,
  Trophy,
  Sparkles,
} from 'lucide-react';

const PORTALS: { role: UserRole; label: string; icon: any; tint: string; blurb: string; demoEmail: string }[] = [
  { role: 'student', label: 'Student', icon: GraduationCap, tint: 'from-sky-500 to-blue-600', blurb: 'Learn, practice, compete and get hired.', demoEmail: 'student@nexcode.ai' },
  { role: 'recruiter', label: 'Recruiter', icon: UserCheck, tint: 'from-violet-500 to-purple-600', blurb: 'Find talent and verify Skill Passports.', demoEmail: 'recruiter@nexcode.ai' },
  { role: 'admin', label: 'Admin', icon: Shield, tint: 'from-rose-500 to-red-600', blurb: 'Platform governance, users and audit logs.', demoEmail: 'admin@nexcode.ai' },
  { role: 'instructor', label: 'Instructor', icon: BookOpen, tint: 'from-amber-500 to-orange-600', blurb: 'Publish courses and review assessments.', demoEmail: 'instructor@nexcode.ai' },
  { role: 'mentor', label: 'Mentor', icon: Users, tint: 'from-emerald-500 to-teal-600', blurb: 'Guide students and coach interviews.', demoEmail: 'mentor@nexcode.ai' },
];

const SELF_SIGNUP_ROLES: UserRole[] = ['student', 'recruiter', 'instructor', 'mentor'];

const inputCls =
  'w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-3.5 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/60 focus:border-brand-500 transition-all';

export const LoginPage: React.FC = () => {
  const { login, register } = useAuth();
  const { setCurrentView } = useApp();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<UserRole>('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const portal = PORTALS.find(p => p.role === role) || PORTALS[0];
  const PortalIcon = portal.icon;

  const switchMode = (m: 'login' | 'register') => {
    setMode(m);
    setError('');
    if (m === 'register' && !SELF_SIGNUP_ROLES.includes(role)) setRole('student');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'login') {
      const res = login(email, password, role);
      if (!res.ok) return setError(res.error || 'Could not sign in.');
      setCurrentView(landingView(res.user!.role));
      return;
    }

    if (!name.trim() || !email.trim() || !password) return setError('Please fill in every field.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Enter a valid email address.');
    if (password.length < 6) return setError('Use a password with at least 6 characters.');
    const res = register({ name, email, password, role });
    if (!res.ok) return setError(res.error || 'Could not create the account.');
    setCurrentView(landingView(res.user!.role));
  };

  const fillDemo = (p: (typeof PORTALS)[number]) => {
    setMode('login');
    setRole(p.role);
    setEmail(p.demoEmail);
    setPassword('password123');
    setError('');
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100">
      {/* Brand panel */}
      <div className="hidden lg:flex relative overflow-hidden flex-col justify-between p-12 bg-gradient-to-br from-navy-950 via-brand-950 to-purple-950">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-brand-500/20 blur-3xl animate-float" />
        <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-accent-purple/20 blur-3xl animate-float-slow" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 via-accent-purple to-brand-400 flex items-center justify-center text-white text-xl shadow-lg shadow-brand-500/30">⚡</div>
          <div>
            <h1 className="text-lg font-extrabold text-white tracking-tight">NexCode</h1>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-300">Zero to Industry Ready</p>
          </div>
        </div>

        <div className="relative z-10 space-y-8">
          <div className="space-y-3">
            <h2 className="text-4xl font-extrabold text-white leading-tight">
              Learn. Practice. Compete.<br />
              <span className="bg-gradient-to-r from-brand-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">Get hired.</span>
            </h2>
            <p className="text-slate-300 max-w-md text-sm leading-relaxed">
              Sign in to continue your roadmap, take on the Coding Arena, play in the Game Zone and keep your streak alive.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 max-w-md">
            {[
              { icon: Code2, title: 'Coding Arena', text: '170+ problems per language, now with 44 hard ones.' },
              { icon: Gamepad2, title: 'Game Zone', text: 'Seven arcade modes: bug hunts, memory match, code typer and more.' },
              { icon: Trophy, title: 'Verified Skill Passport', text: 'Certificates recruiters can check in one click.' },
            ].map(f => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-brand-300" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{f.title}</p>
                    <p className="text-xs text-slate-300">{f.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="relative z-10 text-[11px] text-slate-400">Every role (student, recruiter, admin, instructor, mentor) signs in here first.</p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-6 animate-fadeIn">
          <div className="lg:hidden flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 via-accent-purple to-brand-400 flex items-center justify-center text-white text-lg">⚡</div>
            <h1 className="text-base font-extrabold">NexCode</h1>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {mode === 'login' ? 'Choose your portal, then sign in.' : 'Pick the account type that fits you.'}
            </p>
          </div>

          {/* Portal selector */}
          <div className="grid grid-cols-5 gap-1.5">
            {PORTALS.filter(p => mode === 'login' || SELF_SIGNUP_ROLES.includes(p.role)).map(p => {
              const Icon = p.icon;
              const active = p.role === role;
              return (
                <button
                  key={p.role}
                  type="button"
                  onClick={() => { setRole(p.role); setError(''); }}
                  className={`flex flex-col items-center gap-1 py-2.5 rounded-xl border text-[11px] font-semibold transition-all ${
                    active
                      ? `bg-gradient-to-br ${p.tint} text-white border-transparent shadow-lg scale-[1.03]`
                      : 'bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-brand-500'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <PortalIcon className="w-3.5 h-3.5" />
            <span>{portal.blurb}</span>
          </div>

          {error && (
            <div role="alert" className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {mode === 'register' && (
              <div>
                <label htmlFor="sv-name" className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">Full name</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input id="sv-name" type="text" autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Maya Lin" className={inputCls} />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="sv-email" className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input id="sv-email" type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} placeholder={portal.demoEmail} className={inputCls} />
              </div>
            </div>

            <div>
              <label htmlFor="sv-password" className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="sv-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`${inputCls} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md hover:text-brand-500 ${showPassword ? 'text-brand-500' : 'text-slate-400'}`}
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className={`w-full py-3 rounded-xl bg-gradient-to-r ${portal.tint} text-white font-bold text-sm shadow-lg hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2`}
            >
              <span>{mode === 'login' ? `Sign in as ${portal.label}` : `Create ${portal.label} account`}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            {mode === 'login' ? (
              <>New here?{' '}
                <button type="button" onClick={() => switchMode('register')} className="text-brand-600 dark:text-brand-400 font-bold hover:underline">Create an account</button>
              </>
            ) : (
              <>Already registered?{' '}
                <button type="button" onClick={() => switchMode('login')} className="text-brand-600 dark:text-brand-400 font-bold hover:underline">Sign in</button>
              </>
            )}
          </p>

          {mode === 'login' && (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-4 space-y-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Demo accounts (click to fill the form)</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PORTALS.map(p => {
                  const Icon = p.icon;
                  return (
                    <button
                      key={p.role}
                      type="button"
                      onClick={() => fillDemo(p)}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-brand-500 transition-all"
                    >
                      <Icon className="w-3 h-3" />
                      <span>{p.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Password for all demo accounts: <code className="font-mono text-slate-700 dark:text-slate-200">password123</code>. You still press Sign in.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
