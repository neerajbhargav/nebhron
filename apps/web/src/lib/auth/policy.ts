// Pure auth and submission rules, kept free of Next.js imports so
// `node --test` can load this file directly (see test/policy.test.mjs).

/**
 * Who is making this request. Without Supabase there is no way to sign
 * anyone in, so the keyless local-dev user exists only outside production;
 * a production deploy that forgot its Supabase env fails closed.
 */
export function pickRequestUser<U>(
  sessionUser: U | null,
  { configured, nodeEnv }: { configured: boolean; nodeEnv: string | undefined },
): { user: U | null; localDev: boolean } {
  if (configured) return { user: sessionUser, localDev: false };
  return { user: null, localDev: nodeEnv !== "production" };
}
