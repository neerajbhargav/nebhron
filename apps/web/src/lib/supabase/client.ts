"use client";

import { createBrowserClient as createSupabaseBrowserClient } from "@supabase/ssr";
import { getSupabaseAnonKey, getSupabaseUrl, isSupabaseConfigured } from "./config";

export function createBrowserClient() {
  if (!isSupabaseConfigured()) return null;
  return createSupabaseBrowserClient(getSupabaseUrl(), getSupabaseAnonKey());
}
