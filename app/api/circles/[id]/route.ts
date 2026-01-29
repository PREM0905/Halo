import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const mapCircle = (c: any) => ({
    _id: c.id,
    name: c.name,
    description: c.description,
    category: c.category,
    creator: c.users ? {
        _id: c.users.id,
        username: c.users.username,
        avatar: c.users.avatar
    } : null,
    expiresAt: c.expires_at,
    createdAt: c.created_at,
    location: c.location,
    template: c.template,
    vibeTags: c.vibe_tags
});

export async function GET(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    try {
        const { id } = params;

        const { data: circle, error } = await supabase
            .from('circles')
            .select('*, users:user_id(id, username, avatar)')
            .eq('id', id)
            .single();

        if (error) {
            console.error("Supabase fetch error:", error);
            // Handle invalid UUID or not found
            if (error.code === '22P02' || error.code === 'PGRST116') {
                return NextResponse.json({ success: false, error: 'Circle not found' }, { status: 404 });
            }
            throw error;
        }

        return NextResponse.json({ success: true, data: mapCircle(circle) });
    } catch (error) {
        console.error("Fetch details failed:", error);
        return NextResponse.json({ success: false, error: 'Failed to fetch circle' }, { status: 500 });
    }
}
