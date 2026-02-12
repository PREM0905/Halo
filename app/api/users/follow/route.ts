import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { followerId, followingId } = body;

        // Check if already following
        const { data: existing } = await supabase
            .from('follows')
            .select('*')
            .eq('follower_id', followerId)
            .eq('following_id', followingId)
            .single();

        if (existing) {
            // Unfollow
            await supabase.from('follows').delete().eq('follower_id', followerId).eq('following_id', followingId);
            return NextResponse.json({ success: true, status: 'unfollowed' });
        } else {
            // Follow
            await supabase.from('follows').insert({ follower_id: followerId, following_id: followingId });
            return NextResponse.json({ success: true, status: 'followed' });
        }

    } catch (error) {
        console.error("Follow toggle failed:", error);
        return NextResponse.json({ success: false, error: 'Failed to toggle follow' }, { status: 500 });
    }
}
