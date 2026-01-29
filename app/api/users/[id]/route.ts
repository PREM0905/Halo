import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    try {
        const { id } = params;

        // 1. Fetch User Details
        const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', id)
            .single();

        if (error || !user) {
            return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
        }

        // 2. Fetch Stats (Followers/Following/Circles Hosted)
        const { count: followersCount } = await supabase.from('follows').select('*', { count: 'exact', head: true }).eq('following_id', id);
        const { count: followingCount } = await supabase.from('follows').select('*', { count: 'exact', head: true }).eq('follower_id', id);
        const { count: circlesCount } = await supabase.from('circles').select('*', { count: 'exact', head: true }).eq('user_id', id);

        // 3. Check if current user is following (Mocking current user as 'CozyExplorer' for now)
        // In real auth, we'd check session user. For MVP hackathon, we assume Me = 'demo circle creator' or we pass 'viewerId' param.
        // Let's grab the 'viewerId' from query param or just ignore for now and handle in UI.

        return NextResponse.json({
            success: true,
            data: {
                ...user,
                stats: {
                    followers: followersCount || 0,
                    following: followingCount || 0,
                    circlesHosted: circlesCount || 0,
                    vibeScore: user.vibe_score || 0
                }
            }
        });

    } catch (error) {
        console.error("Profile fetch failed:", error);
        return NextResponse.json({ success: false, error: 'Failed to fetch profile' }, { status: 500 });
    }
}
