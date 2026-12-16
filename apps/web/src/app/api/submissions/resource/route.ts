import { NextResponse } from "next/server";
import { getRequestUser } from "@/lib/auth/request-user";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { saveResourceSubmission } from "@/lib/submissions/file-store";

export async function POST(request: Request) {
  const { user, requiresAuth } = await getRequestUser();
  if (requiresAuth && !user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const payload = {
    userId: user.id,
    email: user.email,
    githubUsername:
      user.user_metadata?.user_name ?? user.user_metadata?.preferred_username ?? null,
    slug: body.slug,
    name: body.name,
    type: body.type,
    description: body.description,
    githubRepo: body.githubRepo,
    manifest: body.manifest ?? {},
    verified: body.verified ?? false,
  };

  if (!payload.slug || !payload.name || !payload.type || !payload.githubRepo) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("resource_submissions")
        .insert({
          user_id: user.id,
          slug: String(payload.slug),
          name: String(payload.name),
          type: String(payload.type),
          description: String(payload.description ?? ""),
          github_repo: String(payload.githubRepo),
          manifest: payload.manifest,
          verified: Boolean(payload.verified),
          status: "pending",
        })
        .select("id")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json({ id: data.id, storage: "supabase", status: "pending" });
    }
  }

  const id = saveResourceSubmission(payload);
  return NextResponse.json({ id, storage: "file", status: "pending" });
}
