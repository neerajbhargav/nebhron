import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { githubReadmeApiUrl, parseGitHubRepo } from "./github";

export type ReadmeResult = {
  excerpt: string;
  steps: string[];
  source: "github" | "cache" | "none";
  repo?: { owner: string; repo: string };
};

const CACHE_DIR = join(process.cwd(), ".next/cache/readme");
const CACHE_TTL_MS = 1000 * 60 * 60 * 6; // 6 hours

type CacheEntry = {
  fetchedAt: number;
  excerpt: string;
  steps: string[];
};

function cachePath(owner: string, repo: string) {
  return join(CACHE_DIR, `${owner}__${repo}.json`);
}

function readCache(owner: string, repo: string): CacheEntry | null {
  const path = cachePath(owner, repo);
  if (!existsSync(path)) return null;
  try {
    const entry = JSON.parse(readFileSync(path, "utf-8")) as CacheEntry;
    if (Date.now() - entry.fetchedAt > CACHE_TTL_MS) return null;
    return entry;
  } catch {
    return null;
  }
}

function writeCache(owner: string, repo: string, excerpt: string, steps: string[]) {
  if (!existsSync(CACHE_DIR)) mkdirSync(CACHE_DIR, { recursive: true });
  const entry: CacheEntry = { fetchedAt: Date.now(), excerpt, steps };
  writeFileSync(cachePath(owner, repo), JSON.stringify(entry));
}

const SECTION_PATTERN =
  /^#{1,3}\s*(installation|setup|getting started|quick start|usage)\b/i;

/** Turn README markdown into numbered install steps. */
export function parseReadmeSteps(markdown: string): string[] {
  const lines = markdown.split(/\r?\n/);
  const steps: string[] = [];
  let inSection = false;

  for (const line of lines) {
    if (/^#{1,3}\s/.test(line)) {
      inSection = SECTION_PATTERN.test(line);
      continue;
    }
    if (!inSection) continue;

    const numbered = line.match(/^\s*\d+[.)]\s+(.+)/);
    if (numbered) {
      steps.push(numbered[1].trim());
      continue;
    }

    const bullet = line.match(/^\s*[-*+]\s+(.+)/);
    if (bullet) {
      steps.push(bullet[1].trim());
      continue;
    }

    const codeStep = line.match(/^\s*`(.+)`\s*$/);
    if (codeStep && codeStep[1].length < 120) {
      steps.push(codeStep[1].trim());
    }
  }

  return steps.slice(0, 12);
}

export function excerptFromMarkdown(markdown: string, maxLen = 480): string {
  const cleaned = markdown
    .replace(/^---[\s\S]*?---\n/m, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*/g, "")
    .trim();

  const paragraph = cleaned.split(/\n\n+/).find((p) => p.length > 40) ?? cleaned;
  if (paragraph.length <= maxLen) return paragraph;
  return paragraph.slice(0, maxLen).trim() + "…";
}

export async function fetchReadmeFromGitHub(
  owner: string,
  repo: string,
): Promise<ReadmeResult> {
  const cached = readCache(owner, repo);
  if (cached) {
    return {
      excerpt: cached.excerpt,
      steps: cached.steps,
      source: "cache",
      repo: { owner, repo },
    };
  }

  try {
    const res = await fetch(githubReadmeApiUrl(owner, repo), {
      headers: {
        Accept: "application/vnd.github.raw",
        "User-Agent": "nebhron-web",
      },
      next: { revalidate: 21600 },
    });

    if (!res.ok) {
      return { excerpt: "", steps: [], source: "none", repo: { owner, repo } };
    }

    const markdown = await res.text();
    const excerpt = excerptFromMarkdown(markdown);
    const steps = parseReadmeSteps(markdown);
    writeCache(owner, repo, excerpt, steps);

    return { excerpt, steps, source: "github", repo: { owner, repo } };
  } catch {
    return { excerpt: "", steps: [], source: "none", repo: { owner, repo } };
  }
}

export async function fetchReadmeForSource(
  githubUrl?: string,
  installCommand?: string,
): Promise<ReadmeResult> {
  const repo =
    parseGitHubRepo(githubUrl) ?? parseGitHubRepo(installCommand ?? undefined);
  if (!repo) {
    return { excerpt: "", steps: [], source: "none" };
  }
  return fetchReadmeFromGitHub(repo.owner, repo.repo);
}
