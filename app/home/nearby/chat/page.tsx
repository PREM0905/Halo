"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';
import { haloEvents } from '../data';
import { Paperclip, Smile, Image as ImageIcon, BarChart3, ArrowLeft } from 'lucide-react';
<<<<<<< HEAD
import SuggestedUsers from '@/components/SuggestedUsers';
=======
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08

const reactionOptions = ['🔥', '😍', '👏', '🤝', '🎉', '💡'];

type Message = {
  id: string;
  author: string;
  authorId: string;
  avatar: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'poll';
  imageUrl?: string;
  poll?: {
    question: string;
    options: { id: string; label: string; votes: number }[];
    totalVotes: number;
    votedOptionId?: string;
  };
};

type Reaction = { id: string; emoji: string; expiresAt: number; x: number; y: number };

const sampleMessages: Message[] = [
  {
    id: 'm1',
    author: 'Anya',
    authorId: 'u1',
    avatar: 'https://i.pravatar.cc/120?img=1',
    content: "Grab a sleeve or hoodie; the alley gets chilly after midnight. I'll bring extra chopsticks",
    timestamp: '2026-01-27T21:40:00Z',
    type: 'text',
  },
  {
    id: 'm2',
    author: 'Mahira',
    authorId: 'u3',
    avatar: 'https://i.pravatar.cc/120?img=21',
    content: 'Throwing inspo pics for the vibe check! 🍜🌃',
    timestamp: '2026-01-27T21:45:00Z',
    type: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'm3',
    author: 'Ishaan',
    authorId: 'u2',
    avatar: 'https://i.pravatar.cc/120?img=12',
    content: 'When do we hit the photo booth? 😎',
    timestamp: '2026-01-27T22:10:00Z',
    type: 'text',
  },
  {
    id: 'm4',
    author: 'Anya',
    authorId: 'u1',
    avatar: 'https://i.pravatar.cc/120?img=1',
    content: 'Pick your noodle mood ↓',
    timestamp: '2026-01-27T22:30:00Z',
    type: 'poll',
    poll: {
      question: 'Broth lineup?',
      options: [
        { id: 'p1', label: 'Tonkotsu', votes: 8 },
        { id: 'p2', label: 'Shoyu', votes: 5 },
        { id: 'p3', label: 'Spicy Miso', votes: 11 },
      ],
      totalVotes: 24,
    },
  },
];

export default function HaloChatPage() {
  const { theme } = useTheme();
  const router = useRouter();
  const params = useSearchParams();
  const haloId = params.get('id');
  const event = useMemo(() => haloEvents.find(h => h.id === haloId) ?? haloEvents[0], [haloId]);

  const [messages, setMessages] = useState<Message[]>(sampleMessages);
  const [input, setInput] = useState('');
  const [showReactions, setShowReactions] = useState(false);
  const [activeReactions, setActiveReactions] = useState<Reaction[]>([]);
  const attachInputRef = useRef<HTMLInputElement | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  const appendImageMessages = (files: FileList) => {
    const newMsgs: Message[] = [];
    Array.from(files).forEach(file => {
      if (!file.type.startsWith('image/')) return;
      const url = URL.createObjectURL(file);
      newMsgs.push({
        id: Math.random().toString(36).slice(2),
        author: 'You',
        authorId: 'me',
        avatar: 'https://i.pravatar.cc/120?img=5',
        content: file.name,
        timestamp: new Date().toISOString(),
        type: 'image',
        imageUrl: url,
      });
    });
    if (newMsgs.length) setMessages(prev => [...prev, ...newMsgs]);
  };

  const appendFileNotices = (files: FileList) => {
    const newMsgs: Message[] = [];
    Array.from(files).forEach(file => {
      if (file.type.startsWith('image/')) return; // images handled separately
      newMsgs.push({
        id: Math.random().toString(36).slice(2),
        author: 'You',
        authorId: 'me',
        avatar: 'https://i.pravatar.cc/120?img=5',
        content: `Attached file: ${file.name}`,
        timestamp: new Date().toISOString(),
        type: 'text',
      });
    });
    if (newMsgs.length) setMessages(prev => [...prev, ...newMsgs]);
  };

  if (!event) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-semibold">Halo not found</p>
<<<<<<< HEAD
          <button onClick={() => router.push('/orbits')} className="mt-4 px-4 py-2 rounded-xl border">Back to orbit</button>
=======
          <button onClick={() => router.push('/home/nearby')} className="mt-4 px-4 py-2 rounded-xl border">Back to orbit</button>
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
        </div>
      </main>
    );
  }

  const isDark = theme === 'dark';

  const handleSend = () => {
    if (!input.trim()) return;
    const msg: Message = {
      id: Math.random().toString(36).slice(2),
      author: 'You',
      authorId: 'me',
      avatar: 'https://i.pravatar.cc/120?img=5',
      content: input,
      timestamp: new Date().toISOString(),
      type: 'text',
    };
    setMessages(prev => [...prev, msg]);
    setInput('');
  };

  const handleReaction = (emoji: string) => {
    const id = Math.random().toString(36).slice(2);
    const now = Date.now();
    const reaction: Reaction = {
      id,
      emoji,
      expiresAt: now + 3500,
      x: 40 + Math.random() * 40,
      y: 20 + Math.random() * 40,
    };
    setActiveReactions(prev => [...prev, reaction]);
    setTimeout(() => {
      setActiveReactions(prev => prev.filter(r => r.id !== id));
    }, 3600);
    setShowReactions(false);
  };

  const handleVote = (messageId: string, optionId: string) => {
    setMessages(prev =>
      prev.map(msg => {
        if (msg.id !== messageId || msg.type !== 'poll' || !msg.poll) return msg;
        const alreadyVoted = msg.poll.votedOptionId;
        const updatedOptions = msg.poll.options.map(opt => (
          opt.id === optionId
            ? { ...opt, votes: opt.votes + (alreadyVoted === optionId ? 0 : 1) }
            : opt
        ));
        return {
          ...msg,
          poll: {
            ...msg.poll,
            options: updatedOptions,
            totalVotes: alreadyVoted ? msg.poll.totalVotes : msg.poll.totalVotes + 1,
            votedOptionId: optionId,
          },
        };
      })
    );
  };

  return (
<<<<<<< HEAD
    <main className={`min-h-screen flex ${isDark ? 'bg-black text-white' : theme === 'light' ? 'bg-white text-black' : ''}`}>
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between px-6 py-4 border-b border-white/5">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push('/orbits')} className="p-2 rounded-full border border-white/20">
=======
    <main className={`min-h-screen flex flex-col ${isDark ? 'bg-black text-white' : theme === 'light' ? 'bg-white text-black' : ''}`}>
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/5">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push('/home/nearby')} className="p-2 rounded-full border border-white/20">
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="text-lg font-semibold">{event.name}</div>
            <button
              onClick={() => alert(`${event.name} — ${event.date} ${event.time} @ ${event.location}\nHosted by ${event.host}\n${event.description}`)}
              className="text-sm opacity-70 underline-offset-4 hover:underline"
            >
              View details
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {event.members.map(m => (
            <div key={m.id} className="relative group">
              <img src={m.avatar} alt={m.name} className="w-9 h-9 rounded-full border border-white/10" />
              <span className={`absolute -bottom-1 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-black ${m.status === 'online' ? 'bg-green-400' : m.status === 'away' ? 'bg-yellow-300' : 'bg-gray-500'}`} />
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md text-xs whitespace-nowrap shadow bg-black/80 text-white opacity-0 group-hover:opacity-100 pointer-events-none">
                {m.name}
              </span>
            </div>
          ))}
        </div>
      </header>

      <section className="flex-1 overflow-hidden">
        <div className="h-full max-w-4xl mx-auto px-6 py-6 flex flex-col gap-6">
          <div className="space-y-6 overflow-y-auto pr-2" style={{ maxHeight: 'calc(100vh - 220px)' }}>
            {messages.map(msg => (
              <div key={msg.id} className="flex items-start gap-3">
                <img src={msg.avatar} alt={msg.author} className="w-12 h-12 rounded-full border border-white/10" />
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold">{msg.author}</span>
                    <span className="text-xs opacity-60">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  {msg.type === 'text' && (
                    <p className="mt-2 leading-relaxed opacity-90">{msg.content}</p>
                  )}
                  {msg.type === 'image' && msg.imageUrl && (
                    <figure className="mt-3">
                      <img src={msg.imageUrl} alt="Shared" className="rounded-2xl w-full max-w-md object-cover" />
                      <figcaption className="mt-1 text-xs opacity-60">Shared by {msg.author}</figcaption>
                    </figure>
                  )}
                  {msg.type === 'poll' && msg.poll && (
                    <div className="mt-3 rounded-2xl border border-white/10 p-4 bg-white/5">
                      <p className="font-semibold mb-3">{msg.poll.question}</p>
                      <div className="space-y-2">
                        {msg.poll.options.map(opt => {
                          const isVoted = msg.poll?.votedOptionId === opt.id;
                          const percent = Math.round((opt.votes / msg.poll!.totalVotes) * 100);
                          return (
                            <button
                              key={opt.id}
                              onClick={() => handleVote(msg.id, opt.id)}
                              className={`w-full text-left px-3 py-2 rounded-xl border transition ${isVoted ? 'bg-orange-500/20 border-orange-400 text-orange-200' : 'border-white/10 hover:border-white/30'}`}
                            >
                              <div className="flex items-center justify-between">
                                <span>{opt.label}</span>
                                <span className="text-sm opacity-70">{percent}%</span>
                              </div>
                              <div className="mt-2 h-[6px] rounded-full bg-white/10">
                                <div className="h-full rounded-full bg-orange-400" style={{ width: `${percent}%` }} />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      <div className="mt-3 text-xs opacity-60">{msg.poll.totalVotes} votes</div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Reaction layer */}
          <div className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 z-0">
            {activeReactions.map(r => (
              <div
                key={r.id}
                className="pointer-events-none absolute text-4xl animate-bounce"
                style={{ left: `${r.x}%`, top: `${r.y}%` }}
              >
                {r.emoji}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className={`relative z-10 border-t ${isDark ? 'border-white/10 bg-black/60' : 'border-black/10 bg-white/80'} backdrop-blur` }>
        <div className="max-w-4xl mx-auto px-6 py-4 flex flex-col gap-3">
          <div className="flex gap-3 justify-between">
            <button
              onClick={() => alert(`${event.name} — ${event.date} ${event.time} @ ${event.location}\nHosted by ${event.host}\n${event.description}`)}
              className="text-sm font-medium underline-offset-4 hover:underline opacity-70"
            >
              {event.date} • {event.time} • {event.location}
            </button>
            <div className="flex gap-2">
              <button className="px-3 py-1 rounded-full border border-white/20 text-xs">Members {event.members.length}</button>
            </div>
          </div>

          <div className={`relative z-10 flex items-center gap-3 rounded-2xl border px-4 py-2 ${isDark ? 'border-white/15 bg-white/5' : 'border-black/10 bg-black/5'}`}>
            <input
              ref={attachInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files) {
                  appendFileNotices(e.target.files);
                  appendImageMessages(e.target.files);
                  e.currentTarget.value = '';
                }
              }}
            />
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files) {
                  appendImageMessages(e.target.files);
                  e.currentTarget.value = '';
                }
              }}
            />
            <button
              className="p-2 rounded-full hover:bg-white/10 transition pointer-events-auto"
              onClick={() => attachInputRef.current?.click()}
              aria-label="Attach files"
            >
              <Paperclip size={18} />
            </button>
            <button
              className="p-2 rounded-full hover:bg-white/10 transition pointer-events-auto"
              onClick={() => imageInputRef.current?.click()}
              aria-label="Attach image"
            >
              <ImageIcon size={18} />
            </button>
            <button
              className="p-2 rounded-full hover:bg-white/10 transition pointer-events-auto"
              onClick={() => setShowReactions(p => !p)}
            >
              <Smile size={18} />
            </button>
            <button
              className="p-2 rounded-full hover:bg-white/10 transition pointer-events-auto"
              onClick={() => alert('Open poll composer')}
              aria-label="Create poll"
            >
              <BarChart3 size={18} />
            </button>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Drop a message..."
              className="flex-1 bg-transparent focus:outline-none text-sm"
            />
            <button
              onClick={handleSend}
              className={`px-3 py-1 rounded-full font-semibold ${isDark ? 'bg-white text-black' : 'bg-black text-white'}`}
            >
              Send
            </button>
          </div>

          {showReactions && (
            <div className={`flex gap-2 rounded-2xl p-2 border ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-white'}`}>
              {reactionOptions.map(emoji => (
                <button
                  key={emoji}
                  className="text-2xl px-2"
                  onClick={() => handleReaction(emoji)}
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>
      </footer>
<<<<<<< HEAD
      </div>

      {/* Sidebar with Suggested Users */}
      <div className={`w-80 border-l overflow-y-auto ${isDark ? 'bg-black border-white/10' : 'bg-white border-gray-200'}`}>
        <div className="p-4">
          <SuggestedUsers circleId={haloId || undefined} />
        </div>
      </div>
=======
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
    </main>
  );
}
