import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleContent } from "@/components/ArticleContent";
import { getArticleBySlug, getArticleSlugs } from "@/lib/articles";
import styles from "./article.module.css";

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className={styles.article}>
      <Link href="/articles" className={styles.back}>
        ← All articles
      </Link>

      <header className={styles.header}>
        <div className={styles.tags}>
          {article.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
        <h1>{article.title}</h1>
        <div className={styles.byline}>
          <span className={styles.author}>@{article.author}</span>
          <time dateTime={article.date}>{formatDate(article.date)}</time>
        </div>
      </header>

      <ArticleContent segments={article.segments} />
    </main>
  );
}

function formatDate(date: string) {
  if (!date) return "";
  try {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return date;
  }
}
