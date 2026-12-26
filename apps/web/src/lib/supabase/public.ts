import 'server-only';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@tiffin/db';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from './env';

/**
 * Anonymous client without cookies, for public data that may be cached across visitors (the
 * sitemap). It never acts as a signed-in user; pages that show a user's data use ./server.
 */
export function createPublicClient() {
  return createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
