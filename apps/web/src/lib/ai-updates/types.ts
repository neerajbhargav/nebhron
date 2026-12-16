export type UpdateCategory =
  | "models"
  | "tools"
  | "research"
  | "agents"
  | "policy"
  | "industry";

export type UpdateItem = {
  id: string;
  title: string;
  source: string;
  url: string;
  excerpt: string;
  publishedAt: string;
  category: UpdateCategory;
};

export type UpdatesCache = {
  fetchedAt: string;
  items: UpdateItem[];
  sources: string[];
};

export const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
