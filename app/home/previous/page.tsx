"use client";

import { useMemo, useState, useEffect, useRef } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import Globe3D from '@/components/Globe3D';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

type HaloType = 'Food' | 'Tech' | 'Non-Tech';

type PrevHalo = {
  id: string;
  name: string;
  type: HaloType;
  joinedAt?: string;
};

const samplePrev: PrevHalo[] = [
  { id: 'p1', name: 'Byte & Brew 2025', type: 'Tech', joinedAt: '2025-12-02' },
  { id: 'p2', name: 'Open Mic Fridays', type: 'Non-Tech', joinedAt: '2025-11-14' },
  { id: 'p3', name: 'Sushi Meetup', type: 'Food', joinedAt: '2025-10-08' },
  { id: 'p4', name: 'Campus Demo Day', type: 'Tech', joinedAt: '2025-09-20' },
];

export default function PreviousHaloPage() {
  const { theme } = useTheme();
  const router = useRouter();
  const [filter, setFilter] = useState<'All' | HaloType>('All');
  const [items] = useState<PrevHalo[]>(samplePrev);

  const filtered = useMemo(
    () => (filter === 'All' ? items : items.filter(i => i.type === filter)),
    [filter, items]
  );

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

      <main className={`relative z-10 min-h-screen ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}>
        <div className="max-w-5xl mx-auto px-6 py-12">
          <header className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push('/orbits')}
                aria-label="Back"
                className={`p-2 rounded-full border shadow ${isDark ? 'bg-gray-900 border-gray-700 text-gray-200' : 'bg-white/25 backdrop-blur-xl border-black/10 text-[#1a1a1a]'}`}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <h1 className="text-3xl md:text-4xl font-extrabold">Previous Halos</h1>
            </div>
            <select
              value={filter}
              onChange={e => setFilter(e.target.value as any)}
              className={`px-3 py-2 rounded-xl border text-sm ${isDark ? 'bg-gray-900 border-gray-700 text-gray-100' : 'bg-white/80 backdrop-blur border-black/10 text-[#1a1a1a]'}`}
            >
              <option>All</option>
              <option>Food</option>
              <option>Tech</option>
              <option>Non-Tech</option>
            </select>
          </header>

        {filtered.length === 0 ? (
          <div className={`text-center py-16 rounded-3xl border-2 border-dashed ${isDark ? 'bg-gray-900/40 border-gray-800 text-gray-400' : 'bg-white/20 border-white/60 text-white/80'}`}>
=======
  return (
    <main className={`min-h-screen font-sans ${theme === 'dark' ? 'bg-black text-white' : theme === 'light' ? 'bg-white text-black' : ''}`}>
      <div className="max-w-5xl mx-auto px-6 py-12">
        <header className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/home')}
              aria-label="Back"
              className={`p-2 rounded-xl border ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-300'}`}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-3xl md:text-4xl font-extrabold">Previous Halos</h1>
          </div>
          <select
            value={filter}
            onChange={e => setFilter(e.target.value as any)}
            className={`px-3 py-2 rounded-xl border text-sm ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-300'}`}
          >
            <option>All</option>
            <option>Food</option>
            <option>Tech</option>
            <option>Non-Tech</option>
          </select>
        </header>

        {filtered.length === 0 ? (
          <div className={`text-center py-16 rounded-3xl border-2 border-dashed ${theme === 'dark' ? 'bg-gray-900/40 border-gray-800 text-gray-400' : 'bg-gray-50 border-gray-200 text-gray-500'}`}>
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
            No previous halos match the filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <div className="flex gap-6 pb-2">
              {filtered.map(h => (
                <div key={h.id} className="flex flex-col items-center min-w-[110px]">
<<<<<<< HEAD
                  {/* Outer ring */}
                  <div className={`w-20 h-20 rounded-full p-[3px] ${isDark ? 'bg-gradient-to-tr from-gray-600 to-gray-400' : 'bg-[#F2B8A2]'}`}>
                    {/* Inner circle */}
                    <div className={`w-full h-full rounded-full flex items-center justify-center border-2 ${isDark ? 'bg-black border-white/40' : 'bg-[#F2B8A2] border-white'}`}>
                      <span className={`text-xs font-bold ${isDark ? 'text-gray-300' : 'text-white'}`}>{h.type}</span>
=======
                  <div className={`w-20 h-20 rounded-full p-[3px] ${theme === 'dark' ? 'bg-gradient-to-tr from-gray-600 to-gray-400' : 'bg-gradient-to-tr from-gray-300 to-gray-100'}`}>
                    <div className={`w-full h-full rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
                      <span className={`text-xs font-bold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{h.type}</span>
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
                    </div>
                  </div>
                  <div className="mt-2 text-center">
                    <div className="text-sm font-bold opacity-80 max-w-[110px] truncate">{h.name}</div>
                    {h.joinedAt && (
<<<<<<< HEAD
                      <div className={`text-xs opacity-60 ${isDark ? 'text-gray-400' : 'text-white/80'}`}>{new Date(h.joinedAt).toLocaleDateString()}</div>
=======
                      <div className={`text-xs opacity-60 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{new Date(h.joinedAt).toLocaleDateString()}</div>
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Globe: Previous halo locations (focused on North India) */}
        <div className="mt-10">
          <h2 className="text-xl font-extrabold mb-3">Where you’ve been</h2>
          <Globe3D theme={theme} items={filtered} />
        </div>
      </div>
<<<<<<< HEAD
      </main>
    </div>
=======
    </main>
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
  );
}

function Globe({ theme, items }: { theme: string | undefined; items: { name: string; joinedAt?: string; type: string }[] }) {
  // Basic orthographic projection with drag rotate
  const [center, setCenter] = useState<{ lon0: number; lat0: number }>({ lon0: 78, lat0: 25 }); // Center over North India
  const [drag, setDrag] = useState<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 });
  const [zoom, setZoom] = useState(1); // wheel zoom
  const [hover, setHover] = useState<{ x: number; y: number; text: string } | null>(null);

  const R = 220; // base radius in px
  const size = 520; // svg size
  const cx = size / 2, cy = size / 2;

  // Example locations in North India; in a real app derive from items with lat/lon
  const locations: Array<{ name: string; lat: number; lon: number }> = [
    { name: 'Delhi', lat: 28.6139, lon: 77.2090 },
    { name: 'Jaipur', lat: 26.9124, lon: 75.7873 },
    { name: 'Lucknow', lat: 26.8467, lon: 80.9462 },
    { name: 'Chandigarh', lat: 30.7333, lon: 76.7794 },
    { name: 'Dehradun', lat: 30.3165, lon: 78.0322 },
  ];

  const project = (lat: number, lon: number) => {
    const φ = (lat * Math.PI) / 180;
    const λ = (lon * Math.PI) / 180;
    const φ0 = (center.lat0 * Math.PI) / 180;
    const λ0 = (center.lon0 * Math.PI) / 180;
    const λ_ = λ - λ0;
    const cosφ = Math.cos(φ), sinφ = Math.sin(φ);
    const cosφ0 = Math.cos(φ0), sinφ0 = Math.sin(φ0);
    const cosc = sinφ0 * sinφ + cosφ0 * cosφ * Math.cos(λ_);
    if (cosc <= 0) return null; // far side
    const r = R * zoom;
    const x = r * cosφ * Math.sin(λ_) ;
    const y = r * (cosφ0 * sinφ - sinφ0 * cosφ * Math.cos(λ_));
    return { x: cx + x, y: cy - y };
  };

  const graticule = () => {
    const meridians = [] as any[];
    for (let lon = -150; lon <= 180; lon += 30) {
      const pts: Array<{ x: number; y: number }> = [];
      for (let lat = -80; lat <= 80; lat += 2) {
        const p = project(lat, lon);
        if (p) pts.push(p);
      }
      if (pts.length > 1) {
        const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
        meridians.push(<path key={`m${lon}`} d={d} fill="none" stroke={theme === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.2)'} strokeWidth={1} />);
      }
    }
    const parallels = [] as any[];
    for (let lat = -60; lat <= 60; lat += 15) {
      const pts: Array<{ x: number; y: number }> = [];
      for (let lon = -180; lon <= 180; lon += 2) {
        const p = project(lat, lon);
        if (p) pts.push(p);
      }
      if (pts.length > 1) {
        const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
        parallels.push(<path key={`p${lat}`} d={d} fill="none" stroke={theme === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.2)'} strokeWidth={1} />);
      }
    }
    return [meridians, parallels];
  };

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    (e.currentTarget as SVGElement).setPointerCapture(e.pointerId);
    setDrag({ active: true, x: e.clientX, y: e.clientY });
  };
  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drag.active) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    // scale deltas to degrees
    setCenter(c => ({ lon0: c.lon0 - dx * 0.2, lat0: Math.max(-80, Math.min(80, c.lat0 + dy * 0.2)) }));
    setDrag({ active: true, x: e.clientX, y: e.clientY });
  };
  const onPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    (e.currentTarget as SVGElement).releasePointerCapture(e.pointerId);
    setDrag({ active: false, x: 0, y: 0 });
  };

  const [meridians, parallels] = graticule();

  const typeColor = (t: string) => t === 'Food' ? (theme === 'dark' ? '#fb923c' : '#ea580c') : t === 'Tech' ? (theme === 'dark' ? '#60a5fa' : '#2563eb') : (theme === 'dark' ? '#c084fc' : '#7c3aed');

  const onWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.08 : 0.08;
    setZoom(z => Math.min(2, Math.max(0.7, z + delta)));
  };

  return (
    <div className={`rounded-3xl border overflow-hidden ${theme === 'dark' ? 'bg-gray-950 border-gray-800' : 'bg-white border-gray-200'}`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onWheel={onWheel}
        className="block mx-auto touch-none"
      >
        {/* Ocean */}
        <circle cx={cx} cy={cy} r={R} fill={theme === 'dark' ? '#0a0a0a' : '#f3f4f6'} stroke={theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'} />

        {/* Rough land outlines (South Asia focus, very simplified) */}
        {(() => {
          const landPolys: Array<Array<{ lat: number; lon: number }>> = [
            [
              { lat: 23, lon: 68 }, { lat: 21, lon: 72 }, { lat: 17, lon: 73 }, { lat: 12, lon: 74 },
              { lat: 10, lon: 76 }, { lat: 13, lon: 80 }, { lat: 17, lon: 83 }, { lat: 21, lon: 87 },
              { lat: 22.5, lon: 88.5 }, { lat: 24, lon: 88 }, { lat: 26, lon: 91 }, { lat: 28, lon: 92 },
              { lat: 31, lon: 88 }, { lat: 33, lon: 81 }, { lat: 31, lon: 76 }, { lat: 28, lon: 72 },
              { lat: 24, lon: 70 }
            ],
            [
              { lat: 24, lon: 66 }, { lat: 26, lon: 64 }, { lat: 28, lon: 63 }, { lat: 30, lon: 66 },
              { lat: 28, lon: 70 }, { lat: 26, lon: 68 }
            ],
            [
              { lat: 25.5, lon: 88.5 }, { lat: 24, lon: 89.5 }, { lat: 23, lon: 90.5 }, { lat: 22, lon: 91.5 },
              { lat: 23.5, lon: 91.8 }, { lat: 24.5, lon: 91 }
            ],
          ];

          const landFill = theme === 'dark' ? '#1f2937' : '#d1d5db';
          const landStroke = theme === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.2)';

          const toPath = (poly: Array<{ lat: number; lon: number }>) => {
            let d = '';
            let penDown = false;
            for (let i = 0; i < poly.length; i++) {
              const p = project(poly[i].lat, poly[i].lon);
              if (!p) { penDown = false; continue; }
              if (!penDown) { d += `M${p.x.toFixed(1)},${p.y.toFixed(1)}`; penDown = true; }
              else { d += `L${p.x.toFixed(1)},${p.y.toFixed(1)}`; }
            }
            return d;
          };

          return landPolys.map((poly, idx) => {
            const d = toPath(poly);
            return <path key={`land${idx}`} d={d} fill={landFill} stroke={landStroke} strokeWidth={1} opacity={0.9} />;
          });
        })()}

        {/* Graticule */}
        {meridians}
        {parallels}
        {/* Locations mapped to items (cycle through North India coords) */}
        {items.map((it, idx) => {
          const loc = locations[idx % locations.length];
          const p = project(loc.lat, loc.lon);
          if (!p) return null;
          const color = typeColor(it.type);
          const dt = it.joinedAt ? new Date(it.joinedAt).toLocaleDateString() : 'Upcoming';
          const label = `${it.name}\n${dt} • ${loc.name}`;
          return (
            <g key={`${it.name}-${idx}`}
               onMouseEnter={() => setHover({ x: p.x, y: p.y, text: label })}
               onMouseLeave={() => setHover(null)}
            >
              <circle cx={p.x} cy={p.y} r={6} fill={color} stroke={theme === 'dark' ? '#0a0a0a' : '#f3f4f6'} strokeWidth={1} />
            </g>
          );
        })}
      </svg>
      {hover && (
        <div className="pointer-events-none" style={{ position: 'relative', height: 0 }}>
          <div
            className={`absolute text-xs whitespace-pre rounded-md px-2 py-1 shadow ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-800 border border-gray-200'}`}
            style={{ left: hover.x + 8, top: hover.y - size + 8 }}
          >
            {hover.text}
          </div>
        </div>
      )}
      <div className={`px-4 py-2 text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Tip: drag to rotate, scroll to zoom. Centered on North India by default.</div>
    </div>
  );
}
