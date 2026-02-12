import { NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/server/supabaseAdmin';
import { getBackendUserFromRequest } from '@/lib/server/backendAuth';

export async function GET(request: Request) {
  const user = await getBackendUserFromRequest(request);
  
  // DEV MODE BYPASS: Allow test users from localStorage
  const testUserId = request.headers.get('x-test-user-id');
  const userId = user?.id || testUserId;
  
  if (!userId) {
    return NextResponse.json({ success: false, error: { message: 'Unauthorized' } }, { status: 401 });
  }

  const supabase = createSupabaseAdminClient();

  const { data, error } = await supabase
    .from('conversation_list')
    .select('*')
    .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)
    .order('updated_at', { ascending: false });

  if (error) {
    return NextResponse.json({ success: false, error: { message: error.message } }, { status: 500 });
  }

  return NextResponse.json({ success: true, data });
}

export async function POST(request: Request) {
  const user = await getBackendUserFromRequest(request);
  
  // DEV MODE BYPASS: Allow test users from localStorage
  const testUserId = request.headers.get('x-test-user-id');
  const userId = user?.id || testUserId;
  
  if (!userId) {
    return NextResponse.json({ success: false, error: { message: 'Unauthorized' } }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const otherUserId = body?.otherUserId as string | undefined;

  if (!otherUserId) {
    return NextResponse.json({ success: false, error: { message: 'otherUserId is required' } }, { status: 400 });
  }

  const supabase = createSupabaseAdminClient();

  const { data, error } = await supabase.rpc('get_or_create_conversation', {
    user1: userId,
    user2: otherUserId,
  });

  if (error) {
    return NextResponse.json({ success: false, error: { message: error.message } }, { status: 500 });
  }

  return NextResponse.json({ success: true, data });
}
