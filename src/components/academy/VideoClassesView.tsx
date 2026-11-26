import React, { useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

import {
  VIDEO_CLASSES,
  VIDEO_CATEGORIES,
} from './videoClassesData';

import type { VideoClass } from './videoClassesData';

import { Play, CheckCircle2, ExternalLink, X, Search, Zap } from 'lucide-react';
const WATCH_XP = 15;
const key = (uid: string) => `nexcode_video_watched_${uid}`;

const loadWatched = (uid: string): Record<string, boolean> => {
  try { return JSON.parse(localStorage.getItem(key(uid)) || '{}'); } catch { return {}; }
};

const ytSearch = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const VideoClasses: React.FC<{ searchQuery?: string }> = ({ searchQuery = '' }) => {
  const { user, addXP } = useAuth();
  const [cat, setCat] = useState<string>('all');
  const [level, setLevel] = useState<string>('all');
  const [local, setLocal] = useState('');
  const [playing, setPlaying] = useState<VideoClass | null>(null);
  const [watched, setWatched] = useState<Record<string, boolean>>(() => loadWatched(user.id));

  const term = (local || searchQuery).toLowerCase();
  const list = useMemo(() => VIDEO_CLASSES.filter(v =>
    (cat === 'all' || v.category === cat) &&
    (level === 'all' || v.level === level) &&
    (!term || v.title.toLowerCase().includes(term) || v.topics.some(t => t.toLowerCase().includes(term)))
  ), [cat, level, term]);

  const markWatched = (v: VideoClass) => {
    if (watched[v.id]) return;
    const next = { ...watched, [v.id]: true };
    setWatched(next);
    try { localStorage.setItem(key(user.id), JSON.stringify(next)); } catch { /* storage unavailable */ }
    addXP(WATCH_XP, `Video class: ${v.title}`);
  };

  const watchedCount = VIDEO_CLASSES.filter(v => watched[v.id]).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
          {VIDEO_CATEGORIES.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${cat === c.id ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30' : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              <span>{c.icon}</span><span>{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-slate-600 dark:text-slate-400 font-semibold">Level:</span>
          {['all', 'Beginner', 'Intermediate', 'Advanced'].map(l => (
            <button key={l} onClick={() => setLevel(l)} className={`px-3 py-1 rounded-lg border transition-all ${level === l ? 'bg-slate-800 dark:bg-slate-700 text-white border-slate-700 font-bold' : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800'}`}>
              {l === 'all' ? 'All Levels' : l}
            </button>
          ))}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input value={local} onChange={e => setLocal(e.target.value)} placeholder="Search video classes..." className="bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none w-52" />
          </div>
        </div>
        <div className="text-slate-600 dark:text-slate-400">
          <strong className="text-slate-900 dark:text-white">{watchedCount}</strong> of {VIDEO_CLASSES.length} classes watched · +{WATCH_XP} XP each
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map(v => {
          const done = !!watched[v.id];
          const cover = VIDEO_CATEGORIES.find(c => c.id === v.category)?.icon ?? '🎬';
          return (
            <div key={v.id} className="rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 overflow-hidden flex flex-col transition-all hover:shadow-xl">
              <button onClick={() => (v.youtubeId ? setPlaying(v) : window.open(ytSearch(v.query), '_blank', 'noopener'))} className="relative h-36 bg-gradient-to-br from-slate-800 via-navy-900 to-brand-950 flex items-center justify-center group">
                <span className="absolute top-3 left-3 text-3xl opacity-60">{cover}</span>
                <span className="w-14 h-14 rounded-full bg-white/90 group-hover:scale-110 transition-transform flex items-center justify-center shadow-xl">
                  {v.youtubeId ? <Play className="w-6 h-6 text-slate-900 ml-0.5" /> : <ExternalLink className="w-5 h-5 text-slate-900" />}
                </span>
                {done && <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-white flex items-center gap-1"><CheckCircle2 className="w-3 h-3" />Watched</span>}
              </button>
              <div className="p-5 flex-1 flex flex-col gap-3">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">{v.title}</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{v.channel} · {v.level}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {v.topics.map(t => <span key={t} className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700">{t}</span>)}
                </div>
                <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                  {v.youtubeId ? (
                    <button onClick={() => setPlaying(v)} className="flex-1 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center justify-center gap-1.5"><Play className="w-3.5 h-3.5" />Watch class</button>
                  ) : (
                    <a href={ytSearch(v.query)} target="_blank" rel="noopener noreferrer" className="flex-1 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center justify-center gap-1.5"><ExternalLink className="w-3.5 h-3.5" />Find classes</a>
                  )}
                  <button onClick={() => markWatched(v)} disabled={done} className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1 ${done ? 'border-emerald-500/40 text-emerald-500' : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-500'}`}>
                    {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Zap className="w-3.5 h-3.5" />}{done ? 'Done' : 'Mark done'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {list.length === 0 && <p className="col-span-full text-center text-sm text-slate-500 py-10">No video classes match your filters.</p>}
      </div>

      {playing && playing.youtubeId && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setPlaying(null)}>
          <div className="w-full max-w-4xl rounded-2xl bg-navy-900 border border-slate-700 overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800">
              <div>
                <p className="text-sm font-bold text-white">{playing.title}</p>
                <p className="text-[11px] text-slate-400">{playing.channel}</p>
              </div>
              <button onClick={() => setPlaying(null)} className="p-2 rounded-lg hover:bg-slate-800 text-slate-300" aria-label="Close player"><X className="w-4 h-4" /></button>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                title={playing.title}
                src={`https://www.youtube-nocookie.com/embed/${playing.youtubeId}?rel=0`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-xs">
              <a href={`https://www.youtube.com/watch?v=${playing.youtubeId}`} target="_blank" rel="noopener noreferrer" className="text-brand-400 hover:text-brand-300 flex items-center gap-1 font-semibold"><ExternalLink className="w-3.5 h-3.5" />Open on YouTube</a>
              <a href={ytSearch(playing.query)} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-200">Video unavailable? Find similar classes</a>
              <button onClick={() => markWatched(playing)} disabled={!!watched[playing.id]} className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />{watched[playing.id] ? 'Watched' : `Mark as watched (+${WATCH_XP} XP)`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
