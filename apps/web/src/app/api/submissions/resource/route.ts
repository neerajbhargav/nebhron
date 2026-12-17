import { NextResponse } from "next/server";
import { getRequestUser } from "@/lib/auth/request-user";
import { resourceSubmissionRow } from "@/lib/auth/policy";
import { verifyGitHubRepoAccess } from "@/lib/auth/github-verify";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createServiceSupabaseClient } from "@/lib/supabase/service";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { saveResourceSubmission } from "@/lib/submissions/file-store";

export async function POST(request: Request) {
  const { user, providerToken } = await getRequestUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = (await request.json()) as Record<string, unknown>;
  if (!body.slug || !body.name || !body.type || !body.githubRepo) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Never trust a client-sent "verified": check repo ownership here.
  const githubUsername =
    (user.user_metadata?.user_name as string | undefined) ??
    (user.user_metadata?.preferred_username as string | undefined) ??
    null;
  const ownership = providerToken
    ? await verifyGitHubRepoAccess(String(body.githubRepo), providerToken, githubUsername)
    : null;
  const verified = Boolean(ownership?.ok);

  if (isSupabaseConfigured()) {
    // RLS only lets a user insert unverified rows, so a verified row needs
    // the service role. Without that key the row is stored unverified.
    const service = verified ? createServiceSupabaseClient() : null;
    const supabase = service ?? (await createServerSupabaseClient());
    if (supabase) {
      const { data, error } = await supabase
        .from("resource_submissions")
        .insert(resourceSubmissionRow(body, user.id, Boolean(service)))
        .select("id")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json({
        id: data.id,
        storage: "supabase",
        status: "pending",
        verified: Boolean(service),
      });
    }
  }

  const id = saveResourceSubmission({
    userId: user.id,
    email: user.email,
    githubUsername,
    ...resourceSubmissionRow(body, user.id, verified),
  });
  return NextResponse.json({ id, storage: "file", status: "pending", verified });
}
