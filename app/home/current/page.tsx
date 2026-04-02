"use client";

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';
import { useJoinedHaloContext } from '../JoinedHaloProvider';
import { Calendar, Clock, MapPin, Users, ArrowLeft } from 'lucide-react';

export default function CurrentHaloPage() {
  const { theme } = useTheme();
  const router = useRouter();
  const { joined } = useJoinedHaloContext();
  const isDark = theme === 'dark';

  const ordered = useMemo(() =>
    [...joined].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  , [joined]);

  return (
    <main className={`min-h-screen font-sans ${isDark ? 'bg-black text-white' : theme === 'light' ? 'bg-white text-black' : ''}`}>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <button
<<<<<<< HEAD
              onClick={() => router.push('/orbits')}
=======
              onClick={() => router.back()}
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
              className={`p-2 rounded-full border ${isDark ? 'border-white/20 hover:bg-white/10' : 'border-black/20 hover:bg-black/5'}`}
              aria-label="Back"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <h1 className="text-3xl font-extrabold">Current Halo</h1>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Everything you’ve joined, ready to re-enter.</p>
            </div>
          </div>
          {joined.length > 0 && (
            <div className={`px-3 py-1 rounded-full text-xs font-semibold ${isDark ? 'bg-white/10 border border-white/20' : 'bg-black/5 border border-black/15'}`}>
              {joined.length} active orbit{joined.length === 1 ? '' : 's'}
            </div>
          )}
        </header>

        {joined.length === 0 ? (
          <div className={`rounded-3xl border-2 border-dashed py-16 text-center ${isDark ? 'border-white/15 text-gray-400 bg-white/5' : 'border-black/15 text-gray-600 bg-black/5'}`}>
            No halos joined yet. Head to <button onClick={() => router.push('/home/nearby')} className="underline underline-offset-4">Nearby</button> and tap “Join”.
          </div>
        ) : (
          <>
            <section className={`rounded-3xl border px-6 py-6 mb-10 overflow-x-auto hide-scroll ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
              <div className="flex gap-5">
                {ordered.map(halo => (
                  <button
                    key={halo.id}
                    onClick={() => router.push(`/home/nearby/chat?id=${halo.id}`)}
                    className="flex flex-col items-center gap-3 min-w-[110px]"
                  >
                    <div className={`w-24 h-24 rounded-full flex items-center justify-center ${isDark ? 'bg-black' : 'bg-white'} text-xs font-semibold text-center px-3 whitespace-pre-line`}>
                      {halo.name.split(' ').slice(0,2).join('\n')}
                    </div>
                    <div className="text-xs opacity-70 text-center max-w-[110px] leading-snug">
                      {new Date(halo.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="grid gap-6 md:grid-cols-2">
              {ordered.map(halo => (
                <article key={halo.id} className={`rounded-3xl border p-6 transition ${isDark ? 'border-white/10 bg-white/5 hover:border-white/25' : 'border-black/10 bg-black/5 hover:border-black/20'}`}>
                  <header className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs uppercase tracking-wide opacity-60">{halo.type}</div>
                      <h2 className="text-lg font-semibold">{halo.name}</h2>
                    </div>
                    <button
                      onClick={() => router.push(`/home/nearby/chat?id=${halo.id}`)}
                      className={`text-xs px-3 py-1 rounded-full border ${isDark ? 'border-white/15 hover:bg-white/10' : 'border-black/15 hover:bg-black/10'}`}
                    >
                      Open chat
                    </button>
                  </header>
                  <dl className="mt-4 space-y-2 text-sm opacity-80">
                    <div className="flex items-center gap-2"><Calendar size={14} /> {new Date(halo.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', weekday: 'short' })}</div>
                    <div className="flex items-center gap-2"><Clock size={14} /> {halo.time}</div>
                    <div className="flex items-center gap-2"><MapPin size={14} /> {halo.location}</div>
                    <div className="flex items-center gap-2"><Users size={14} /> Hosted by {halo.host}</div>
                  </dl>
                  {halo.description && (
                    <p className="mt-4 text-sm opacity-70 leading-relaxed">{halo.description}</p>
                  )}
                </article>
              ))}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
