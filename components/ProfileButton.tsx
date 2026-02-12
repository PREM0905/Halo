"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { User } from 'lucide-react';

export default function ProfileButton() {
    const [userId, setUserId] = useState<string | null>(null);
    const [avatar, setAvatar] = useState<string | null>(null);

    useEffect(() => {
        async function getMe() {
            // MVP: Get the demo user
            const { data } = await supabase
                .from('users')
                .select('id, avatar')
                .eq('email', 'demo@nowcircles.com')
                .single();

            if (data) {
                setUserId(data.id);
                setAvatar(data.avatar);
            }
        }
        getMe();
    }, []);

    if (!userId) return null; // Don't show if loading or not found

    return (
        <Link href={`/profile/${userId}`}>
            <div className="w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-rose-400 to-orange-400 shadow-lg shadow-rose-200 hover:scale-105 transition-transform">
                <img
                    src={avatar || "https://api.dicebear.com/7.x/notionists/svg?seed=CozyExplorer"}
                    alt="Profile"
                    className="w-full h-full rounded-full bg-white object-cover"
                />
            </div>
        </Link>
    );
}
