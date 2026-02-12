import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function PUT(request: NextRequest) {
    try {
        const body = await request.json();
        const { userId, bio, avatar, isGhostMode, vibeScore } = body;

        // Update fields dynamically
        const updates: any = {};
        if (bio !== undefined) updates.bio = bio;
        if (avatar !== undefined) updates.avatar = avatar;
        if (isGhostMode !== undefined) updates.is_ghost_mode = isGhostMode;
        if (vibeScore !== undefined) updates.vibe_score = vibeScore;

        const { data: user, error } = await supabase
            .from('users')
            .update(updates)
            .eq('id', userId)
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({ success: true, data: user });

    } catch (error) {
        console.error("Profile update failed:", error);
        return NextResponse.json({ success: false, error: 'Failed to update user' }, { status: 500 });
    }
}
