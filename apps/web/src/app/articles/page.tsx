import Link from "next/link";
import { getAllArticles } from "@/lib/articles";

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <main className="mx-auto max-w-[65ch] px-5 py-16 lg:px-8 lg:py-24">
      <h1 className="text-3xl font-medium tracking-tight text-ink md:text-4xl">Articles</h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        Ideas, workflows, and prompts for the agent-native era
      </p>

      {articles.length === 0 ? (
        <p className="mt-12 text-sm text-ink-muted">No articles yet.</p>
      ) : (
        <div className="mt-14 divide-y divide-line border-t border-line">
          {articles.map((article) => (
            <article key={article.slug} className="py-8">
              <Link href={`/articles/${article.slug}`} className="group block">
                <time
                  className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint"
                  dateTime={article.date}
                >
                  {formatDate(article.date)}
                </time>
                <h2 className="mt-2 text-xl font-medium tracking-tight text-ink group-hover:text-ink">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{article.excerpt}</p>
                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-ink-faint">
                  <span>@{article.author}</span>
                  {article.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

function formatDate(date: string) {
  if (!date) return "";
  try {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return date;
  }
}
