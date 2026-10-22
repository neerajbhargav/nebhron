import { NextRequest, NextResponse } from "next/server";
import { fetchReadmeFromGitHub } from "@/lib/readme-fetch";
import { isGitHubName } from "@/lib/auth/policy";

export async function GET(request: NextRequest) {
  const owner = request.nextUrl.searchParams.get("owner");
  const repo = request.nextUrl.searchParams.get("repo");

  // owner and repo end up in a GitHub URL and a cache file path.
  if (!isGitHubName(owner) || !isGitHubName(repo)) {
    return NextResponse.json(
      { error: "owner and repo must be GitHub names" },
      { status: 400 },
    );
  }

  const result = await fetchReadmeFromGitHub(owner, repo);
  return NextResponse.json(result);
}
