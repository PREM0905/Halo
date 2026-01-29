"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { ArrowLeft, RotateCw } from 'lucide-react';
import { motion } from 'framer-motion';

interface ScrapbookItem {
    circleName: string;
    date: string;
    topMessages: { content: string, type: string, senderName: string }[];
}

export default function ScrapbookPage() {
    const [scraps, setScraps] = useState<ScrapbookItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchScrapbook() {
            // Demo: fetch for "CozyExplorer" (demo@nowcircles.com)
            const { data } = await supabase
                .from('users')
                .select('scrapbook, public_scrapbook') // support both column names
                // User said "alter table users add column if not exists scrapbook jsonb" in last turn. 
                // Wait, previous turn *also* said "public_scrapbook". And I wrote "public_scrapbook" in profile.
                // The last SQL I gave user said "add column scrapbook jsonb".
                // I should check BOTH or assume 'scrapbook'. Let's include both in select just in case.
                .eq('email', 'demo@nowcircles.com')
                .single();

            // Merge both possibilities just to be safe
            const d = data as any;
            const items = (d?.scrapbook || d?.public_scrapbook || []) as ScrapbookItem[];
            setScraps(items.reverse()); // Newest first
            setLoading(false);
        }
        fetchScrapbook();
    }, []);

    return (
        <main className="min-h-screen bg-[#FDFCF8] p-4 md:p-8">
            <header className="flex items-center gap-4 mb-12">
                <Link href="/home" className="p-3 bg-white border border-stone-200 rounded-full text-stone-600 hover:shadow-md transition-all">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-3xl font-black text-stone-800">Sunset Scrapbook</h1>
                    <p className="text-stone-500">Memories from faded circles.</p>
                </div>
            </header>

            {loading ? (
                <div className="flex justify-center p-20 text-stone-300 animate-pulse">Loading memories...</div>
            ) : scraps.length === 0 ? (
                <div className="text-center py-20 bg-stone-100 rounded-[3rem]">
                    <div className="text-4xl mb-4">🌫️</div>
                    <h3 className="text-xl font-bold text-stone-600">No Memories Yet</h3>
                    <p className="text-stone-400 max-w-xs mx-auto mt-2">Join a circle. When it expires, the best moments will appear here.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {scraps.map((scrap, i) => (
                        <Polaroid key={i} item={scrap} index={i} />
                    ))}
                </div>
            )}
        </main>
    );
}

function Polaroid({ item, index }: { item: ScrapbookItem, index: number }) {
    // Random rotation for realism
    const rotate = index % 2 === 0 ? 2 : -2;

    // Find an image message for cover, or use placeholder
    const coverImage = item.topMessages.find(m => m.type === 'image')?.content
        || `https://source.unsplash.com/random/400x300?sunset&sig=${index}`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-white p-4 pb-12 shadow-xl shadow-stone-200 transform rotate-${rotate} hover:rotate-0 hover:scale-105 transition-all duration-300 border border-stone-100`}
        >
            <div className="aspect-square bg-stone-100 mb-4 overflow-hidden filter sepia-[0.2]">
                <img src={coverImage} alt="Memory" className="w-full h-full object-cover" />
            </div>

            <div className="font-handwriting text-center">
                <h3 className="font-bold text-stone-800 text-lg font-serif italic">{item.circleName}</h3>
                <p className="text-xs text-stone-400 font-mono mt-1">{new Date(item.date).toLocaleDateString()}</p>
            </div>

            {/* Mini Text Snippets */}
            <div className="mt-4 space-y-2 border-t border-stone-100 pt-3">
                {item.topMessages.filter(m => m.type === 'text').slice(0, 2).map((msg, k) => (
                    <div key={k} className="text-xs text-stone-500 italic">
                        "{msg.content}" <span className="text-stone-300">- {msg.senderName}</span>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
