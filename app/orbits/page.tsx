"use client";

import React, { useMemo, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { useJoinedHaloContext } from '@/app/home/JoinedHaloProvider';

export default function OrbitsPage() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';
  const { joined } = useJoinedHaloContext();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentOrbit = useMemo(() => {
    const total = joined.length;
    if (!total) return [] as { id: string; x: number; y: number }[];
    const radius = 108;
    return joined.map((halo, idx) => {
      const angle = (Math.PI * 2 * idx) / total - Math.PI / 2;
      return {
        id: halo.id,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
      };
    });
  }, [joined]);

  return (
    <div className="relative min-h-screen h-screen overflow-hidden">
      {mounted && (isDark ? (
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
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />
        </>
      ))}

      <div className="relative z-10 h-full flex flex-col">
        <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 pt-8 pb-4">
          <button
            onClick={() => router.push('/home')}
            className={`w-11 h-11 rounded-full border shadow flex items-center justify-center ${isDark ? 'bg-gray-900 border-gray-700 text-gray-200' : 'bg-white/25 backdrop-blur-xl border-black/10 text-[#1a1a1a]'}`}
            aria-label="Back to Home"
          >
            <span className="text-lg leading-none">←</span>
          </button>
          {/* Removed Orbits heading */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`w-11 h-11 rounded-full border shadow flex items-center justify-center ${isDark ? 'bg-gray-900 border-gray-700 text-gray-200' : 'bg-white/25 backdrop-blur-xl border-black/10 text-[#1a1a1a]'}`}
            aria-label="Toggle dark mode"
            title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
          >
            {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="relative w-full max-w-[600px]">
            <div className="relative w-[504px] h-[504px] mx-auto">
              <div
                className={`absolute inset-0 rounded-full blur-[120px] ${isDark ? 'bg-white/5' : 'bg-white/30'}`}
              />
              <div
                className={`absolute inset-10 rounded-full ring-2 shadow-[0_0_120px_rgba(255,255,255,0.15)] ${isDark ? 'ring-white/10' : 'ring-black/15'}`}
              />

              {Array.from({ length: 8 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-white shadow-lg"
                  style={{ left: `${10 + i * 11}%`, top: `${18 + (i % 3) * 20}%` }}
                  animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 3 + (i % 3), repeat: Infinity, ease: 'easeInOut' }}
                />
              ))}

              <button
                onClick={() => router.push('/home/nearby')}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-[115px] h-[115px] rounded-full font-black shadow-lg border-2 backdrop-blur-md transition origin-center text-base hover:scale-105 ${isDark ? 'bg-gray-900 border-gray-700 text-white' : 'bg-[#F2B8A2] border-white text-white'}`}
                style={{ left: 'calc(50% + 0px)', top: 'calc(50% - 234px)' }}
              >
                <span className="font-black">Nearby</span>
              </button>

              <motion.button
                onClick={() => router.push('/home/previous')}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-[115px] h-[115px] rounded-full font-black shadow-lg border-2 backdrop-blur-md transition origin-center text-base hover:scale-105 ${isDark ? 'bg-gray-900 border-gray-700 text-white' : 'bg-[#F2B8A2] border-white text-white'}`}
                style={{ left: 'calc(50% - 234px)', top: 'calc(50% + 0px)' }}
              >
                <span className="font-black">Previous Halo</span>
              </motion.button>

              <motion.button
                onClick={() => router.push('/home/college')}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-[115px] h-[115px] rounded-full font-black shadow-lg border-2 backdrop-blur-md transition text-center px-2 origin-center text-base hover:scale-105 ${isDark ? 'bg-gray-900 border-gray-700 text-white' : 'bg-[#F2B8A2] border-white text-white'}`}
                style={{ left: 'calc(50% + 234px)', top: 'calc(50% + 0px)' }}
              >
                <span className="font-black">College / Workplace</span>
              </motion.button>

              <motion.button
                onClick={() => router.push('/orbits/stacks')}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-[115px] h-[115px] rounded-full font-black shadow-lg border-2 backdrop-blur-md transition text-center px-2 origin-center text-base hover:scale-105 ${isDark ? 'bg-gray-900 border-gray-700 text-white' : 'bg-[#F2B8A2] border-white text-white'}`}
                style={{ left: 'calc(50% - 7px)', top: 'calc(50% + 234px)' }}
              >
                <span className="font-black">Stacks</span>
              </motion.button>

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className={`relative w-[288px] h-[288px] rounded-full border-2 backdrop-blur ${isDark ? 'border-gray-700 bg-gray-900' : 'border-white bg-[#F2B8A2]'}`}>
                  <div className="absolute inset-9 rounded-full border-2 border-dashed border-white" />
                  <button
                    onClick={() => router.push('/home/current')}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-1 px-6 text-center rounded-full pointer-events-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white focus-visible:ring-offset-[#F2B8A2]"
                  >
                    <span className="text-base uppercase tracking-[0.2em] font-black text-white">Current Halo</span>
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
                          className={`px-3 py-2 rounded-full text-sm font-black shadow border-2 backdrop-blur hover:scale-105 ${isDark ? 'bg-gray-900 border-gray-700 text-white' : 'bg-[#F2B8A2] border-white text-white'}`}
                          whileHover={{ scale: 1.05 }}
                          transition={{ type: 'spring', stiffness: 240, damping: 18 }}
                        >
                          <span className="font-black">{halo.name}</span>
                        </motion.button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
