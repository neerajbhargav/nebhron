import { join } from "node:path";
import { existsSync } from "node:fs";

export function getRepoRoot(): string {
  const fromWeb = join(process.cwd(), "../..");
  if (existsSync(join(fromWeb, "data"))) return fromWeb;
  const fromRoot = process.cwd();
  if (existsSync(join(fromRoot, "data"))) return fromRoot;
  return fromWeb;
}

export type GitHubRepoInfo = {
  owner: string;
  repo: string;
  fullName: string;
  defaultBranch: string;
  permissions: { admin?: boolean; push?: boolean; pull?: boolean };
  isOwner: boolean;
  verified: boolean;
};

export function parseGitHubRepoUrl(url: string): { owner: string; repo: string } | null {
  const trimmed = url.trim();
  const match = trimmed.match(/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/i);
  if (!match) return null;
  return {
    owner: match[1],
    repo: match[2].replace(/\.git$/, ""),
  };
}

export async function verifyGitHubRepoAccess(
  repoUrl: string,
  accessToken: string,
  githubUsername?: string | null,
): Promise<{ ok: true; repo: GitHubRepoInfo } | { ok: false; error: string }> {
  const parsed = parseGitHubRepoUrl(repoUrl);
  if (!parsed) {
    return { ok: false, error: "Invalid GitHub repository URL" };
  }

  const { owner, repo } = parsed;
  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${accessToken}`,
      "User-Agent": "nebhron-web",
    },
  });

  if (res.status === 404) {
    return { ok: false, error: "Repository not found or you lack access" };
  }
  if (!res.ok) {
    return { ok: false, error: `GitHub API error (${res.status})` };
  }

  const data = (await res.json()) as {
    full_name: string;
    default_branch: string;
    permissions?: { admin?: boolean; push?: boolean; pull?: boolean };
    owner?: { login?: string };
  };

  const isOwner = githubUsername
    ? data.owner?.login?.toLowerCase() === githubUsername.toLowerCase()
    : false;
  const hasAdmin = Boolean(data.permissions?.admin);
  const verified = isOwner || hasAdmin;

  if (!verified) {
    return {
      ok: false,
      error: "You must be repo owner or have admin permissions to publish",
    };
  }

  return {
    ok: true,
    repo: {
      owner,
      repo,
      fullName: data.full_name,
      defaultBranch: data.default_branch ?? "main",
      permissions: data.permissions ?? {},
      isOwner,
      verified,
    },
  };
}

export async function fetchRepoFile(
  owner: string,
  repo: string,
  path: string,
  accessToken?: string,
): Promise<string | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.raw",
    "User-Agent": "nebhron-web",
  };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  const res = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/contents/${path}`,
    { headers },
  );
  if (!res.ok) return null;
  return res.text();
}
