import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

// Map database fields to frontend model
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

export async function GET(request: NextRequest) {
    try {
        const { data: circles, error } = await supabase
            .from('circles')
            .select('*, users:user_id(id, username, avatar)')
            .order('created_at', { ascending: false });

        if (error) throw error;

        return NextResponse.json({
            success: true,
            count: circles?.length || 0,
            data: circles?.map(mapCircle) || []
        }, {
            headers: {
                'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
                'Pragma': 'no-cache',
                'Expires': '0'
            }
        });
    } catch (error) {
        console.error('Error fetching circles:', error);
        return NextResponse.json({ success: false, error: 'Failed to fetch circles' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // 1. Get or Create Demo User (Upsert logic by email)
        const demoEmail = 'demo@nowcircles.com';

        // Check if user exists
        let { data: user } = await supabase.from('users').select('id').eq('email', demoEmail).single();

        if (!user) {
<<<<<<< HEAD
            // Create user - ONLY include fields that exist in DB schema
            const { data: newUser, error: createError } = await supabase.from('users').insert({
                email: demoEmail,
                username: 'CozyExplorer',
                avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=CozyExplorer',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
=======
            // Create user
            const { data: newUser, error: createError } = await supabase.from('users').insert({
                email: demoEmail,
                username: 'CozyExplorer',
                avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=CozyExplorer'
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
            }).select().single();

            if (createError) throw createError;
            user = newUser;
        }

        const { name, description, durationHours, category, latitude, longitude, template, vibeTags } = body;

        // Calculate expiry
        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + (durationHours || 6));

        // 2. Create Circle
        const { data: circle, error: circleError } = await supabase.from('circles').insert({
            name,
            description,
            category: category || 'Chill',
            user_id: user?.id,
            expires_at: expiresAt.toISOString(),
            template,
            vibe_tags: vibeTags,
            location: { type: 'Point', coordinates: [longitude || 0, latitude || 0] }
        }).select().single();

        if (circleError) throw circleError;

        // Fetch User details for response to match populate
        const { data: creator } = await supabase.from('users').select('id, username, avatar').eq('id', user?.id).single();

        const responseCircle = {
            ...mapCircle(circle),
            creator: {
                _id: creator?.id,
                username: creator?.username,
                avatar: creator?.avatar
            }
        };

        return NextResponse.json({ success: true, data: responseCircle }, { status: 201 });

    } catch (error) {
        console.error('Create failed:', error);
        return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
    }
}
