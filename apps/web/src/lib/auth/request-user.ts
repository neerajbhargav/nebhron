import type { User } from "@supabase/supabase-js";
import { getServerSession } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const LOCAL_DEV_USER: User = {
  id: "local-dev",
  app_metadata: {},
  user_metadata: {},
  aud: "authenticated",
  created_at: new Date().toISOString(),
  email: "dev@local",
} as User;

export async function getRequestUser() {
  const { user, providerToken } = await getServerSession();

  if (!isSupabaseConfigured()) {
    return {
      user: user ?? LOCAL_DEV_USER,
      providerToken,
      requiresAuth: false,
    };
  }

  if (!user) {
    return { user: null, providerToken: null, requiresAuth: true };
  }

  return { user, providerToken, requiresAuth: true };
}
