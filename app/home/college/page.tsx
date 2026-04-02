"use client";

import { useMemo, useState, useEffect } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Search, MapPin, Calendar, Clock, Users, X } from 'lucide-react';
import { useJoinedHaloContext } from '../JoinedHaloProvider';
import type { HaloEvent, HaloType } from '../nearby/data';

// Filter halo events to college/workplace-relevant ones
const collegeNearby: HaloEvent[] = [
  {
    id: 'h2',
    name: 'Campus Hack',
    type: 'Tech',
    angleDeg: 0,
    radiusPct: 0.85,
    date: '2026-02-01',
    time: '14:00',
    location: 'Innovation Lab, Block C',
    host: 'Maya Singh',
    description: 'Rapid prototyping, API roulette, and pizza-fuelled focus. Bring your favourite framework — or a wild idea.',
    members: [
      { id: 'u5', name: 'Maya', avatar: 'https://i.pravatar.cc/120?img=30', status: 'online', role: 'Host' },
      { id: 'u6', name: 'Karan', avatar: 'https://i.pravatar.cc/120?img=9', status: 'online' },
      { id: 'u7', name: 'Riya', avatar: 'https://i.pravatar.cc/120?img=32', status: 'away' },
      { id: 'u8', name: 'Zell', avatar: 'https://i.pravatar.cc/120?img=24', status: 'offline' },
    ],
  },
  {
    id: 'h4',
    name: 'Byte & Brew',
    type: 'Tech',
    angleDeg: 60,
    radiusPct: 0.85,
    date: '2026-02-04',
    time: '10:30',
    location: 'Third Wave Roasters, Sector 15',
    host: 'Noah Patel',
    description: 'Morning drop-in standup: founders, product folks, devs. Espresso on the house, demos welcome.',
    members: [
      { id: 'u13', name: 'Noah', avatar: 'https://i.pravatar.cc/120?img=47', status: 'online', role: 'Host' },
      { id: 'u14', name: 'Priya', avatar: 'https://i.pravatar.cc/120?img=16', status: 'online' },
      { id: 'u15', name: 'Tara', avatar: 'https://i.pravatar.cc/120?img=49', status: 'away' },
      { id: 'u16', name: 'Jonas', avatar: 'https://i.pravatar.cc/120?img=6', status: 'offline' },
    ],
  },
  {
    id: 'h7',
    name: 'AI Art Jam',
    type: 'Tech',
    angleDeg: 120,
    radiusPct: 0.85,
    date: '2026-02-05',
    time: '16:30',
    location: 'Creative Studio, Block A',
    host: 'Sofia Reyes',
    description: 'Generative art showdown: prompts, models, and wild outputs. No coding required — just imagination.',
    members: [
      { id: 'u25', name: 'Sofia', avatar: 'https://i.pravatar.cc/120?img=23', status: 'online', role: 'Host' },
      { id: 'u26', name: 'Kai', avatar: 'https://i.pravatar.cc/120?img=25', status: 'online' },
      { id: 'u27', name: 'Mira', avatar: 'https://i.pravatar.cc/120?img=26', status: 'away' },
      { id: 'u28', name: 'Finn', avatar: 'https://i.pravatar.cc/120?img=27', status: 'offline' },
    ],
  },
  {
    id: 'h10',
    name: 'Blockchain Basics',
    type: 'Tech',
    angleDeg: 180,
    radiusPct: 0.85,
    date: '2026-02-08',
    time: '13:00',
    location: 'Tech Hub, Sector 3',
    host: 'Carlos Mendez',
    description: 'From wallets to dApps: a gentle intro to web3. No prior knowledge needed — just curiosity.',
    members: [
      { id: 'u37', name: 'Carlos', avatar: 'https://i.pravatar.cc/120?img=39', status: 'online', role: 'Host' },
      { id: 'u38', name: 'Tia', avatar: 'https://i.pravatar.cc/120?img=40', status: 'online' },
      { id: 'u39', name: 'Raj', avatar: 'https://i.pravatar.cc/120?img=41', status: 'away' },
      { id: 'u40', name: 'Eva', avatar: 'https://i.pravatar.cc/120?img=42', status: 'offline' },
    ],
  },
];

const collegePrev: (HaloEvent & { joinedAt: string })[] = [
  {
    id: 'p1',
    name: 'Hack Night',
    type: 'Tech',
    angleDeg: 0,
    radiusPct: 0.5,
    date: '2025-11-01',
    time: '18:00',
    location: 'Innovation Lab, Block C',
    host: 'Maya Singh',
    description: 'Late-night coding, pizza, and breakthroughs.',
    joinedAt: '2025-11-01',
    members: [
      { id: 'u5', name: 'Maya', avatar: 'https://i.pravatar.cc/120?img=30', status: 'online', role: 'Host' },
      { id: 'u6', name: 'Karan', avatar: 'https://i.pravatar.cc/120?img=9', status: 'online' },
    ],
  },
  {
    id: 'p2',
    name: 'Dosa Run',
    type: 'Food',
    angleDeg: 0,
    radiusPct: 0.5,
    date: '2025-10-12',
    time: '08:00',
    location: 'Cafeteria, Block B',
    host: 'Chef Rao',
    description: 'Early morning breakfast run with the team.',
    joinedAt: '2025-10-12',
    members: [
      { id: 'u7', name: 'Riya', avatar: 'https://i.pravatar.cc/120?img=32', status: 'online', role: 'Host' },
      { id: 'u8', name: 'Zell', avatar: 'https://i.pravatar.cc/120?img=24', status: 'online' },
    ],
  },
  {
    id: 'p3',
    name: 'Design Sprint',
    type: 'Non-Tech',
    angleDeg: 0,
    radiusPct: 0.5,
    date: '2025-09-05',
    time: '14:00',
    location: 'Design Studio, Block A',
    host: 'Lina Chen',
    description: 'One-week sprint to redesign the campus app.',
    joinedAt: '2025-09-05',
    members: [
      { id: 'u17', name: 'Lina', avatar: 'https://i.pravatar.cc/120?img=2', status: 'online', role: 'Host' },
      { id: 'u18', name: 'Ethan', avatar: 'https://i.pravatar.cc/120?img=8', status: 'away' },
    ],
  },
];

export default function CollegeWorkplacePage() {
  const { theme } = useTheme();
  const router = useRouter();
  const { joined, join, isJoined } = useJoinedHaloContext();
  const [submitted, setSubmitted] = useState(false);
  const [tab, setTab] = useState<'Nearby' | 'Previous'>('Nearby');
  const [filter, setFilter] = useState<'All' | HaloType>('All');
  const [focusField, setFocusField] = useState<'college' | 'employer'>('college');
  const [active, setActive] = useState<HaloEvent | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState<{ visible: boolean; name?: string; id?: string }>({ visible: false });

  // form fields
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [employer, setEmployer] = useState('');

  const emailSuggestions = ['alex@student.nyu.edu', 'rima@mit.edu', 'sam@work.microsoft.com', 'tina@design.spotify.com'];
  const collegeSuggestions = ['New York University', 'MIT', 'IIT Bombay', 'UC Berkeley'];
  const employerSuggestions = ['Microsoft', 'Google', 'TCS', 'Spotify'];

  const suggest = () => {
    setEmail(emailSuggestions[Math.floor(Math.random() * emailSuggestions.length)]);
    setCollege(collegeSuggestions[Math.floor(Math.random() * collegeSuggestions.length)]);
    setEmployer(employerSuggestions[Math.floor(Math.random() * employerSuggestions.length)]);
  };

  const currentOrbit = useMemo(() => {
    const total = joined.length;
    if (!total) return [] as { id: string; x: number; y: number }[];
    const radius = 120;
    return joined.map((halo, idx) => {
      const angle = (Math.PI * 2 * idx) / total - Math.PI / 2;
      return {
        id: halo.id,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
      };
    });
  }, [joined]);

  const isDark = theme === 'dark';

  useEffect(() => {
    if (!toast.visible) return;
    const timer = setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 4000);
    return () => clearTimeout(timer);
  }, [toast.visible]);

  const nearbyFiltered = useMemo(() => (filter === 'All' ? collegeNearby : collegeNearby.filter((h: HaloEvent) => h.type === filter)), [filter]);
  const prevFiltered = useMemo(() => (filter === 'All' ? collegePrev : collegePrev.filter((h: HaloEvent) => h.type === filter)), [filter]);

  const ringSize = 680;
  const maxR = ringSize / 2 - 40;

  return (
    <main className={`h-screen w-screen font-sans overflow-hidden ${theme === 'dark' ? 'bg-black text-white' : theme === 'light' ? 'bg-white text-black' : ''}`}>
      <div className="h-full w-full flex flex-col">
        <header className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <button
<<<<<<< HEAD
              onClick={() => router.push('/orbits')}
=======
              onClick={() => router.push('/home')}
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
              aria-label="Back"
              className={`p-2 rounded-xl border ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-300'}`}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-3xl md:text-4xl font-extrabold">College / Workplace</h1>
          </div>
        </header>

        {!submitted ? (
          <div className="relative w-full flex-1 flex items-center justify-center">
            <div className="pointer-events-none absolute inset-0">
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1120px] h-[1120px] rounded-full bg-gradient-to-tr from-orange-300 via-rose-300 to-amber-200 blur-[170px] opacity-55"
              />
              <motion.div
                animate={{ scale: [1.02, 1.12, 1.02] }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-[55%] top-[48%] -translate-x-1/2 -translate-y-1/2 w-[980px] h-[980px] rounded-full bg-gradient-to-tr from-rose-300 via-amber-200 to-orange-200 blur-[190px] opacity-35"
              />
              <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full ${theme === 'dark' ? 'ring-2 ring-white/10' : 'ring-2 ring-black/10'}`} />
              <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full ${theme === 'dark' ? 'ring-2 ring-white/10' : 'ring-2 ring-black/10'}`} />
              <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] rounded-full ${theme === 'dark' ? 'ring-2 ring-white/10' : 'ring-2 ring-black/10'}`} />
            </div>

            <div className="relative flex flex-col items-center text-center w-full px-4">
              <div className={`inline-flex items-center gap-1 p-1 rounded-full border ${theme === 'dark' ? 'border-white/10 bg-black/20' : 'border-black/10 bg-white/60'}`}>
                <button
                  onClick={() => setFocusField('college')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${focusField === 'college' ? (theme === 'dark' ? 'bg-white text-black' : 'bg-black text-white') : (theme === 'dark' ? 'text-gray-300' : 'text-gray-700')}`}
                >
                  College
                </button>
                <button
                  onClick={() => setFocusField('employer')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${focusField === 'employer' ? (theme === 'dark' ? 'bg-white text-black' : 'bg-black text-white') : (theme === 'dark' ? 'text-gray-300' : 'text-gray-700')}`}
                >
                  Workplace
                </button>
              </div>

              <div className="mt-8 w-full max-w-xl mx-auto">
                <div className={`flex items-center gap-3 rounded-full border px-6 py-4 backdrop-blur-md ${theme === 'dark' ? 'bg-black/25 border-white/10 text-white' : 'bg-white/60 border-black/10 text-black'}`}>
                  <Search className={`w-5 h-5 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`} />
                  <input
                    value={focusField === 'college' ? college : employer}
                    onChange={e => (focusField === 'college' ? setCollege(e.target.value) : setEmployer(e.target.value))}
                    placeholder={focusField === 'college' ? 'Search your college…' : 'Search your workplace…'}
                    className="w-full bg-transparent outline-none text-base font-semibold placeholder:opacity-60"
                  />
                </div>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Student/Work Email"
                    className={`w-full p-3 rounded-2xl border ${theme === 'dark' ? 'bg-gray-800/60 border-white/10 text-white placeholder:text-gray-400' : 'bg-white border-black/10 text-black placeholder:text-gray-500'}`}
                  />
                  <button
                    onClick={() => setSubmitted(true)}
                    className={`w-full p-3 rounded-2xl font-bold ${theme === 'dark' ? 'bg-white text-black' : 'bg-black text-white'}`}
                  >
                    Continue
                  </button>
                </div>
                <p className={`mt-4 text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  Tip: use SR to autofill demo values.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex gap-2 p-1 rounded-full border">
                {(['Nearby','Previous'] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`px-4 py-1.5 rounded-full text-sm font-bold ${tab === t ? (theme === 'dark' ? 'bg-white text-black' : 'bg-black text-white') : (theme === 'dark' ? 'text-white' : 'text-black')}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <select value={filter} onChange={e => setFilter(e.target.value as any)} className={`px-3 py-2 rounded-xl border text-sm ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-300'}`}>
                <option>All</option>
                <option>Food</option>
                <option>Tech</option>
                <option>Non-Tech</option>
              </select>
            </div>

            {tab === 'Nearby' ? (
              <div className="relative flex-1">
                <div className="relative w-[680px] h-[680px] lg:fixed lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:z-0">
                  <div className={`absolute inset-0 rounded-full ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'} blur-[120px]`} />
                  <div className={`absolute inset-8 rounded-full ${theme === 'dark' ? 'ring-2 ring-white/10' : 'ring-2 ring-black/10'}`} />
                  <div className={`absolute inset-24 rounded-full ${theme === 'dark' ? 'ring-2 ring-white/10' : 'ring-2 ring-black/10'}`} />

                  {nearbyFiltered.map(h => {
                    const a = (h.angleDeg - 90) * (Math.PI / 180);
                    const r = h.radiusPct * maxR;
                    const cx = ringSize / 2 + Math.cos(a) * r;
                    const cy = ringSize / 2 + Math.sin(a) * r;
                    return (
                      <motion.button
                        key={h.id}
                        onClick={() => setActive(h)}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border text-xs md:text-sm font-bold px-3 py-2 ${theme === 'dark' ? 'bg-white text-black border-white/20' : 'bg-black text-white border-black/20'}`}
                        style={{ left: cx, top: cy }}
                      >
                        {h.name}
                      </motion.button>
                    );
                  })}

                  {/* My Halos center circle */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full border backdrop-blur flex items-center justify-center pointer-events-none"
                    style={{ borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)', backgroundColor: isDark ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)' }}
                  >
                            <button
                onClick={() => router.push('/home/current')}
                className={`absolute inset-0 flex flex-col items-center justify-center gap-1 px-6 text-center rounded-full pointer-events-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${isDark ? 'focus-visible:ring-white/70 focus-visible:ring-offset-black' : 'focus-visible:ring-black/40 focus-visible:ring-offset-white'}`}
              >
                <span className="text-sm uppercase tracking-[0.2em] opacity-60">My Halos</span>
                {joined.length ? (
                  <span className="text-2xl font-extrabold">{joined.length} active orbit{joined.length > 1 ? 's' : ''}</span>
                ) : (
                  <span className="text-xs opacity-70 max-w-[180px]">Join a halo from Nearby to light up this orbit.</span>
                )}
                <span className="text-xs mt-1 opacity-60">Tap to review highlights</span>
              </button>
              {currentOrbit.map((pos, idx) => {
                const halo = joined[idx];
                return (
                  <motion.button
                    key={halo.id}
                    onClick={() => router.push(`/home/nearby/chat?id=${halo.id}`)}
                    className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-full text-xs font-semibold shadow border backdrop-blur ${isDark ? 'bg-white text-black border-white/20' : 'bg-black text-white border-black/20'}`}
                    style={{ left: `calc(50% + ${pos.x}px)`, top: `calc(50% + ${pos.y}px)` }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 18 }}
                  >
                    {halo.name}
                  </motion.button>
                );
              })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <div className="flex gap-6 pb-2">
                  {prevFiltered.map(h => (
                    <div key={h.id} className="flex flex-col items-center min-w-[110px]">
                      <div className={`w-20 h-20 rounded-full p-[3px] ${theme === 'dark' ? 'bg-gradient-to-tr from-gray-600 to-gray-400' : 'bg-gradient-to-tr from-gray-300 to-gray-100'}`}>
                        <div className={`w-full h-full rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
                          <span className={`text-xs font-bold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{h.type}</span>
                        </div>
                      </div>
                      <div className="mt-2 text-center">
                        <div className="text-sm font-bold opacity-80 max-w-[110px] truncate">{h.name}</div>
                        {h.joinedAt && (
                          <div className={`text-xs opacity-60 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{new Date(h.joinedAt).toLocaleDateString()}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Modals and Toasts */}
        {active && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className={`relative w-full max-w-3xl rounded-3xl p-8 ${isDark ? 'bg-black/80 border border-white/10 text-white' : 'bg-white/90 border border-black/10 text-black'} shadow-2xl`}>
              <button onClick={() => setActive(null)} className="absolute top-4 right-4 p-2 rounded-full border border-white/10" aria-label="Close">
                <X size={18} />
              </button>
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2 space-y-4">
                  <div className="text-xs uppercase opacity-60">Halo</div>
                  <h2 className="text-3xl font-extrabold tracking-tight">{active.name}</h2>
                  <p className="opacity-70 leading-relaxed">{active.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className={`${isDark ? 'bg-white/10 text-white' : 'bg-black/5 text-black'} flex items-center gap-2 px-3 py-2 rounded-2xl text-sm`}>
                      <Calendar size={16} /> {new Date(active.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', weekday: 'short' })}
                    </span>
                    <span className={`${isDark ? 'bg-white/10 text-white' : 'bg-black/5 text-black'} flex items-center gap-2 px-3 py-2 rounded-2xl text-sm`}>
                      <Clock size={16} /> {active.time}
                    </span>
                    <span className={`${isDark ? 'bg-white/10 text-white' : 'bg-black/5 text-black'} flex items-center gap-2 px-3 py-2 rounded-2xl text-sm`}>
                      <MapPin size={16} /> {active.location}
                    </span>
                    <span className={`${isDark ? 'bg-white/10 text-white' : 'bg-black/5 text-black'} flex items-center gap-2 px-3 py-2 rounded-2xl text-sm`}>
                      <Users size={16} /> {active.members.length} joined
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-6">
                    <div className="text-sm opacity-60">Hosted by</div>
                    <div className={`px-3 py-1 rounded-full text-sm ${isDark ? 'bg-white/10 border border-white/15' : 'bg-black/5 border border-black/10'}`}>{active.host}</div>
                  </div>
                </div>
                <div className="md:w-1/2 space-y-5">
                  <div className="text-sm font-semibold uppercase opacity-60">Crew orbiting already</div>
                  <div className="grid grid-cols-2 gap-3">
                    {active.members.map(m => (
                      <div key={m.id} className={`rounded-2xl border p-3 flex items-center gap-3 ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
                        <img src={m.avatar} alt={m.name} className="w-12 h-12 rounded-full border border-white/10" />
                        <div>
                          <div className="font-semibold text-sm">{m.name}</div>
                          <div className="text-xs opacity-60">{m.role ?? 'Member'} · {m.status}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => {
                        join({
                          id: active.id,
                          name: active.name,
                          type: active.type,
                          date: active.date,
                          time: active.time,
                          location: active.location,
                          host: active.host,
                          description: active.description,
                          members: active.members,
                        });
                        setActive(null);
                        setToast({ visible: true, name: active.name, id: active.id });
                      }}
                      className={`flex-1 py-3 rounded-full text-lg font-semibold ${isDark ? 'bg-white text-black' : 'bg-black text-white'}`}
                    >
                      {isJoined(active.id) ? 'Open chat' : 'Join & jump into chat'}
                    </button>
                    <button onClick={() => alert(`${active.name} details copied!`)} className={`px-4 py-3 rounded-full text-sm border ${isDark ? 'border-white/15' : 'border-black/15'}`}>Save to calendar</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {toast.visible && (
          <div className="fixed bottom-6 right-6 z-50">
            <div className={`rounded-2xl px-5 py-4 shadow-lg border ${isDark ? 'bg-white text-black border-white/20' : 'bg-black text-white border-black/20'}`}>
              <div className="font-semibold text-sm">Halo joined successfully</div>
              {toast.name && <div className="text-xs opacity-70 mt-0.5">{toast.name}</div>}
              <div className="mt-3 flex gap-2">
                {toast.id && (
                  <button
                    onClick={() => {
                      router.push(`/home/nearby/chat?id=${toast.id}`);
                      setToast(prev => ({ ...prev, visible: false }));
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${isDark ? 'border-black/20 hover:bg-black/10' : 'border-white/20 hover:bg-white/10'}`}
                  >
                    Open chat
                  </button>
                )}
                <button
                  onClick={() => {
                    router.push('/home/current');
                    setToast(prev => ({ ...prev, visible: false }));
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${isDark ? 'border-black/20 hover:bg-black/10' : 'border-white/20 hover:bg-white/10'}`}
                >
                  Go to current halo
                </button>
              </div>
            </div>
          </div>
        )}

        {!submitted && (
          <button
            onClick={suggest}
            aria-label="Suggest Random"
            title="Suggest Random"
            className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full border shadow-lg backdrop-blur-md font-black tracking-tight transition ${theme === 'dark' ? 'bg-gray-900/80 border-gray-700 text-white hover:bg-gray-800' : 'bg-white/90 border-gray-300 text-black hover:bg-gray-50'}`}
          >
            SR
          </button>
        )}
      </div>
    </main>
  );
}
