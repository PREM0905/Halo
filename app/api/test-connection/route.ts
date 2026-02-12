// API route to test Supabase connection
// Access at: http://localhost:3002/api/test-connection

import { NextResponse } from 'next/server';
import { supabase, checkSupabaseConnection } from '@/lib/supabase';

export async function GET() {
  try {
    // Test connection
    const { connected, error: connectionError } = await checkSupabaseConnection();
    
    if (!connected) {
      return NextResponse.json({
        success: false,
        message: 'Failed to connect to Supabase',
        error: connectionError,
      }, { status: 500 });
    }

    // Check tables
    const tables = ['users', 'circles', 'messages', 'badges'];
    const tableStatus: Record<string, boolean> = {};
    
    for (const table of tables) {
      const { error } = await supabase.from(table).select('count').limit(1);
      tableStatus[table] = !error;
    }

    // Get badges count
    const { data: badges, error: badgesError } = await supabase
      .from('badges')
      .select('*');

    return NextResponse.json({
      success: true,
      message: 'Supabase connection successful!',
      details: {
        projectId: 'zndeldrivkvugliqduvz',
        connected: true,
        tables: tableStatus,
        badgesCount: badges?.length || 0,
        badges: badges?.map(b => b.name) || [],
      },
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: 'Error testing connection',
      error: error.message,
    }, { status: 500 });
  }
}
