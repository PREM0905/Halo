import 'server-only';

import { createClient } from '@supabase/supabase-js';

export function createSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_KEY;

  if (!url) {
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL');
  }

  if (!serviceKey) {
    throw new Error(
      'Missing SUPABASE_SERVICE_KEY (server-side). Add it to .env.local (do not prefix with NEXT_PUBLIC).'
    );
  }

  // Intentionally untyped: our generated `Database` types don't include the
  // private-messaging tables/RPCs yet.
  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
