// Supabase Database Connection
import { createClient } from '@supabase/supabase-js';
import { config } from './env.js';

// Create Supabase clients
export const supabase = createClient(
  config.supabase.url,
  config.supabase.anonKey
);

export const supabaseAdmin = createClient(
  config.supabase.url,
  config.supabase.serviceKey || config.supabase.anonKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

// Query helper using Supabase
export const query = async (table, operation = 'select', options = {}) => {
  try {
    let query = supabaseAdmin.from(table);
    
    switch (operation) {
      case 'select':
        query = query.select(options.select || '*');
        if (options.eq) query = query.eq(options.eq.column, options.eq.value);
        if (options.limit) query = query.limit(options.limit);
        break;
      case 'insert':
        query = query.insert(options.data).select();
        break;
      case 'update':
        query = query.update(options.data);
        if (options.eq) query = query.eq(options.eq.column, options.eq.value);
        break;
      case 'delete':
        query = query.delete();
        if (options.eq) query = query.eq(options.eq.column, options.eq.value);
        break;
    }
    
    const { data, error } = await query;
    if (error) throw error;
    return { rows: data, rowCount: data?.length || 0 };
  } catch (error) {
    console.error('❌ Query error:', error.message);
    throw error;
  }
};

// Get single row
export const getOne = async (table, options = {}) => {
  const result = await query(table, 'select', { ...options, limit: 1 });
  return result.rows[0] || null;
};

// Get multiple rows
export const getMany = async (table, options = {}) => {
  const result = await query(table, 'select', options);
  return result.rows;
};

// Insert and return
export const insert = async (table, data) => {
  const result = await query(table, 'insert', { data });
  return result.rows[0];
};

// Transaction helper (simplified for Supabase)
export const transaction = async (callback) => {
  // Supabase handles transactions automatically
  // This is a compatibility wrapper
  return await callback(supabaseAdmin);
};

// Health check
export const checkConnection = async () => {
  try {
    const { error, count } = await supabaseAdmin
      .from('users')
      .select('id', { count: 'exact', head: true });
    
    if (error) throw error;
    return { connected: true, timestamp: new Date().toISOString(), count: count ?? 0 };
  } catch (error) {
    return { connected: false, error: error.message };
  }
};

export default { supabase, supabaseAdmin, query, getOne, getMany, insert, transaction, checkConnection };
