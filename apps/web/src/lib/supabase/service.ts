import { createClient } from "@supabase/supabase-js";
import { getSupabaseUrl, isSupabaseConfigured } from "./config";

/**
 * Server-only client with the service role key. It bypasses RLS, so use it
 * only for writes the server has already authorized (verified submissions).
 */
export function createServiceSupabaseClient() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!isSupabaseConfigured() || !key) return null;
  return createClient(getSupabaseUrl(), key, { auth: { persistSession: false } });
}
