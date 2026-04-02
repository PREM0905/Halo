import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

// Map database fields to frontend model
const mapMessage = (m: any) => ({
    _id: m.id,
    circleId: m.circle_id,
    sender: m.users ? {
        _id: m.users.id, // Assuming frontend uses _id for sender too? Yes, verified in ChatPage.tsx
        username: m.users.username,
        avatar: m.users.avatar
    } : null,
    content: m.content,
    type: m.type,
    metadata: m.metadata,
    createdAt: m.created_at,
    visibility: 'public'
});

export async function GET(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    try {
        const { id } = params;
        const { data: messages, error } = await supabase
            .from('messages')
            .select('*, users:user_id(id, username, avatar)')
            .eq('circle_id', id)
            .order('created_at', { ascending: true });

        if (error) {
            console.error("Supabase messages fetch error:", error);
            throw error;
        }

        return NextResponse.json({
            success: true,
            count: messages?.length || 0,
            data: messages?.map(mapMessage) || []
        });
    } catch (error) {
        console.error("Messages fetch failed:", error);
        return NextResponse.json({ success: false, error: 'Failed to fetch messages' }, { status: 500 });
    }
}

export async function POST(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    try {
        const { id } = params; // circleId
        const body = await request.json();
        const { content, type, metadata } = body;

        // 1. Get or Create Demo User (Upsert logic by email)
        const demoEmail = 'demo@nowcircles.com';

        // Simplified: Fetch user ID directly as we know demo user exists from Create Step usually 
        // But for safety, check again or just fetch
        let { data: user } = await supabase.from('users').select('id, username, avatar').eq('email', demoEmail).single();

        if (!user) {
<<<<<<< HEAD
            // Create user if missing - ONLY include fields that exist in DB schema
            const { data: newUser } = await supabase.from('users').insert({
                email: demoEmail,
                username: 'CozyExplorer',
                avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=CozyExplorer',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
=======
            // Create user if missing
            const { data: newUser } = await supabase.from('users').insert({
                email: demoEmail,
                username: 'CozyExplorer',
                avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=CozyExplorer'
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
            }).select().single();
            user = newUser;
        }

        // 2. Insert Message
        const { data: message, error: insertError } = await supabase.from('messages').insert({
            circle_id: id,
            user_id: user?.id,
            content,
            type: type || 'text',
            metadata
        }).select().single();

        if (insertError) throw insertError;

        // 3. Construct response with sender populated
        const responseMessage = {
            ...mapMessage(message),
            sender: {
                _id: user?.id,
                username: user?.username,
                avatar: user?.avatar
            }
        };

        return NextResponse.json({ success: true, data: responseMessage }, { status: 201 });
    } catch (error) {
        console.error("Message send failed:", error);
        return NextResponse.json({ success: false, error: 'Failed to send message' }, { status: 500 });
    }
}
