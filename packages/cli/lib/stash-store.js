import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

export const STASH_FILE = ".nebhron/stash.json";

export function getStashPath(cwd = process.cwd()) {
  return join(cwd, STASH_FILE);
}

export function loadStash(cwd = process.cwd()) {
  const path = getStashPath(cwd);
  if (!existsSync(path)) {
    return { version: 1, items: [] };
  }
  try {
    return JSON.parse(readFileSync(path, "utf-8"));
  } catch {
    return { version: 1, items: [] };
  }
}

export function saveStash(stash, cwd = process.cwd()) {
  const dir = join(cwd, ".nebhron");
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(getStashPath(cwd), JSON.stringify(stash, null, 2) + "\n");
}

/**
 * Parse a GitHub URL or generic URL into owner/repo.
 */
export function parseRepoUrl(url) {
  const trimmed = url.trim();

  // Direct GitHub URLs
  const ghMatch = trimmed.match(
    /github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/i,
  );
  if (ghMatch) {
    return {
      owner: ghMatch[1],
      repo: ghMatch[2].replace(/\.git$/, ""),
      url: `https://github.com/${ghMatch[1]}/${ghMatch[2].replace(/\.git$/, "")}`,
      source: "github",
    };
  }

  // owner/repo shorthand
  const shorthand = trimmed.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
  if (shorthand) {
    return {
      owner: shorthand[1],
      repo: shorthand[2],
      url: `https://github.com/${shorthand[1]}/${shorthand[2]}`,
      source: "github",
    };
  }

  return { owner: null, repo: null, url: trimmed, source: "url" };
}

/**
 * Stub: extract GitHub links from X/Twitter page HTML.
 */
export function extractGithubFromHtml(html) {
  const links = [];
  const regex = /https?:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    links.push(match[0]);
  }
  return [...new Set(links)];
}
