import { NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/server/supabaseAdmin';
import { getBackendUserFromRequest } from '@/lib/server/backendAuth';

async function assertParticipant(supabase: ReturnType<typeof createSupabaseAdminClient>, conversationId: string, userId: string) {
  const { data, error } = await supabase
    .from('private_conversations')
    .select('user1_id,user2_id')
    .eq('id', conversationId)
    .single();

  if (error || !data) return false;
  return data.user1_id === userId || data.user2_id === userId;
}

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getBackendUserFromRequest(request);
  
  // DEV MODE BYPASS: Allow test users from localStorage
  const testUserId = request.headers.get('x-test-user-id');
  const userId = user?.id || testUserId;
  
  if (!userId) {
    return NextResponse.json({ success: false, error: { message: 'Unauthorized' } }, { status: 401 });
  }

  const { id: conversationId } = await context.params;
  const url = new URL(request.url);
  const limitParam = url.searchParams.get('limit');
  const limit = limitParam ? Math.max(1, Math.min(200, Number(limitParam))) : 50;

  const supabase = createSupabaseAdminClient();

  const allowed = await assertParticipant(supabase, conversationId, user.id);
  if (!allowed) {
    return NextResponse.json({ success: false, error: { message: 'Forbidden' } }, { status: 403 });
  }

  const { data, error } = await supabase
    .from('private_messages')
    .select(
      `
        *,
        sender:users!sender_id (
          id,
          username,
          avatar
        )
      `
    )
    .eq('conversation_id', conversationId)
    .eq('is_deleted', false)
    .order('created_at', { ascending: true })
    .limit(limit);

  if (error) {
    return NextResponse.json({ success: false, error: { message: error.message } }, { status: 500 });
  }

  return NextResponse.json({ success: true, data });
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getBackendUserFromRequest(request);
  
  // DEV MODE BYPASS: Allow test users from localStorage
  const testUserId = request.headers.get('x-test-user-id');
  const userId = user?.id || testUserId;
  
  if (!userId) {
    return NextResponse.json({ success: false, error: { message: 'Unauthorized' } }, { status: 401 });
  }

  const { id: conversationId } = await context.params;
  const body = await request.json().catch(() => null);

  const content = (body?.content as string | undefined)?.trim();
  const messageType = (body?.messageType as 'text' | 'image' | 'file' | undefined) ?? 'text';

  if (!content) {
    return NextResponse.json({ success: false, error: { message: 'content is required' } }, { status: 400 });
  }

  const supabase = createSupabaseAdminClient();

  const allowed = await assertParticipant(supabase, conversationId, userId);
  if (!allowed) {
    return NextResponse.json({ success: false, error: { message: 'Forbidden' } }, { status: 403 });
  }

  const { data, error } = await supabase
    .from('private_messages')
    .insert({
      conversation_id: conversationId,
      sender_id: userId,
      content,
      message_type: messageType,
    })
    .select(
      `
        *,
        sender:users!sender_id (
          id,
          username,
          avatar
        )
      `
    )
    .single();

  if (error) {
    return NextResponse.json({ success: false, error: { message: error.message } }, { status: 500 });
  }

  return NextResponse.json({ success: true, data });
}
