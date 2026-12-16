import { NextResponse } from "next/server";
import { getRequestUser } from "@/lib/auth/request-user";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { listUserSubmissions } from "@/lib/submissions/file-store";

export async function GET() {
  const { user, requiresAuth } = await getRequestUser();
  if (requiresAuth && !user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  if (isSupabaseConfigured() && user && user.id !== "local-dev") {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const [resources, articles, bundles] = await Promise.all([
        supabase.from("resource_submissions").select("id,name,status,created_at").eq("user_id", user.id),
        supabase.from("article_submissions").select("id,title,status,created_at").eq("user_id", user.id),
        supabase.from("bundle_submissions").select("id,name,status,created_at").eq("user_id", user.id),
      ]);
      return NextResponse.json({
        resources: resources.data ?? [],
        articles: articles.data ?? [],
        bundles: bundles.data ?? [],
      });
    }
  }

  const submissions = listUserSubmissions(user!.id);
  return NextResponse.json(submissions);
}
