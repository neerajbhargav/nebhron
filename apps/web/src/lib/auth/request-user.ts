import type { User } from "@supabase/supabase-js";
import { getServerSession } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { pickRequestUser } from "./policy";

const LOCAL_DEV_USER: User = {
  id: "local-dev",
  app_metadata: {},
  user_metadata: {},
  aud: "authenticated",
  created_at: new Date().toISOString(),
  email: "dev@local",
} as User;

export async function getRequestUser() {
  const configured = isSupabaseConfigured();
  const session = configured ? await getServerSession() : { user: null, providerToken: null };
  const { user, localDev } = pickRequestUser(session.user, {
    configured,
    nodeEnv: process.env.NODE_ENV,
  });
  if (localDev) return { user: LOCAL_DEV_USER, providerToken: null, requiresAuth: false };
  return { user, providerToken: user ? session.providerToken : null, requiresAuth: true };
}
