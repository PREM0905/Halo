import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
    try {
        const { circleId } = await request.json();

        // 1. Get Circle Details
        const { data: circle } = await supabase.from('circles').select('name').eq('id', circleId).single();
        if (!circle) throw new Error("Circle not found");

        // 2. Get Top 3 Messages (Prioritize images or high activity)
        // For MVP, just get last 5 messages
        const { data: messages } = await supabase
            .from('messages')
            .select('content, type, users(username)')
            .eq('circle_id', circleId)
            .order('created_at', { ascending: false })
            .limit(5);

        if (!messages || messages.length === 0) {
            return NextResponse.json({ success: true, message: "No content to archive" });
        }

        // Format for scrapbook
        const topMessages = messages.map((m: any) => ({
            content: m.content,
            type: m.type,
            senderName: m.users?.username || 'Anon'
        }));

        // 3. Create Scrapbook Entry
        const entry = {
            circleName: circle.name,
            date: new Date().toISOString(),
            topMessages: topMessages
        };

        // 4. Find Participants (Simulated: Update Demo User)
        // In real app, we'd select distinct user_ids from messages.
        // For Hackathon, we just update the Demo User (CozyExplorer).
        const demoEmail = 'demo@nowcircles.com';

        // Fetch user ID
        const { data: user } = await supabase.from('users').select('id').eq('email', demoEmail).single();

        if (user) {
            // Insert into scrapbook_entries table (not users.scrapbook column)
            await supabase.from('scrapbook_entries').insert({
                user_id: user.id,
                circle_id: circleId,
                title: entry.name || 'Circle Memory',
                content: entry.description || '',
                location_name: entry.location_name,
                tags: entry.vibe_tags || [],
                mood: 'nostalgic',
                is_public: true
            });
        }

        // 5. Archive Circle
        await supabase.from('circles').update({ is_archived: true }).eq('id', circleId);

        return NextResponse.json({ success: true, archived: true });

    } catch (error) {
        console.error("Archive failed:", error);
        return NextResponse.json({ success: false, error: 'Failed to archive' }, { status: 500 });
    }
}
