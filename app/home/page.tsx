"use client";

<<<<<<< HEAD
import FeedPage from '@/components/feed/FeedPage';

export default function Home() {
  return <FeedPage />;
=======
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useJoinedHaloContext } from './JoinedHaloProvider';
import ThemeToggle from '@/components/ThemeToggle';

// Minimal landing for /home hub

export default function Home() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const { joined } = useJoinedHaloContext();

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

  return (
    <main className={`min-h-screen w-full font-sans ${isDark ? 'bg-black text-white' : 'bg-white text-black'}`}>
      {/* Header */}
      <div className="w-full px-4 pt-8 pb-4 flex justify-between items-start">
        <div className="flex flex-col items-start gap-2">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm ${isDark ? 'bg-gray-900 border-gray-700 text-gray-300' : 'bg-gray-100 border-gray-300 text-gray-700'}`}>
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="font-bold">9,515 active</span>
          </div>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`w-10 h-10 rounded-full border shadow flex items-center justify-center ${isDark ? 'bg-gray-900 border-gray-700 text-gray-200' : 'bg-white border-gray-300 text-gray-800'}`}
            aria-label="Toggle dark mode"
            title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
          >
            {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>
        <div className="text-center -ml-24">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-center">Your Orbit Hub</h1>
          <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} mt-2 font-medium text-center`}>Jump into a circle. Nearby, Previous, or College / Workplace — all from one place.</p>
        </div>
        <div className="relative justify-self-end">
          <div className="absolute -top-1 right-16"><ThemeToggle /></div>
          <button
            onClick={() => setMenuOpen(v => !v)}
            className={`w-12 h-12 rounded-full border shadow flex items-center justify-center ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-300'}`}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            <span className={`font-black ${isDark ? 'text-white' : 'text-black'}`}>☺</span>
          </button>
          {menuOpen && (
            <div role="menu" className={`absolute right-0 mt-2 w-60 rounded-2xl border shadow-lg overflow-hidden ${isDark ? 'bg-gray-950 border-gray-800' : 'bg-white border-gray-200'}`}>
              <div className={`px-4 py-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                <div className="text-sm opacity-70">Signed in as</div>
                <div className="font-bold truncate">you@halo.app</div>
              </div>
              <div className={`${isDark ? 'border-t border-gray-800' : 'border-t border-gray-200'}`} />
              <button onClick={() => { setMenuOpen(false); router.push('/profile/me'); }} className={`w-full text-left px-4 py-3 text-sm ${isDark ? 'hover:bg-gray-900 text-gray-200' : 'hover:bg-gray-100 text-gray-800'}`}>Profile</button>
              <button onClick={() => { setMenuOpen(false); router.push('/settings'); }} className={`w-full text-left px-4 py-3 text-sm ${isDark ? 'hover:bg-gray-900 text-gray-200' : 'hover:bg-gray-100 text-gray-800'}`}>Settings</button>
              <button onClick={() => { setMenuOpen(false); router.push('/help'); }} className={`w-full text-left px-4 py-3 text-sm ${isDark ? 'hover:bg-gray-900 text-gray-200' : 'hover:bg-gray-100 text-gray-800'}`}>Help & Support</button>
              <div className={`${isDark ? 'border-t border-gray-800' : 'border-t border-gray-200'}`} />
              <button onClick={() => { setMenuOpen(false); router.push('/#hero'); }} className={`w-full text-left px-4 py-3 text-sm font-bold ${isDark ? 'text-red-400 hover:bg-gray-900' : 'text-red-600 hover:bg-gray-100'}`}>Sign out</button>
            </div>
          )}
        </div>
      </div>

      {/* Stage */}
      <div className="relative w-full flex items-center justify-center pb-16 mt-12">
        <div className="relative w-[560px] h-[560px]">
          <div className={`absolute inset-0 rounded-full ${isDark ? 'bg-white/10' : 'bg-black/10'} blur-[120px]`} />
          <div className={`absolute inset-10 rounded-full ${isDark ? 'ring-2 ring-white/15' : 'ring-2 ring-black/15'} shadow-[0_0_120px_rgba(255,255,255,0.15)]`} />

          {Array.from({ length: 8 }).map((_, i) => (
            <motion.span
              key={i}
              className={`absolute w-1.5 h-1.5 rounded-full ${theme === 'dark' ? 'bg-white/30' : 'bg-black/20'}`}
              style={{ left: `${10 + i * 11}%`, top: `${18 + (i % 3) * 20}%` }}
              animate={{ y: [0, -6, 0], opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 3 + (i % 3), repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}

          <button
            onClick={() => router.push('/home/nearby')}
            className={`absolute -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full font-bold shadow-lg border backdrop-blur-md transition origin-center ${isDark ? 'bg-white text-black border-white/20' : 'bg-black text-white border-black/20'}`}
            style={{ left: 'calc(50% + 0px)', top: 'calc(50% - 260px)' }}
          >
            Nearby
          </button>

          <motion.button
            onClick={() => router.push('/home/previous')}
            className={`absolute -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full font-bold shadow-lg border backdrop-blur-md transition origin-center ${isDark ? 'bg-white text-black border-white/20' : 'bg-black text-white border-black/20'}`}
            style={{ left: 'calc(50% - 225px)', top: 'calc(50% + 130px)' }}
          >
            Previous Halo
          </motion.button>

          <motion.button
            onClick={() => router.push('/home/college')}
            className={`absolute -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full font-bold shadow-lg border backdrop-blur-md transition text-center px-2 origin-center ${isDark ? 'bg-white text-black border-white/20' : 'bg-black text-white border-black/20'}`}
            style={{ left: 'calc(50% + 225px)', top: 'calc(50% + 130px)' }}
          >
            College / Workplace
          </motion.button>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className={`relative w-[320px] h-[320px] rounded-full ${isDark ? 'border border-white/15 bg-white/5' : 'border border-black/15 bg-black/5'} backdrop-blur`}>
              <div className={`absolute inset-10 rounded-full border-dashed ${isDark ? 'border-white/20' : 'border-black/15'}`} />
              <button
                onClick={() => router.push('/home/current')}
                className={`absolute inset-0 flex flex-col items-center justify-center gap-1 px-6 text-center rounded-full pointer-events-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${isDark ? 'focus-visible:ring-white/70 focus-visible:ring-offset-black' : 'focus-visible:ring-black/40 focus-visible:ring-offset-white'}`}
              >
                <span className="text-sm uppercase tracking-[0.2em] opacity-60">Current Halo</span>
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
                  <div
                    key={halo.id}
                    className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `calc(50% + ${pos.x}px)`, top: `calc(50% + ${pos.y}px)` }}
                  >
                    <motion.button
                      onClick={() => router.push(`/home/nearby/chat?id=${halo.id}`)}
                      className={`px-3 py-2 rounded-full text-xs font-semibold shadow border backdrop-blur ${isDark ? 'bg-white text-black border-white/20' : 'bg-black text-white border-black/20'}`}
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: 'spring', stiffness: 240, damping: 18 }}
                    >
                      {halo.name}
                    </motion.button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <section className="w-full max-w-5xl mx-auto px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-extrabold">Current Halo lineup</h2>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>All halos you’ve joined glow here. Keep tabs or jump back in.</p>
          </div>
          {joined.length > 0 && (
            <button
              onClick={() => router.push('/home/nearby')}
              className={`px-4 py-2 rounded-full text-sm border ${isDark ? 'border-white/20 hover:bg-white/10' : 'border-black/20 hover:bg-black/5'}`}
            >
              Discover more halos
            </button>
          )}
        </div>

        {joined.length === 0 ? (
          <div className={`rounded-3xl border-2 border-dashed py-14 px-6 text-center ${isDark ? 'border-white/15 bg-white/5 text-gray-400' : 'border-black/15 bg-black/5 text-gray-600'}`}>
            No halos joined yet. Spin over to Nearby and tap "Join" to populate this orbit.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {joined.map(halo => (
              <div key={halo.id} className={`rounded-3xl border p-6 transition ${isDark ? 'border-white/10 bg-white/5 hover:border-white/30' : 'border-black/10 bg-black/5 hover:border-black/30'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm uppercase tracking-wide opacity-60">{halo.type}</div>
                    <h3 className="text-lg font-semibold">{halo.name}</h3>
                  </div>
                  <button
                    onClick={() => router.push(`/home/nearby/chat?id=${halo.id}`)}
                    className={`text-xs px-3 py-1 rounded-full border ${isDark ? 'border-white/15 hover:bg-white/10' : 'border-black/15 hover:bg-black/10'}`}
                  >
                    Open chat
                  </button>
                </div>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex items-center gap-2 opacity-80"><span className="w-2 h-2 rounded-full bg-emerald-400" /> {new Date(halo.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', weekday: 'short' })} · {halo.time}</div>
                  <div className="opacity-70"> {halo.location}</div>
                  <div className="opacity-70">Hosted by {halo.host}</div>
                </div>
                {halo.description && (
                  <p className="mt-4 text-sm opacity-70 leading-relaxed">{halo.description}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

    </main>
  );
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
}
