import { NextResponse } from "next/server";
import { getRequestUser } from "@/lib/auth/request-user";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { saveArticleSubmission } from "@/lib/submissions/file-store";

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
    title: body.title,
    excerpt: body.excerpt,
    tags: body.tags ?? [],
    body: body.body,
    status: body.status ?? "pending",
  };

  if (!payload.slug || !payload.title || !payload.body) {
    return NextResponse.json({ error: "slug, title, and body required" }, { status: 400 });
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("article_submissions")
        .insert({
          user_id: user.id,
          slug: String(payload.slug),
          title: String(payload.title),
          excerpt: String(payload.excerpt ?? ""),
          tags: Array.isArray(payload.tags) ? payload.tags : [],
          body: String(payload.body),
          status: payload.status === "draft" ? "draft" : "pending",
        })
        .select("id")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json({ id: data.id, storage: "supabase", status: payload.status });
    }
  }

  const id = saveArticleSubmission(payload);
  return NextResponse.json({ id, storage: "file", status: payload.status });
}
