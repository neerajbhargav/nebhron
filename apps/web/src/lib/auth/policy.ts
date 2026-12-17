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

/**
 * The resource_submissions row. `verified` comes from the server-side
 * GitHub ownership check; any `verified` in the request body is ignored.
 */
export function resourceSubmissionRow(
  body: Record<string, unknown>,
  userId: string,
  verified: boolean,
) {
  return {
    user_id: userId,
    slug: String(body.slug),
    name: String(body.name),
    type: String(body.type),
    description: String(body.description ?? ""),
    github_repo: String(body.githubRepo),
    manifest: (body.manifest as Record<string, unknown> | undefined) ?? {},
    verified,
    status: "pending" as const,
  };
}

const GITHUB_NAME = /^[A-Za-z0-9_.-]{1,100}$/;

/** True for a plausible GitHub owner or repo name (no slashes, no "." or ".."). */
export function isGitHubName(value: string | null): value is string {
  return value != null && GITHUB_NAME.test(value) && value !== "." && value !== "..";
}
