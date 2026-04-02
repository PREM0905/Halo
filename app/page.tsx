"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useMotionValue, useSpring, useTransform, animate } from 'framer-motion';
import { ArrowRight, Ghost, Sun, History, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

// --- Sub-components ---

function NoiseBackground() {
    return (
        <div className="pointer-events-none absolute inset-0 z-[1] opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
    );
}

function CirclesPreviewSection() {
    const rings = [140, 200, 260, 320];
    const nodes = [
        { label: 'Stories', radius: 320, size: 56, duration: 36 },
        { label: 'Live', radius: 260, size: 48, duration: 30 },
        { label: 'Chats', radius: 200, size: 44, duration: 26 },
        { label: 'Nearby', radius: 140, size: 40, duration: 22 },
    ];
    return (
        <div className="relative flex items-center justify-center h-[560px] w-full">
            <div className="absolute inset-0 opacity-15">
                <svg viewBox="-400 -400 800 800" className="w-full h-full">
                    {rings.map(r => (
                        <circle key={r} cx="0" cy="0" r={r} className="fill-none stroke-white/30" strokeDasharray="4 10" />
                    ))}
                </svg>
            </div>
            {nodes.map((n) => (
                <motion.div key={n.label} className="absolute z-0" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: n.duration, ease: 'linear' }} style={{ transformOrigin: 'center' }}>
                    <div style={{ transform: `translate(${n.radius}px, 0px)` }} className="relative">
                        <div className="rounded-full border-2 border-white/80 shadow-[0_0_20px_rgba(255,255,255,0.08)] bg-transparent" style={{ width: n.size, height: n.size }} />
                        <div className="absolute left-1/2 top-full -translate-x-1/2 mt-2 text-xs tracking-widest uppercase text-stone-300">{n.label}</div>
                    </div>
                </motion.div>
            ))}
            <div className="absolute z-10 text-center pointer-events-none">
                <h3 className="text-2xl font-bold whitespace-nowrap">Halo Circles</h3>
                <p className="text-stone-300 max-w-md leading-snug text-center">
                    <span className="block">Glimpse the orbit: moments appear, glow, and fade —</span>
                    <span className="block">then make room for the next.</span>
                </p>
            </div>
        </div>
    );
}

function IconBadge({ icon: Icon, text }: { icon: React.ComponentType<{ className?: string }>; text: string }) {
    return (
        <div className="flex flex-col items-center gap-3">
            <div className="p-3 rounded-full border bg-white dark:bg-gray-900 border-stone-200 dark:border-gray-700 shadow">
                <Icon className="w-6 h-6" />
            </div>
            <span className="text-xs uppercase tracking-widest">{text}</span>
        </div>
    );
}

function AuthSection() {
    const [mounted, setMounted] = useState(false);
    const router = useRouter();
    const [showSignIn, setShowSignIn] = useState(false);
    const [isSignUp, setIsSignUp] = useState(true);
    const [formData, setFormData] = useState({ username: "", email: "" });
    const [loading, setLoading] = useState(false);
<<<<<<< HEAD
    const [error, setError] = useState("");
=======
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
<<<<<<< HEAD
        setError("");
        
        try {
            // Use Supabase auth instead of custom endpoint
            const { supabase } = await import('@/lib/supabase');
            
            // Sign up with email (passwordless)
            const { data, error: authError } = await supabase.auth.signInWithOtp({
                email: formData.email,
                options: {
                    data: {
                        username: formData.username,
                        display_name: formData.username
                    }
                }
            });
            
            if (authError) {
                setError(authError.message);
                return;
            }
            
            // Show success message
            setError("");
            alert(`Check your email (${formData.email}) for the magic link!`);
            setShowSignIn(false);
            
        } catch (err: any) {
            console.error('Auth error:', err);
            setError(err.message || 'Authentication failed. Please try again.');
=======
        try {
            const response = await fetch('/api/users/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('userId', data.user._id);
                localStorage.setItem('username', data.user.username);
                router.push('/home');
            } else {
                alert('Authentication failed.');
            }
        } catch (err) {
            console.error(err);
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
        } finally {
            setLoading(false);
        }
    };

    const handleGuest = () => {
        localStorage.setItem('userId', `guest_${Date.now()}`);
        localStorage.setItem('username', `Guest${Math.floor(Math.random() * 9999)}`);
        router.push('/home');
    };

    if (!mounted) return null;

    return (
        <div className="w-full h-full flex items-center justify-center">
            <div className="flex flex-col items-center text-center px-4 w-full max-w-4xl">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    onAnimationComplete={() => {
                        const element = document.querySelector('.hero-badge');
                        if (element) (element as HTMLElement).style.transform = 'none';
                    }}
                    className="hero-badge mb-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-white/10 border-white/20 backdrop-blur"
                >
                    <Sun className="w-4 h-4" />
                    <span className="text-sm">All social in one orbit</span>
                </motion.div>
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    onAnimationComplete={() => {
                        const element = document.querySelector('.hero-heading');
                        if (element) (element as HTMLElement).style.transform = 'none';
                    }}
                    className="hero-heading text-3xl md:text-5xl font-serif tracking-tight mb-2 text-white"
                >
                    Stories, chats, and lives — reimagined
                </motion.h2>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    onAnimationComplete={() => {
                        const element = document.querySelector('.hero-subtitle');
                        if (element) (element as HTMLElement).style.transform = 'none';
                    }}
                    className="hero-subtitle text-base md:text-lg text-stone-300 mb-6 max-w-xl"
                >
                    Everything you do across apps, woven into temporary Halo circles. No clutter. Just moments.
                </motion.p>
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    onAnimationComplete={() => {
                        const element = document.querySelector('.hero-cta');
                        if (element) (element as HTMLElement).style.transform = 'none';
                    }}
                    className="hero-cta flex flex-col gap-4 items-center"
                >
                    <button onClick={() => setShowSignIn(true)} className="flex items-center gap-3 px-8 py-4 rounded-full text-lg shadow-lg bg-gradient-to-r from-orange-400 to-pink-400 text-white dark:from-white dark:to-white dark:text-black">
                        Enter Your Halo <ArrowRight />
                    </button>
                    <button onClick={handleGuest} className="flex items-center gap-2 px-6 py-2.5 text-sm text-stone-600 dark:text-stone-300">
                        <Ghost className="w-4 h-4" /> Continue as Guest
                    </button>
                </motion.div>

                {showSignIn && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative rounded-3xl p-8 max-w-md w-full bg-white dark:bg-gray-900">
                            <button
                                onClick={() => setShowSignIn(false)}
                                aria-label="Back"
                                className="absolute left-4 top-4 p-2 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 text-black dark:text-white hover:bg-black/10 dark:hover:bg-white/20"
                            >
                                <ArrowLeft className="w-5 h-5" />
                            </button>
                            <h3 className="text-2xl font-bold mb-6 mt-6">{isSignUp ? 'Join Halo' : 'Welcome Back'}</h3>
<<<<<<< HEAD
                            
                            {error && (
                                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                                    {error}
                                </div>
                            )}
                            
                            <form onSubmit={handleAuth} className="space-y-4">
                                <input 
                                    type="text" 
                                    placeholder="Username" 
                                    value={formData.username}
                                    onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
                                    className="w-full p-3 rounded-xl border dark:bg-gray-800" 
                                    required 
                                    disabled={loading}
                                />
                                <input 
                                    type="email" 
                                    placeholder="Email" 
                                    value={formData.email}
                                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                    className="w-full p-3 rounded-xl border dark:bg-gray-800" 
                                    required 
                                    disabled={loading}
                                />
                                <button 
                                    type="submit"
                                    disabled={loading || !formData.username.trim() || !formData.email.trim()}
                                    className="w-full py-3 rounded-xl bg-orange-400 text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Sending Magic Link...
                                        </>
                                    ) : (
                                        'Send Magic Link'
                                    )}
                                </button>
                            </form>
                            
                            <p className="text-xs text-gray-500 mt-4 text-center">
                                We'll send you a magic link to sign in without a password.
                            </p>
=======
                            <form onSubmit={handleAuth} className="space-y-4">
                                <input type="text" placeholder="Username" className="w-full p-3 rounded-xl border dark:bg-gray-800" required />
                                <input type="email" placeholder="Email" className="w-full p-3 rounded-xl border dark:bg-gray-800" required />
                                <button className="w-full py-3 rounded-xl bg-orange-400 text-white">Submit</button>
                            </form>
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
                        </motion.div>
                    </motion.div>
                )}

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    onAnimationComplete={() => {
                        const element = document.querySelector('.hero-icons');
                        if (element) (element as HTMLElement).style.transform = 'none';
                    }}
                    className="hero-icons mt-8 flex justify-center gap-8 text-stone-500 dark:text-stone-400"
                >
                    <IconBadge icon={Ghost} text="Ghost Mode" />
                    <IconBadge icon={History} text="Time Travel" />
                    <IconBadge icon={SlidersHorizontal} text="Orbit" />
                </motion.div>
            </div>
        </div>
    );
}

// --- Main Page Component ---

export default function LandingPage() {
    // 1. All Hooks must be inside the component body
    const [mounted, setMounted] = useState(false);
<<<<<<< HEAD
    const [onboardingStep, setOnboardingStep] = useState<'hero' | 'preview' | 'auth'>('hero');
    const [onboardingDone, setOnboardingDone] = useState(false);
=======
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
    const containerRef = useRef<HTMLDivElement | null>(null);
    // const wheelIdleTimer = useRef<NodeJS.Timeout | null>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const cursor = useMotionValue(0);
    const [cursorDeg, setCursorDeg] = useState(0);
    const [lockedIndex, setLockedIndex] = useState<number | null>(null);

    useEffect(() => {
        setMounted(true);
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX / window.innerWidth - 0.5);
            mouseY.set(e.clientY / window.innerHeight - 0.5);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    useEffect(() => {
        const unsub = cursor.on('change', (v) => setCursorDeg(v));
        return () => { if (unsub) unsub(); };
    }, [cursor]);

    const haloX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-50, 50]), { stiffness: 100, damping: 30 });
    const haloY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-50, 50]), { stiffness: 100, damping: 30 });

    const items = useMemo(() => [
        // Topmost element (0°): Halo title + subtitle
        { key: 'hero', node: <HeroSection haloX={haloX} haloY={haloY} /> },
        // Second clockwise: Explainer + Auth (signup/login)
        { key: 'uth', node: <AuthSection /> },
        // Third: Circles preview illustration (no white blocks)
        { key: 'preview', node: <CirclesPreviewSection /> },
    ], [haloX, haloY]);

    const radius = 900;
    const positions = useMemo(() => {
        const step = 360 / items.length;
        return items.map((_, i) => ({ angle: i * step }));
    }, [items]);

    // Keyboard-based traversal: ArrowDown (clockwise), ArrowUp (anticlockwise)
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showHints, setShowHints] = useState(true);
    const wheelLockRef = useRef(false);
    const goToIndex = useCallback((i: number) => {
        const idx = (i % items.length + items.length) % items.length;
        setCurrentIndex(idx);
        animate(cursor, positions[idx].angle, { type: 'spring', stiffness: 60, damping: 28 });
    }, [items.length, cursor, positions]);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
<<<<<<< HEAD
            // Block keyboard navigation during onboarding
            if (!onboardingDone) {
                e.preventDefault();
                return;
            }
=======
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
            if (e.key === 'ArrowDown') { e.preventDefault(); setShowHints(false); goToIndex(currentIndex + 1); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); setShowHints(false); goToIndex(currentIndex - 1); }
            else if (e.key === 'Home') { e.preventDefault(); setShowHints(false); goToIndex(0); }
            else if (e.key === 'End') { e.preventDefault(); setShowHints(false); goToIndex(items.length - 1); }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
<<<<<<< HEAD
    }, [currentIndex, goToIndex, items.length, onboardingDone]);

    // ====== AUTOMATIC ONBOARDING FLOW ======
    // Hero (1.5s) → Preview (3s) → Auth (permanent)
    useEffect(() => {
        // Skip if hash present (user navigated directly)
        if (window.location.hash) {
            setOnboardingDone(true);
            return;
        }

        // Step 1: Hero is shown by default (index 0)
        // After 1.5s → go to Preview
        const timer1 = setTimeout(() => {
            setOnboardingStep('preview');
            const previewIdx = items.findIndex(it => it.key === 'preview');
            if (previewIdx >= 0) {
                setCurrentIndex(previewIdx);
                animate(cursor, positions[previewIdx].angle, { type: 'spring', stiffness: 60, damping: 28 });
            }
        }, 1500);

        // After 1.5s + 3s = 4.5s → go to Auth
        const timer2 = setTimeout(() => {
            setOnboardingStep('auth');
            const authIdx = items.findIndex(it => it.key === 'uth');
            if (authIdx >= 0) {
                setCurrentIndex(authIdx);
                animate(cursor, positions[authIdx].angle, { type: 'spring', stiffness: 60, damping: 28 });
            }
            setOnboardingDone(true);
        }, 4500);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, [items, positions, cursor]);
=======
    }, [currentIndex, goToIndex, items.length]);
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08

    // Hash routing: on load and on hashchange, jump to section if key matches
    useEffect(() => {
        const jumpToHash = () => {
            const h = window.location.hash.replace('#', '');
            if (!h) return;
            const idx = items.findIndex(it => it.key === h);
            if (idx >= 0) {
                setCurrentIndex(idx);
                animate(cursor, positions[idx].angle, { type: 'spring', stiffness: 60, damping: 28 });
            }
        };
        jumpToHash();
        window.addEventListener('hashchange', jumpToHash);
        return () => window.removeEventListener('hashchange', jumpToHash);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [items.map(it => it.key).join('|')]);

    // Wheel scrolling disabled (use keyboard navigation instead)
    useEffect(() => {
        // No-op to keep effect dependencies stable
    }, []);

    // Lock to the current keyboard-selected index and sync hash for deterministic snapping
    useEffect(() => {
        setLockedIndex(currentIndex);
        const key = items[currentIndex]?.key;
        if (key) {
            const url = `#${key}`;
            if (window.location.hash !== url) {
                window.history.replaceState(null, '', url);
            }
        }
    }, [currentIndex, items]);

    useEffect(() => {
        if (lockedIndex != null) {
            animate(cursor, positions[lockedIndex].angle, { type: 'spring', stiffness: 55, damping: 30 });
        }
    }, [lockedIndex, positions, cursor]);

    const cam = useMemo(() => {
        if (lockedIndex != null) {
            const angle = positions[lockedIndex].angle;
            const tx = -Math.cos((angle * Math.PI) / 180) * radius;
            const ty = -Math.sin((angle * Math.PI) / 180) * radius;
            return { tx, ty, scale: 1.0 };
        }
        // idle/parallax state follows cursor at a reduced radius
        const angle = cursorDeg;
        const tx = -Math.cos((angle * Math.PI) / 180) * radius * 0.45;
        const ty = -Math.sin((angle * Math.PI) / 180) * radius * 0.45;
        return { tx, ty, scale: 1.0 };
    }, [cursorDeg, lockedIndex, positions]);

    return (
        <main ref={containerRef} className="min-h-screen h-screen bg-stone-950 text-white overflow-hidden relative">
<<<<<<< HEAD
            {/* Block all interactions during onboarding */}
            {!onboardingDone && (
                <div className="fixed inset-0 z-[200]" style={{ pointerEvents: 'auto' }} />
            )}
            
            <div className="absolute top-4 right-4 z-50"><ThemeToggle /></div>
            {/* On-screen navigation hints - hidden during onboarding */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: (showHints && onboardingDone) ? 0.9 : 0, y: (showHints && onboardingDone) ? 0 : 10 }}
=======
            <div className="absolute top-4 right-4 z-50"><ThemeToggle /></div>
            {/* On-screen navigation hints */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: showHints ? 0.9 : 0, y: showHints ? 0 : 10 }}
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
                transition={{ duration: 0.3 }}
                className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-40 text-sm text-stone-100 bg-stone-900/70 border border-stone-700 rounded-full px-4 py-2 shadow-md"
            >
                Use ↑ / ↓ to move • Home = Scroll to top • End = Scroll to bottom • Scroll wheel works
            </motion.div>

            <section className="relative h-full w-full flex items-center justify-center">
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div style={{ x: haloX, y: haloY }} className="w-[900px] h-[900px] rounded-full bg-gradient-to-tr from-orange-300 via-rose-300 to-amber-200 blur-[140px] opacity-65" />
                </div>

                <div className="relative w-[2000px] h-[2000px]">
                    <motion.div animate={{ x: cam.tx, y: cam.ty, scale: cam.scale }} transition={{ type: 'spring', stiffness: 60, damping: 26 }} className="absolute inset-0 origin-center">
                        {positions.map((pos, i) => {
                            const aRad = (pos.angle * Math.PI) / 180;
                            const bx = Math.cos(aRad) * radius;
                            const by = Math.sin(aRad) * radius;
                            const d = Math.abs((((cursorDeg - pos.angle + 540) % 360) - 180));
                            const t = Math.max(0, 1 - d / 90);
                            const sc = (lockedIndex === i ? 1.06 : 0.9 + 0.15 * t);
                            const op = lockedIndex != null ? (lockedIndex === i ? 1 : 0) : 0.65 + 0.35 * t;

                            return (
                                <div 
                                    key={items[i].key} 
<<<<<<< HEAD
=======
                                    id={items[i].key}
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
                                    className="absolute left-1/2 top-1/2" 
                                    style={{ 
                                        // 2. Using mounted check for hydration safety
                                        transform: mounted 
                                            ? `translate(-50%, -50%) translate(${bx}px, ${by}px) scale(${sc})` 
                                            : `translate(-50%, -50%) scale(0.9)`, 
                                        opacity: mounted ? op : 0, 
                                        pointerEvents: (mounted && op !== 0) ? 'auto' : 'none' 
                                    }}
                                >
                                    <div className="w-full max-w-[720px] px-4 pointer-events-auto flex items-center justify-center min-h-screen mx-auto text-center">
                                        {items[i].node}
                                    </div>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>
        </main>
    );
}

// --- Other Sections ---
function HeroSection({ haloX, haloY }: { haloX: any; haloY: any }) {
    return (
        <div className="w-full h-full flex items-center justify-center text-center">
            <NoiseBackground />
            <div className="flex flex-col items-center w-full max-w-4xl gap-3">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    onAnimationComplete={() => {
                        const element = document.querySelector('#hero h1');
                        if (element) (element as HTMLElement).style.transform = 'none';
                    }}
                    className="text-7xl md:text-8xl font-black tracking-tighter mb-0 text-white"
                >
                    Halo
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    onAnimationComplete={() => {
                        const element = document.querySelector('#hero p');
                        if (element) (element as HTMLElement).style.transform = 'none';
                    }}
                    className="text-lg md:text-2xl text-stone-300 max-w-2xl"
                >
                    Temporary circles. Real moments. No history, no pressure — just vibes.
                </motion.p>
            </div>
        </div>
    );
}