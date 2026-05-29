/**
 * Supabase client — used in API routes and server components.
 * The anon key is safe to expose (no RLS enabled; app uses session auth).
 */
import { createClient } from '@supabase/supabase-js';

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnon) {
  // In dev without Supabase configured, API routes will fall back to static data.
  if (process.env.NODE_ENV !== 'production') {
    console.warn('[supabase] NEXT_PUBLIC_SUPABASE_URL or ANON_KEY not set — falling back to static data.');
  }
}

export const supabase = createClient(supabaseUrl ?? '', supabaseAnon ?? '');
