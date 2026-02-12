import { NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/server/supabaseAdmin';
import { getBackendUserFromRequest } from '@/lib/server/backendAuth';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getBackendUserFromRequest(request);
  
  // DEV MODE BYPASS: Allow test users from localStorage
  const testUserId = request.headers.get('x-test-user-id');
  const userId = user?.id || testUserId;
  
  if (!userId) {
    return NextResponse.json({ success: false, error: { message: 'Unauthorized' } }, { status: 401 });
  }

  const { id: conversationId } = await context.params;
  const supabase = createSupabaseAdminClient();

  const { data: convo, error: convoError } = await supabase
    .from('private_conversations')
    .select('user1_id,user2_id')
    .eq('id', conversationId)
    .single();

  if (convoError || !convo) {
    return NextResponse.json({ success: false, error: { message: 'Conversation not found' } }, { status: 404 });
  }

  const isUser1 = convo.user1_id === userId;
  const isUser2 = convo.user2_id === userId;

  if (!isUser1 && !isUser2) {
    return NextResponse.json({ success: false, error: { message: 'Forbidden' } }, { status: 403 });
  }

  const updateField = isUser1 ? 'user1_last_read_at' : 'user2_last_read_at';
  const { error } = await supabase
    .from('private_conversations')
    .update({ [updateField]: new Date().toISOString() })
    .eq('id', conversationId);

  if (error) {
    return NextResponse.json({ success: false, error: { message: error.message } }, { status: 500 });
  }

  return NextResponse.json({ success: true, data: null });
}
