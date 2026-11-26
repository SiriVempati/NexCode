import React, { useState } from 'react';
import { INITIAL_COMMUNITY_POSTS } from '../../services/mockData';
import { CommunityPost } from '../../types';
import { useAuth } from '../../context/AuthContext';
import {
  Users,
  MessageSquare,
  ThumbsUp,
  Share2,
  CheckCircle2,
  Plus,
  Code2,
  Radio,
  Sparkles,
} from 'lucide-react';

export const CommunityHub: React.FC = () => {
  const { user, addXP } = useAuth();

  const [posts, setPosts] = useState<CommunityPost[]>(INITIAL_COMMUNITY_POSTS);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCode, setNewPostCode] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);

  // Active virtual study rooms
  const studyRooms = [
    { id: 'room-1', name: 'DSA & LeetCode Grinders', activeUsers: 24, topic: 'Graph BFS & DFS algorithms' },
    { id: 'room-2', name: 'Full-Stack React & Node Builders', activeUsers: 18, topic: 'Next.js App Router & Server Actions' },
    { id: 'room-3', name: 'TCS & Infosys Placement Prep', activeUsers: 35, topic: 'Aptitude & Speed Math practice' },
  ];

  const handleUpvote = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id !== postId) return p;
        const hasUpvoted = p.hasUserUpvoted;
        return {
          ...p,
          hasUserUpvoted: !hasUpvoted,
          upvotes: hasUpvoted ? p.upvotes - 1 : p.upvotes + 1
        };
      })
    );
  };

  const handleCreatePost = () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      authorName: user.name,
      authorRole: `${user.role} (${user.learningLevel})`,
      authorAvatar: user.avatar,
      category: 'Discussion',
      title: newPostTitle,
      content: newPostContent,
      codeSnippet: newPostCode ? newPostCode : undefined,
      tags: ['Discussion', 'NexCode'],
      upvotes: 1,
      hasUserUpvoted: true,
      comments: [],
      timestamp: 'Just now'
    };

    setPosts([newPost, ...posts]);
    setNewPostTitle('');
    setNewPostContent('');
    setNewPostCode('');
    setShowNewModal(false);
    addXP(25, 'Contributed to Community');
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-slate-900 to-brand-950 border border-slate-800 p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30">
              <Users className="w-4 h-4 text-brand-400" />
              <span>Community & Peer Collaboration</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Learn Together, <span className="text-brand-400">Grow Together</span>
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Ask technical questions, share interview experiences, join live virtual study rooms, and review peer code solutions.
            </p>
          </div>

          <button
            onClick={() => setShowNewModal(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-lg shadow-brand-500/20 transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Ask a Doubt / Post</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Posts Feed, Right Live Study Rooms */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Discussions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Category Filter Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
            {['All', 'Doubt', 'Discussion', 'Project', 'Career'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl border font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-brand-600 border-brand-500 text-white'
                    : 'bg-navy-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Posts List */}
          <div className="space-y-4">
            {posts
              .filter(p => activeCategory === 'All' || p.category === activeCategory)
              .map(post => (
                <div
                  key={post.id}
                  className="rounded-2xl bg-navy-900 border border-slate-800 p-6 space-y-4 shadow-xl hover:border-slate-700 transition-all"
                >
                  {/* Author Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.authorAvatar}
                        alt={post.authorName}
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-700"
                      />
                      <div>
                        <p className="text-xs font-bold text-white">{post.authorName}</p>
                        <p className="text-[10px] text-slate-400 capitalize">{post.authorRole} • {post.timestamp}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
                      {post.category}
                    </span>
                  </div>

                  {/* Title & Content */}
                  <h3 className="font-bold text-white text-base leading-snug">{post.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{post.content}</p>

                  {/* Code Snippet if present */}
                  {post.codeSnippet && (
                    <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-brand-300 overflow-x-auto">
                      <pre><code>{post.codeSnippet}</code></pre>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map(t => (
                      <span key={t} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                        #{t}
                      </span>
                    ))}
                  </div>

                  {/* Verified Solution Comment if exists */}
                  {post.comments.some(c => c.isSolution) && (
                    <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-800/40 space-y-2">
                      <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Verified Solution by {post.comments[0].authorName}:
                      </span>
                      <p className="text-xs text-emerald-200">{post.comments[0].content}</p>
                    </div>
                  )}

                  {/* Actions Footer */}
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <button
                      onClick={() => handleUpvote(post.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all ${
                        post.hasUserUpvoted
                          ? 'bg-brand-600/20 border-brand-500 text-brand-400 font-bold'
                          : 'bg-slate-800/60 border-slate-700 hover:text-white'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{post.upvotes} Upvotes</span>
                    </button>

                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5" />
                        {post.comments.length} Answers
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Right 1 Col: Live Virtual Study Rooms */}
        <div className="space-y-6">
          <div className="rounded-2xl bg-navy-900 border border-slate-800 p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-rose-500 animate-pulse" />
              <h2 className="text-sm font-bold text-white">Live Virtual Study Rooms</h2>
            </div>
            <p className="text-xs text-slate-400">
              Join focused audio/coding rooms with peers preparing for similar goals.
            </p>

            <div className="space-y-3 pt-1">
              {studyRooms.map(room => (
                <div key={room.id} className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-white text-xs">{room.name}</h4>
                    <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      {room.activeUsers} Active
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">Focus: {room.topic}</p>
                  <button
                    onClick={() => alert(`Joined ${room.name}. Microphone connected.`)}
                    className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-semibold"
                  >
                    Join Room
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* New Post Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="max-w-lg w-full rounded-2xl bg-navy-900 border border-slate-800 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base">Ask a Doubt or Start a Discussion</h3>
              <button onClick={() => setShowNewModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Title:</label>
                <input
                  type="text"
                  value={newPostTitle}
                  onChange={e => setNewPostTitle(e.target.value)}
                  placeholder="e.g. How does Redis expire keys in the background?"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-slate-400 font-semibold block mb-1">Details & Problem Description:</label>
                <textarea
                  value={newPostContent}
                  onChange={e => setNewPostContent(e.target.value)}
                  placeholder="Explain what you are trying to solve or discuss..."
                  rows={4}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-slate-400 font-semibold block mb-1">Code Snippet (Optional):</label>
                <textarea
                  value={newPostCode}
                  onChange={e => setNewPostCode(e.target.value)}
                  placeholder="Paste code snippet here..."
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-brand-300 focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                onClick={() => setShowNewModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleCreatePost}
                className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow"
              >
                Publish Post (+25 XP)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
