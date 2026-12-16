import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { parseArticleBody, type ContentSegment } from "./markdown";

export type ArticleMeta = {
  title: string;
  slug: string;
  author: string;
  date: string;
  tags: string[];
  excerpt: string;
};

export type Article = ArticleMeta & {
  content: string;
  segments: ContentSegment[];
};

function getArticlesDir() {
  // apps/web cwd during dev/build → repo root content/articles
  const fromWeb = join(process.cwd(), "../../content/articles");
  if (existsSync(fromWeb)) return fromWeb;
  // fallback: cwd is repo root
  const fromRoot = join(process.cwd(), "content/articles");
  if (existsSync(fromRoot)) return fromRoot;
  return fromWeb;
}

function parseMeta(data: Record<string, unknown>, slug: string): ArticleMeta {
  return {
    title: String(data.title ?? slug),
    slug: String(data.slug ?? slug),
    author: String(data.author ?? "nebhron"),
    date: String(data.date ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    excerpt: String(data.excerpt ?? ""),
  };
}

export function getAllArticles(): ArticleMeta[] {
  const dir = getArticlesDir();
  if (!existsSync(dir)) return [];

  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = readFileSync(join(dir, file), "utf-8");
      const { data } = matter(raw);
      const slug = file.replace(/\.md$/, "");
      return parseMeta(data, slug);
    })
    .sort((a, b) => (b.date > a.date ? 1 : -1));
}

export function getArticleBySlug(slug: string): Article | null {
  const dir = getArticlesDir();
  const filePath = join(dir, `${slug}.md`);
  if (!existsSync(filePath)) return null;

  const raw = readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const meta = parseMeta(data, slug);

  return {
    ...meta,
    content,
    segments: parseArticleBody(content),
  };
}

export function getArticleSlugs(): string[] {
  return getAllArticles().map((a) => a.slug);
}
