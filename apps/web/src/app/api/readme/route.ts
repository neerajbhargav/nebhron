import { NextRequest, NextResponse } from "next/server";
import { fetchReadmeFromGitHub } from "@/lib/readme-fetch";

export async function GET(request: NextRequest) {
  const owner = request.nextUrl.searchParams.get("owner");
  const repo = request.nextUrl.searchParams.get("repo");

  if (!owner || !repo) {
    return NextResponse.json(
      { error: "owner and repo query params required" },
      { status: 400 },
    );
  }

  const result = await fetchReadmeFromGitHub(owner, repo);
  return NextResponse.json(result);
}
