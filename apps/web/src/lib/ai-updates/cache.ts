import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import type { UpdatesCache } from "./types";
import { CACHE_TTL_MS } from "./types";

function getDataDir() {
  const fromWeb = join(process.cwd(), "../../data");
  if (existsSync(fromWeb)) return fromWeb;
  const fromRoot = join(process.cwd(), "data");
  if (existsSync(fromRoot)) return fromRoot;
  return fromWeb;
}

export function getCachePath() {
  return join(getDataDir(), "ai-updates-cache.json");
}

export function getSeedPath() {
  return join(getDataDir(), "ai-updates.json");
}

export function readCacheFile(): UpdatesCache | null {
  const cachePath = getCachePath();
  if (!existsSync(cachePath)) return null;
  try {
    return JSON.parse(readFileSync(cachePath, "utf-8")) as UpdatesCache;
  } catch {
    return null;
  }
}

export function readSeedFile(): UpdatesCache | null {
  const seedPath = getSeedPath();
  if (!existsSync(seedPath)) return null;
  try {
    return JSON.parse(readFileSync(seedPath, "utf-8")) as UpdatesCache;
  } catch {
    return null;
  }
}

export function writeCacheFile(cache: UpdatesCache) {
  const dir = getDataDir();
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(getCachePath(), JSON.stringify(cache, null, 2) + "\n");
}

export function isCacheFresh(cache: UpdatesCache): boolean {
  const age = Date.now() - new Date(cache.fetchedAt).getTime();
  return age < CACHE_TTL_MS;
}

export function hashUrl(url: string): string {
  return createHash("sha256").update(url).digest("hex").slice(0, 12);
}

// In-memory cache for API route hot path
let memoryCache: UpdatesCache | null = null;
let memoryCacheAt = 0;

export function getMemoryCache(): UpdatesCache | null {
  if (!memoryCache) return null;
  if (Date.now() - memoryCacheAt > CACHE_TTL_MS) {
    memoryCache = null;
    return null;
  }
  return memoryCache;
}

export function setMemoryCache(cache: UpdatesCache) {
  memoryCache = cache;
  memoryCacheAt = Date.now();
}
