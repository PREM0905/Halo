import { createClient } from '@supabase/supabase-js';
<<<<<<< HEAD
import type { Database } from './types/supabase';
=======
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

<<<<<<< HEAD
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env.local file.');
}

// Create Supabase client with TypeScript types
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

// Helper function to check if Supabase is connected
export async function checkSupabaseConnection() {
  try {
    const { data, error } = await supabase.from('users').select('count').limit(1);
    if (error) throw error;
    return { connected: true, error: null };
  } catch (error) {
    console.error('Supabase connection error:', error);
    return { connected: false, error };
  }
}

// Export types for use in components
export type { Database } from './types/supabase';
=======
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
