import { NextResponse } from "next/server";
import { getRequestUser } from "@/lib/auth/request-user";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { saveBundleSubmission } from "@/lib/submissions/file-store";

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
    slug: body.slug,
    name: body.name,
    description: body.description,
    githubRepo: body.githubRepo,
    manifestYaml: body.manifestYaml,
    resourceRefs: body.resourceRefs ?? [],
  };

  if (!payload.slug || !payload.name || !payload.manifestYaml) {
    return NextResponse.json({ error: "slug, name, and manifestYaml required" }, { status: 400 });
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("bundle_submissions")
        .insert({
          user_id: user.id,
          slug: String(payload.slug),
          name: String(payload.name),
          description: String(payload.description ?? ""),
          github_repo: payload.githubRepo ? String(payload.githubRepo) : null,
          manifest_yaml: String(payload.manifestYaml),
          resource_refs: Array.isArray(payload.resourceRefs)
            ? payload.resourceRefs.map(String)
            : [],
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

  const id = saveBundleSubmission(payload);
  return NextResponse.json({ id, storage: "file", status: "pending" });
}
