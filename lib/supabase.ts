import 'server-only';
import { createClient } from '@supabase/supabase-js';

export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    // Next 14 caches server fetches by default, which would freeze the count.
    global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }) },
  });
}

export async function getRegistrationCount(): Promise<number | null> {
  const db = getSupabase();
  if (!db) return null;
  const { count, error } = await db.from('registrations').select('*', { count: 'exact', head: true });
  if (error) {
    console.error('registration count failed', error.code);
    return null;
  }
  return count;
}
