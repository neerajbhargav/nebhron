import Parser from "rss-parser";
import { AI_FEEDS } from "./feeds";
import {
  hashUrl,
  readCacheFile,
  readSeedFile,
  writeCacheFile,
  isCacheFresh,
  getMemoryCache,
  setMemoryCache,
} from "./cache";
import type { UpdateCategory, UpdateItem, UpdatesCache } from "./types";

const parser = new Parser({
  timeout: 10000,
  headers: { "User-Agent": "Nebhron-AI-Updates/0.1 (+https://nebhron.dev)" },
});

const CATEGORY_KEYWORDS: Record<UpdateCategory, string[]> = {
  models: ["gpt", "claude", "gemini", "llama", "model", "multimodal", "openai", "anthropic", "training"],
  tools: ["tool", "sdk", "api", "framework", "library", "plugin", "mcp", "cursor", "copilot", "release"],
  research: ["paper", "arxiv", "study", "benchmark", "dataset", "research", "neural", "transformer"],
  agents: ["agent", "agentic", "autonomous", "workflow", "assistant", "coding agent", "nebhron"],
  policy: ["regulation", "policy", "law", "safety", "ethics", "ban", "government", "eu ai", "copyright"],
  industry: ["funding", "startup", "acquisition", "partnership", "enterprise", "market", "billion"],
};

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function inferCategory(title: string, excerpt: string, defaultCategory: UpdateCategory): UpdateCategory {
  const text = `${title} ${excerpt}`.toLowerCase();
  let best: UpdateCategory = defaultCategory;
  let bestScore = 0;

  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS) as [UpdateCategory, string[]][]) {
    const score = keywords.filter((kw) => text.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      best = cat;
    }
  }

  return best;
}

function truncate(text: string, max = 200): string {
  if (text.length <= max) return text;
  return text.slice(0, max).trimEnd() + "…";
}

async function fetchFeed(
  feed: (typeof AI_FEEDS)[number],
): Promise<UpdateItem[]> {
  try {
    const parsed = await parser.parseURL(feed.url);
    return (parsed.items ?? []).slice(0, 8).map((item) => {
      const url = item.link ?? item.guid ?? "";
      const rawExcerpt = item.contentSnippet ?? item.summary ?? item.content ?? "";
      const excerpt = truncate(stripHtml(rawExcerpt));
      const title = item.title ?? "Untitled";
      return {
        id: hashUrl(url || title),
        title,
        source: feed.name,
        url,
        excerpt: excerpt || title,
        publishedAt: item.isoDate ?? item.pubDate ?? new Date().toISOString(),
        category: inferCategory(title, excerpt, feed.defaultCategory),
      };
    });
  } catch {
    return [];
  }
}

function dedupeAndSort(items: UpdateItem[]): UpdateItem[] {
  const seen = new Set<string>();
  const unique: UpdateItem[] = [];

  for (const item of items.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))) {
    const key = item.url || item.title;
    if (!key || seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }

  return unique.slice(0, 50);
}

export async function fetchAllUpdates(): Promise<UpdatesCache> {
  const results = await Promise.all(AI_FEEDS.map(fetchFeed));
  const items = dedupeAndSort(results.flat());

  return {
    fetchedAt: new Date().toISOString(),
    items,
    sources: AI_FEEDS.map((f) => f.name),
  };
}

export async function getUpdates(options: { allowFetch?: boolean } = {}): Promise<UpdatesCache> {
  const { allowFetch = true } = options;

  const mem = getMemoryCache();
  if (mem && isCacheFresh(mem)) return mem;

  const fileCache = readCacheFile();
  if (fileCache && isCacheFresh(fileCache)) {
    setMemoryCache(fileCache);
    return fileCache;
  }

  if (allowFetch) {
    try {
      const fresh = await fetchAllUpdates();
      if (fresh.items.length > 0) {
        try {
          writeCacheFile(fresh);
        } catch {
          // Read-only filesystem (e.g. Vercel) · still serve the fetched data.
        }
        setMemoryCache(fresh);
        return fresh;
      }
    } catch {
      // fall through to stale cache / seed
    }
  }

  if (fileCache && fileCache.items.length > 0) {
    setMemoryCache(fileCache);
    return fileCache;
  }

  const seed = readSeedFile();
  if (seed && seed.items.length > 0) {
    setMemoryCache(seed);
    return seed;
  }

  return {
    fetchedAt: new Date().toISOString(),
    items: [],
    sources: [],
  };
}
