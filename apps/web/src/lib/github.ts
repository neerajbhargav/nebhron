/** Parse owner/repo from GitHub URLs or install commands. */
export function parseGitHubRepo(input?: string | null): {
  owner: string;
  repo: string;
} | null {
  if (!input) return null;
  const trimmed = input.trim();

  const urlMatch = trimmed.match(/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/i);
  if (urlMatch) {
    return {
      owner: urlMatch[1],
      repo: urlMatch[2].replace(/\.git$/, ""),
    };
  }

  const cmdMatch = trimmed.match(
    /(?:skills add|add)\s+([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/i,
  );
  if (cmdMatch) {
    return { owner: cmdMatch[1], repo: cmdMatch[2] };
  }

  const shorthand = trimmed.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
  if (shorthand) {
    return { owner: shorthand[1], repo: shorthand[2] };
  }

  return null;
}

export function githubZipUrl(owner: string, repo: string, branch = "main") {
  return `https://github.com/${owner}/${repo}/archive/refs/heads/${branch}.zip`;
}

export function githubReadmeApiUrl(owner: string, repo: string) {
  return `https://api.github.com/repos/${owner}/${repo}/readme`;
}
