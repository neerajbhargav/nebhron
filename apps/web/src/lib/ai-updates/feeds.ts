import type { UpdateCategory } from "./types";

export type FeedConfig = {
  id: string;
  name: string;
  url: string;
  defaultCategory: UpdateCategory;
};

export const AI_FEEDS: FeedConfig[] = [
  {
    id: "hn-ai",
    name: "Hacker News",
    url: "https://hnrss.org/newest?q=AI+OR+LLM+OR+Claude+OR+GPT+OR+agent",
    defaultCategory: "agents",
  },
  {
    id: "openai",
    name: "OpenAI",
    url: "https://openai.com/blog/rss.xml",
    defaultCategory: "models",
  },
  {
    id: "google-ai",
    name: "Google AI",
    url: "https://blog.google/technology/ai/rss/",
    defaultCategory: "models",
  },
  {
    id: "verge-ai",
    name: "The Verge",
    url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml",
    defaultCategory: "industry",
  },
  {
    id: "techcrunch-ai",
    name: "TechCrunch",
    url: "https://techcrunch.com/category/artificial-intelligence/feed/",
    defaultCategory: "industry",
  },
  {
    id: "arxiv-ai",
    name: "arXiv cs.AI",
    url: "http://export.arxiv.org/rss/cs.AI",
    defaultCategory: "research",
  },
  {
    id: "simonw",
    name: "Simon Willison",
    url: "https://simonwillison.net/atom/everything/",
    defaultCategory: "tools",
  },
  {
    id: "mit-tech-review",
    name: "MIT Tech Review",
    url: "https://www.technologyreview.com/topic/artificial-intelligence/feed",
    defaultCategory: "research",
  },
];
