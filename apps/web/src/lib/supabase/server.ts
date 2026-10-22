import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseAnonKey, getSupabaseUrl, isSupabaseConfigured } from "./config";

export async function createServerSupabaseClient() {
  if (!isSupabaseConfigured()) return null;

  const cookieStore = await cookies();

  return createServerClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          /* set from Server Component · middleware handles refresh */
        }
      },
    },
  });
}

export async function getServerSession() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { user: null, session: null, providerToken: null as string | null };

  // getUser() checks the token with Supabase Auth; getSession() only reads
  // the cookie, so its user is not trusted for identity.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const providerToken =
    (session?.provider_token as string | undefined) ??
    (session?.provider_refresh_token as string | undefined) ??
    null;

  return {
    user,
    session,
    providerToken: user ? providerToken : null,
  };
}
