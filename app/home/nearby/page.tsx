"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';
import { motion } from 'framer-motion';
import { haloEvents, HaloEvent, HaloType } from './data';
import { ArrowLeft, MapPin, Calendar, Clock, Users, X } from 'lucide-react';
import { useJoinedHaloContext } from '../JoinedHaloProvider';

export default function NearbyPage() {
  const { theme } = useTheme();
  const router = useRouter();
  const [filter, setFilter] = useState<'All' | HaloType>('All');
  const [halos, setHalos] = useState<HaloEvent[]>(haloEvents);
  const [active, setActive] = useState<HaloEvent | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState<{ visible: boolean; name?: string; id?: string }>({ visible: false });
  const { join, isJoined } = useJoinedHaloContext();
  const [mounted, setMounted] = useState(false);
  const orbitRef = useRef<HTMLDivElement | null>(null);
  const [headingLeft, setHeadingLeft] = useState<number | null>(null);

  useEffect(() => setMounted(true), []);

  // Measure orbit center and align heading's horizontal center to it
  useEffect(() => {
    const compute = () => {
      if (!orbitRef.current) return;
      const rect = orbitRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      setHeadingLeft(centerX);
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, [mounted]);

  const filtered = useMemo(
    () => (filter === 'All' ? halos : halos.filter(h => h.type === filter)),
    [filter, halos]
  );

  const addHalo = (h: HaloEvent) => setHalos(prev => [...prev, h]);

  useEffect(() => {
    if (!toast.visible) return;
    const timer = setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 4000);
    return () => clearTimeout(timer);
  }, [toast.visible]);

  const ringSize = 576;
  const maxR = ringSize / 2 - 40;

  const handleDragEnd = (id: string, info: any) => {
    const { point } = info;
    const cx = ringSize / 2;
    const cy = ringSize / 2;
    const dx = point.x - cx;
    const dy = point.y - cy;
    const angle = Math.atan2(dy, dx);
    const angleDeg = ((angle * 180) / Math.PI + 90 + 360) % 360;
    // Preserve the original radiusPct to keep radial distance constant
    setHalos(prev => {
      const original = prev.find(h => h.id === id);
      const radiusPct = original ? original.radiusPct : 1;
      return prev.map(h => h.id === id ? { ...h, angleDeg, radiusPct } : h);
    });
  };

  if (!mounted) return null;

<<<<<<< HEAD
  const isDark = theme === 'dark';

  return (
    <div className="relative min-h-screen h-screen overflow-hidden font-sans">
      {/* Background: black in dark mode, custom gradient in light */}
      {isDark ? (
        <div className="absolute inset-0 bg-black" />
      ) : (
        <>
          <div 
            className="absolute inset-0" 
            style={{
              background: 'linear-gradient(to bottom, #0D1D25 0%, #104C64 20%, #C6C6D0 40%, #D59D80 60%, #C0754D 80%, #B6410F 100%)'
            }}
          />
          {/* Glass effect layer */}
          <div className="absolute inset-0 backdrop-blur-3xl bg-white/5" />
          <div className="absolute inset-0 bg-gradient-radial from-white/10 via-transparent to-black/20" />
          <div
            className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
            }}
          />
        </>
      )}

      <main className={`relative z-10 min-h-screen flex flex-col items-center gap-6 py-12 ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}>
      <header className="relative w-full grid grid-cols-[auto_1fr_auto] items-center px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/orbits')}
            aria-label="Back"
            className={`p-2 rounded-full border shadow ${isDark ? 'bg-gray-900 border-gray-700 text-gray-200' : 'bg-white/25 backdrop-blur-xl border-black/10 text-[#1a1a1a]'}`}
=======
  return (
    <main className={`min-h-screen flex flex-col items-center gap-6 py-12 font-sans ${theme === 'dark' ? 'bg-black text-white' : theme === 'light' ? 'bg-white text-black' : ''}`}>
      <header className="relative w-full grid grid-cols-[auto_1fr_auto] items-center px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/home')}
            aria-label="Back"
            className={`p-2 rounded-xl border ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-300'}`}
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
        {/* Middle cell intentionally left empty; heading is absolutely aligned to orbit center */}
        <div />
        <div className="flex items-center gap-3 justify-end">
          <select
            value={filter}
            onChange={e => setFilter(e.target.value as any)}
<<<<<<< HEAD
            className={`px-3 py-2 rounded-xl border text-sm ${isDark ? 'bg-gray-900 border-gray-700 text-gray-100' : 'bg-white/80 backdrop-blur border-black/10 text-[#1a1a1a]'}`}
=======
            className={`px-3 py-2 rounded-xl border text-sm ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-300'}`}
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
          >
            <option>All</option>
            <option>Food</option>
            <option>Tech</option>
            <option>Non-Tech</option>
          </select>
          <button
            onClick={() => setShowModal(true)}
<<<<<<< HEAD
            className={`px-4 py-2 rounded-full font-bold shadow ${isDark ? 'bg-white text-black' : 'bg-[#F2B8A2] text-white border border-white/70 shadow-[0_10px_40px_rgba(0,0,0,0.2)]'}`}
=======
            className={`px-4 py-2 rounded-full font-bold shadow ${theme === 'dark' ? 'bg-white text-black' : 'bg-black text-white'}`}
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
          >
            New Halo
          </button>
        </div>
        {headingLeft != null && (
          <h1
            className="absolute top-1/2 -translate-y-1/2 text-3xl md:text-4xl font-extrabold pointer-events-none"
            style={{ left: `${headingLeft}px`, transform: 'translate(-50%, -50%)' }}
          >
            Nearby Halos
          </h1>
        )}
      </header>

      {/* Centered orbit container with layout-only centering */}
      <section className="w-full flex-1 px-6 flex justify-center">
        <div className="w-full max-w-5xl flex flex-col">
          <div className="flex-1 w-full flex items-center justify-center">
            <div ref={orbitRef} className="relative" style={{ width: ringSize, height: ringSize }}>
<<<<<<< HEAD
              {/* Glow + rings */}
              <div
                className={`absolute inset-0 rounded-full blur-[120px] ${isDark ? 'bg-white/5' : 'bg-white/25'}`}
              />
              <div
                className={`absolute inset-8 rounded-full ring-2 ${isDark ? 'ring-white/10' : 'ring-[#e8a88d]/60'}`}
              />
              <div
                className={`absolute inset-24 rounded-full ring-2 ${isDark ? 'ring-white/10' : 'ring-[#e8a88d]/60'}`}
              />
              <div
                className={`absolute inset-40 rounded-full ring-2 ${isDark ? 'ring-white/10' : 'ring-[#e8a88d]/60'}`}
              />

              {/* Absolute center anchor; children use polar transforms only */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                {filtered.map(h => {
                  const angleRad = (h.angleDeg - 90) * (Math.PI / 180); // 0° at top
                  const radiusPx = h.radiusPct * maxR;
                  return (
                    <div
                      key={h.id}
                      className="absolute left-0 top-0"
                      style={{ transform: `rotate(${angleRad}rad) translateX(${radiusPx}px)` }}
                    >
                      <motion.button
                        layout={false}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border-2 text-xs md:text-sm font-bold flex items-center justify-center text-center px-1 transition-shadow duration-150 hover:shadow-2xl ${isDark ? 'bg-white text-black border-white/60 shadow-white/10' : 'bg-[#F2B8A2] text-white border-white/90 shadow-[0_8px_30px_rgba(0,0,0,0.25)]'}`}
                        onClick={() => setActive(h)}
                        style={{ boxShadow: '0 6px 20px rgba(0,0,0,0.15)', transformOrigin: 'center', willChange: 'transform' }}
                      >
                        <span style={{ display: 'inline-block', transform: `rotate(${-angleRad}rad)` }}>
                          {h.name}
                        </span>
                      </motion.button>
                    </div>
                  );
                })}
              </div>
=======
        {/* Glow + rings */}
        <div className={`absolute inset-0 rounded-full ${theme === 'dark' ? 'bg-white/5' : theme === 'light' ? 'bg-black/5' : 'bg-orange-100'} blur-[120px]`} />
        <div className={`absolute inset-8 rounded-full ${theme === 'dark' ? 'ring-2 ring-white/10' : theme === 'light' ? 'ring-2 ring-black/10' : 'ring-2 ring-orange-200'}`} />
        <div className={`absolute inset-24 rounded-full ${theme === 'dark' ? 'ring-2 ring-white/10' : theme === 'light' ? 'ring-2 ring-black/10' : 'ring-2 ring-orange-200'}`} />
        <div className={`absolute inset-40 rounded-full ${theme === 'dark' ? 'ring-2 ring-white/10' : theme === 'light' ? 'ring-2 ring-black/10' : 'ring-2 ring-orange-200'}`} />

        {/* Absolute center anchor; children use polar transforms only */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {filtered.map(h => {
            const angleRad = (h.angleDeg - 90) * (Math.PI / 180); // 0° at top
            const radiusPx = h.radiusPct * maxR;
            return (
              <div
                key={h.id}
                className="absolute left-0 top-0"
                style={{ transform: `rotate(${angleRad}rad) translateX(${radiusPx}px)` }}
              >
                <motion.button
                  layout={false}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border text-xs md:text-sm font-bold flex items-center justify-center text-center px-1 transition-shadow duration-150 hover:shadow-2xl ${theme === 'dark' ? 'bg-white text-black border-white/20 shadow-white/10' : 'bg-black text-white border-black/20 shadow-black/10'}`}
                  onClick={() => setActive(h)}
                  style={{ boxShadow: '0 6px 20px rgba(0,0,0,0.15)', transformOrigin: 'center', willChange: 'transform' }}
                >
                  <span style={{ display: 'inline-block', transform: `rotate(${-angleRad}rad)` }}>
                    {h.name}
                  </span>
                </motion.button>
              </div>
            );
          })}
        </div>
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
            </div>
          </div>
        </div>
      </section>

      {active && (
        <EventDetailModal
          event={active}
          onClose={() => setActive(null)}
          onJoin={() => {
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
          joined={isJoined(active.id)}
          onPeekChat={() => router.push(`/home/nearby/chat?id=${active.id}`)}
        />
      )}

      {toast.visible && (
        <div className="fixed bottom-6 right-6 z-50">
<<<<<<< HEAD
          <div className={`rounded-2xl px-5 py-4 shadow-lg border ${isDark ? 'bg-white text-black border-white/20' : 'bg-[#F2B8A2] text-white border-white/60'}`}>
=======
          <div className={`rounded-2xl px-5 py-4 shadow-lg border ${theme === 'dark' ? 'bg-white text-black border-white/20' : 'bg-black text-white border-black/20'}`}>
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
            <div className="font-semibold text-sm">Halo joined successfully</div>
            {toast.name && <div className="text-xs opacity-70 mt-0.5">{toast.name}</div>}
            <div className="mt-3 flex gap-2">
              {toast.id && (
                <button
                  onClick={() => {
                    router.push(`/home/nearby/chat?id=${toast.id}`);
                    setToast(prev => ({ ...prev, visible: false }));
                  }}
<<<<<<< HEAD
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${isDark ? 'border-black/20 hover:bg-black/10' : 'border-white/80 hover:bg-white/10'}`}
=======
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${theme === 'dark' ? 'border-black/20 hover:bg-black/10' : 'border-white/20 hover:bg-white/10'}`}
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
                >
                  Open chat
                </button>
              )}
              <button
                onClick={() => {
                  router.push('/home/current');
                  setToast(prev => ({ ...prev, visible: false }));
                }}
<<<<<<< HEAD
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${isDark ? 'border-black/20 hover:bg-black/10' : 'border-white/80 hover:bg-white/10'}`}
=======
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${theme === 'dark' ? 'border-black/20 hover:bg-black/10' : 'border-white/20 hover:bg-white/10'}`}
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
              >
                Go to current halo
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <NewHaloModal
          onClose={() => setShowModal(false)}
          onCreate={(data) => {
            const id = Math.random().toString(36).slice(2);
            addHalo({
              id,
              name: data.name,
              type: data.type,
              angleDeg: Math.floor(Math.random() * 360),
              radiusPct: 0.4 + Math.random() * 0.5,
              date: data.date || new Date().toISOString().slice(0, 10),
              time: data.time || '18:00',
              location: data.location || 'To be announced',
              host: 'You',
              description: data.description || 'Bring your energy — we match it.',
              members: [
                {
                  id: 'self',
                  name: 'You',
                  avatar: 'https://i.pravatar.cc/120?img=5',
                  status: 'online',
                  role: 'Host',
                },
              ],
            });
            setShowModal(false);
          }}
        />
      )}
    </main>
<<<<<<< HEAD
    </div>
=======
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
  );
}

function EventDetailModal({ event, onClose, onJoin, joined, onPeekChat }: { event: HaloEvent; onClose: () => void; onJoin: () => void; joined: boolean; onPeekChat: () => void }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const metaClass = `${isDark ? 'bg-white/10 text-white' : 'bg-black/5 text-black'} flex items-center gap-2 px-3 py-2 rounded-2xl text-sm`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className={`relative w-full max-w-3xl rounded-3xl p-8 ${isDark ? 'bg-black/80 border border-white/10 text-white' : 'bg-white/90 border border-black/10 text-black'} shadow-2xl`}> 
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full border border-white/10" aria-label="Close">
          <X size={18} />
        </button>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2 space-y-4">
            <div className="text-xs uppercase opacity-60">Halo</div>
            <h2 className="text-3xl font-extrabold tracking-tight">{event.name}</h2>
            <p className="opacity-70 leading-relaxed">{event.description}</p>
            <div className="flex flex-wrap gap-2">
              <span className={metaClass}><Calendar size={16} /> {new Date(event.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', weekday: 'short' })}</span>
              <span className={metaClass}><Clock size={16} /> {event.time}</span>
              <span className={metaClass}><MapPin size={16} /> {event.location}</span>
              <span className={metaClass}><Users size={16} /> {event.members.length} joined</span>
            </div>
            <div className="flex items-center gap-2 mt-6">
              <div className="text-sm opacity-60">Hosted by</div>
              <div className={`px-3 py-1 rounded-full text-sm ${isDark ? 'bg-white/10 border border-white/15' : 'bg-black/5 border border-black/10'}`}>{event.host}</div>
            </div>
          </div>
          <div className="md:w-1/2 space-y-5">
            <div className="text-sm font-semibold uppercase opacity-60">Crew orbiting already</div>
            <div className="grid grid-cols-2 gap-3">
              {event.members.map(m => (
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
                onClick={joined ? onPeekChat : onJoin}
                className={`flex-1 py-3 rounded-full text-lg font-semibold ${isDark ? 'bg-white text-black' : 'bg-black text-white'}`}
              >
                {joined ? 'Open chat' : 'Join & jump into chat'}
              </button>
              <button onClick={() => alert(`${event.name} details copied!`)} className={`px-4 py-3 rounded-full text-sm border ${isDark ? 'border-white/15' : 'border-black/15'}`}>Save to calendar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type NewHaloPayload = {
  name: string;
  type: HaloType;
  date: string;
  time: string;
  location: string;
  description: string;
  file?: File | null;
};

function NewHaloModal({ onClose, onCreate }: { onClose: () => void; onCreate: (d: NewHaloPayload) => void }) {
  const { theme } = useTheme();
  const [name, setName] = useState('');
  const [type, setType] = useState<HaloType>('Food');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className={`w-full max-w-md rounded-3xl p-6 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
        <h2 className="text-2xl font-extrabold mb-4">Create New Halo</h2>
        <div className="space-y-4">
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Halo name" className={`w-full p-3 rounded-xl border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`} />
          <div className="flex gap-3 flex-wrap">
            <select value={type} onChange={e => setType(e.target.value as HaloType)} className={`flex-1 p-3 rounded-xl border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
              <option value="Food">Food</option>
              <option value="Tech">Tech</option>
              <option value="Non-Tech">Non-Tech</option>
            </select>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className={`flex-1 p-3 rounded-xl border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`} />
            <input type="time" value={time} onChange={e => setTime(e.target.value)} className={`flex-1 p-3 rounded-xl border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`} />
          </div>
          <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Location" className={`w-full p-3 rounded-xl border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`} />
          <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="What’s the vibe?" rows={3} className={`w-full p-3 rounded-xl border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`} />
          <input type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] || null)} className="block" />
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className={`px-4 py-2 rounded-xl border ${theme === 'dark' ? 'border-gray-700' : 'border-gray-300'}`}>Cancel</button>
          <button
            onClick={() => onCreate({ name, type, date, time, location, description, file })}
            className={`px-4 py-2 rounded-xl font-bold ${theme === 'dark' ? 'bg-white text-black' : 'bg-black text-white'}`}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}
