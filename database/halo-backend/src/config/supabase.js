// Supabase Client Configuration
import { createClient } from '@supabase/supabase-js';
import { config } from './env.js';

let supabase = null;
let supabaseAdmin = null;

// Initialize Supabase clients
export const initSupabase = () => {
  if (!config.supabase.url || !config.supabase.anonKey) {
    console.warn('⚠️ Supabase not fully configured');
    return null;
  }

  // Public client (respects RLS)
  supabase = createClient(config.supabase.url, config.supabase.anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  // Admin client (bypasses RLS) - only if service key is provided
  if (config.supabase.serviceKey) {
    supabaseAdmin = createClient(config.supabase.url, config.supabase.serviceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  console.log('🟢 Supabase clients initialized');
  return supabase;
};

// Get public client
export const getClient = () => supabase;

// Get admin client
export const getAdminClient = () => supabaseAdmin;

// Realtime subscription helper
export const subscribeToTable = (table, callback) => {
  if (!supabase) {
    throw new Error('Supabase not initialized');
  }

  return supabase
    .channel(`public:${table}`)
    .on('postgres_changes', { event: '*', schema: 'public', table }, callback)
    .subscribe();
};

// Health check
export const checkConnection = async () => {
  if (!supabase) {
    return { connected: false, reason: 'not-configured' };
  }

  try {
    const { data, error } = await supabase.from('badges').select('count').limit(1);
    if (error) throw error;
    return { connected: true };
  } catch (error) {
    return { connected: false, error: error.message };
  }
};

export default {
  initSupabase,
  getClient,
  getAdminClient,
  subscribeToTable,
  checkConnection,
};
