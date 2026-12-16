#!/usr/bin/env node
/**
 * Fetch AI updates from RSS feeds and write data/ai-updates-cache.json.
 * Run manually or via .github/workflows/ai-updates.yml (every 6 hours).
 */
import { createHash } from "node:crypto";
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import Parser from "rss-parser";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(__dirname, "..");
const CACHE_PATH = join(REPO_ROOT, "data/ai-updates-cache.json");

const FEEDS = [
  { name: "Hacker News", url: "https://hnrss.org/newest?q=AI+OR+LLM+OR+Claude+OR+GPT+OR+agent", defaultCategory: "agents" },
  { name: "OpenAI", url: "https://openai.com/blog/rss.xml", defaultCategory: "models" },
  { name: "Google AI", url: "https://blog.google/technology/ai/rss/", defaultCategory: "models" },
  { name: "The Verge", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml", defaultCategory: "industry" },
  { name: "TechCrunch", url: "https://techcrunch.com/category/artificial-intelligence/feed/", defaultCategory: "industry" },
  { name: "arXiv cs.AI", url: "http://export.arxiv.org/rss/cs.AI", defaultCategory: "research" },
  { name: "Simon Willison", url: "https://simonwillison.net/atom/everything/", defaultCategory: "tools" },
  { name: "MIT Tech Review", url: "https://www.technologyreview.com/topic/artificial-intelligence/feed", defaultCategory: "research" },
];

const KEYWORDS = {
  models: ["gpt", "claude", "gemini", "llama", "model", "openai", "anthropic"],
  tools: ["tool", "sdk", "api", "framework", "mcp", "cursor", "release"],
  research: ["paper", "arxiv", "study", "benchmark", "research"],
  agents: ["agent", "agentic", "autonomous", "workflow", "assistant"],
  policy: ["regulation", "policy", "law", "safety", "ethics", "government"],
  industry: ["funding", "startup", "acquisition", "enterprise", "market"],
};

const parser = new Parser({
  timeout: 15000,
  headers: { "User-Agent": "Nebhron-AI-Updates/0.1 (+https://nebhron.dev)" },
});

function hashUrl(url) {
  return createHash("sha256").update(url).digest("hex").slice(0, 12);
}

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function inferCategory(title, excerpt, fallback) {
  const text = `${title} ${excerpt}`.toLowerCase();
  let best = fallback;
  let bestScore = 0;
  for (const [cat, words] of Object.entries(KEYWORDS)) {
    const score = words.filter((w) => text.includes(w)).length;
    if (score > bestScore) { bestScore = score; best = cat; }
  }
  return best;
}

async function fetchFeed(feed) {
  try {
    const parsed = await parser.parseURL(feed.url);
    return (parsed.items ?? []).slice(0, 8).map((item) => {
      const url = item.link ?? item.guid ?? "";
      const excerpt = stripHtml(item.contentSnippet ?? item.summary ?? "").slice(0, 200);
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
  } catch (err) {
    console.warn(`  ✗ ${feed.name}: ${err.message}`);
    return [];
  }
}

async function main() {
  console.log("Fetching AI updates from", FEEDS.length, "feeds…\n");

  const results = await Promise.all(FEEDS.map(fetchFeed));
  const seen = new Set();
  const items = [];

  for (const item of results.flat().sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))) {
    const key = item.url || item.title;
    if (!key || seen.has(key)) continue;
    seen.add(key);
    items.push(item);
    if (items.length >= 50) break;
  }

  const cache = {
    fetchedAt: new Date().toISOString(),
    items,
    sources: FEEDS.map((f) => f.name),
  };

  const dir = join(REPO_ROOT, "data");
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2) + "\n");

  console.log(`✓ Wrote ${items.length} items to data/ai-updates-cache.json`);
  for (const feed of FEEDS) {
    const count = items.filter((i) => i.source === feed.name).length;
    console.log(`  ${feed.name}: ${count}`);
  }
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
