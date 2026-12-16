import { NextResponse } from "next/server";
import { getRequestUser } from "@/lib/auth/request-user";
import { verifyGitHubRepoAccess, fetchRepoFile, parseGitHubRepoUrl } from "@/lib/auth/github-verify";

export async function POST(request: Request) {
  const { user, providerToken, requiresAuth } = await getRequestUser();
  if (requiresAuth && !user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = (await request.json()) as { repoUrl?: string };
  const repoUrl = body.repoUrl?.trim();
  if (!repoUrl) {
    return NextResponse.json({ error: "repoUrl required" }, { status: 400 });
  }

  const token = providerToken;
  if (!token) {
    return NextResponse.json(
      {
        error:
          "GitHub token unavailable · sign in with GitHub (not Google/Apple) to verify repo ownership",
      },
      { status: 403 },
    );
  }

  const githubUsername =
    (user.user_metadata?.user_name as string) ??
    (user.user_metadata?.preferred_username as string) ??
    null;

  const result = await verifyGitHubRepoAccess(repoUrl, token, githubUsername);
  if (!result.ok) {
    return NextResponse.json({ error: result.error, verified: false }, { status: 403 });
  }

  const parsed = parseGitHubRepoUrl(repoUrl)!;
  const nebhronYaml =
    (await fetchRepoFile(parsed.owner, parsed.repo, "nebhron.yaml", token)) ??
    (await fetchRepoFile(parsed.owner, parsed.repo, "NEBHRON.yaml", token));

  return NextResponse.json({
    verified: true,
    repo: result.repo,
    hasNebhronYaml: Boolean(nebhronYaml),
    nebhronYamlPreview: nebhronYaml ? nebhronYaml.slice(0, 2000) : null,
  });
}
