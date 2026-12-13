import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const hasSupabase = () =>
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
export const hasServiceRole = () => hasSupabase() && Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

let client: SupabaseClient | null = null;
/** Cliente con service role. SOLO servidor: omite RLS. */
export function adminDb(): SupabaseClient | null {
  if (!hasServiceRole()) return null;
  client ??= createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
