"use client";

import { useState } from 'react';
import useSWR, { mutate } from 'swr';
import { useParams, useRouter } from 'next/navigation'; // Correct import
import { ArrowLeft, Edit2, UserPlus, UserCheck, Shield, Flame, MapPin, Ghost, Trophy, Users } from 'lucide-react';
import Link from 'next/link';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ProfilePage() {
    const params = useParams();
    const router = useRouter();
    const id = params?.id as string;

    const { data, error, isLoading } = useSWR(id ? `/api/users/${id}` : null, fetcher);

    // Mock "Me" ID for hackathon - in real app this comes from session
    // We assume if I visit my own profile, I am me. 
    // For demo, we can just say if the profile username is 'CozyExplorer', it's ME.
    const isMe = data?.data?.username === 'CozyExplorer';

    // Optimistic UI for Ghost Mode
    const [isGhost, setIsGhost] = useState(false);

    if (isLoading) return <div className="min-h-screen flex items-center justify-center text-stone-400">Loading Profile...</div>;
    if (error || !data?.success) return <div className="min-h-screen flex items-center justify-center text-stone-500">User not found.</div>;

    const user = data.data;

    const toggleGhost = async () => {
        setIsGhost(!isGhost);
        await fetch('/api/users/update', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: user.id, isGhostMode: !isGhost })
        });
        mutate(`/api/users/${id}`);
    };

    return (
        <main className="min-h-screen bg-[#FDFCF8] pb-24">
            {/* Header / Nav */}
            <div className="p-4 flex items-center justify-between">
                <Link href="/" className="p-2 bg-white rounded-full shadow-sm text-stone-600">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                {isMe && (
                    <button className="p-2 bg-stone-100 rounded-full text-stone-600">
                        <Edit2 className="w-4 h-4" />
                    </button>
                )}
            </div>

            {/* Gamer Card Profile Header */}
            <div className="px-6 pt-4 pb-8">
                <div className="bg-gradient-to-br from-stone-100 to-white border border-stone-200 shadow-xl rounded-[2.5rem] p-8 relative overflow-hidden">
                    {/* Background Decor */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-rose-100 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>

                    <div className="relative z-10 flex flex-col items-center text-center">
                        <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-rose-400 to-orange-400 mb-4 shadow-lg shadow-rose-200">
                            <img src={user.avatar || `https://api.dicebear.com/7.x/notionists/svg?seed=${user.username}`} alt="Avatar" className="w-full h-full rounded-full bg-white object-cover" />
                        </div>

                        <h1 className="text-2xl font-black text-stone-800 mb-1 flex items-center gap-2">
                            {user.username}
                            {user.is_ghost_mode && <Ghost className="w-4 h-4 text-stone-400" />}
                        </h1>

                        <div className="flex flex-wrap justify-center gap-2 mb-4">
                            {(user.badges || ['Explorer']).map((badge: string, i: number) => (
                                <span key={i} className="px-3 py-1 bg-white rounded-full text-[10px] font-bold text-stone-500 uppercase tracking-wide border border-stone-100 shadow-sm">
                                    {badge}
                                </span>
                            ))}
                        </div>

                        <p className="text-stone-500 text-sm max-w-xs mb-6 leading-relaxed">
                            {user.bio || "Just vibing in the circle. 🌿"}
                        </p>

                        {/* Stats Row */}
                        <div className="flex items-center justify-center gap-8 w-full border-t border-stone-100 pt-6">
                            <div className="text-center">
                                <div className="text-lg font-black text-stone-800">{user.stats.circlesHosted}</div>
                                <div className="text-[10px] uppercase font-bold text-stone-400">Hosted</div>
                            </div>
                            <div className="text-center">
                                <div className="text-lg font-black text-rose-500">{user.stats.vibeScore}</div>
                                <div className="text-[10px] uppercase font-bold text-rose-300">Vibe Score</div>
                            </div>
                            <div className="text-center">
                                <div className="text-lg font-black text-stone-800">{user.stats.followers}</div>
                                <div className="text-[10px] uppercase font-bold text-stone-400">Tribe</div>
                            </div>
                        </div>

                        {/* Action Filter */}
                        {!isMe && (
                            <button className="mt-8 w-full py-3 bg-stone-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-stone-200 transform active:scale-95 transition-all">
                                <UserPlus className="w-4 h-4" />
                                Join Tribe
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Ghost Mode Toggle (Me Only) */}
            {isMe && (
                <div className="px-6 mb-8">
                    <div className="bg-stone-50 p-4 rounded-3xl border border-stone-100 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                                <Ghost className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="text-sm font-bold text-stone-700">Ghost Mode</div>
                                <div className="text-xs text-stone-400">See circles without being seen</div>
                            </div>
                        </div>
                        <button
                            onClick={toggleGhost}
                            className={`w-12 h-7 rounded-full transition-colors relative ${user.is_ghost_mode ? 'bg-slate-800' : 'bg-stone-200'}`}
                        >
                            <div className={`w-5 h-5 bg-white rounded-full shadow-sm absolute top-1 transition-all ${user.is_ghost_mode ? 'left-6' : 'left-1'}`} />
                        </button>
                    </div>
                </div>
            )}

            {/* Vibe Stream Section */}
            <div className="pl-6">
                <h2 className="text-lg font-black text-stone-800 mb-4 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-orange-500" />
                    Recent Vibes
                </h2>

                {/* Horizontal Scroll Area */}
                <div className="flex overflow-x-auto pb-8 gap-4 pr-6 no-scrollbar">
                    {/* Placeholder Cards */}
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex-shrink-0 w-48 aspect-[3/4] bg-white rounded-3xl p-3 border border-stone-100 shadow-lg rotate-1 hover:rotate-0 transition-transform">
                            <div className="w-full h-32 bg-stone-100 rounded-2xl mb-3 overflow-hidden">
                                <img src={`https://source.unsplash.com/random/200x200?sunset,vibe&sig=${i}`} alt="Memory" className="w-full h-full object-cover" />
                            </div>
                            <div className="text-xs font-bold text-stone-700 mb-1">Sunset Chill {i}</div>
                            <div className="text-[10px] text-stone-400 flex items-center gap-1">
                                <MapPin className="w-3 h-3" /> Central Park
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
