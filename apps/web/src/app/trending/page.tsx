import Link from "next/link";
import { PageWithBackground } from "@/components/PageBackground";
import { getTrending } from "@/lib/catalog";
import { Badge } from "@/components/ui/badge";

export default function TrendingPage() {
  const items = getTrending(20);

  return (
    <main className="mx-auto max-w-[900px] px-5 py-10 lg:px-8 lg:py-14">
      <PageWithBackground page="trending">
        <h1 className="text-3xl font-medium tracking-tight text-ink md:text-4xl">Trending</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Resources sorted by GitHub stars and installs
        </p>

        <div className="mt-10 divide-y divide-line border-t border-line">
          {items.map((item, i) => (
            <article key={item.slug} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:gap-5">
              <span className="w-8 shrink-0 font-mono text-sm text-ink-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant={
                      item.type === "skill" ||
                      item.type === "mcp" ||
                      item.type === "rule" ||
                      item.type === "bundle"
                        ? item.type
                        : "secondary"
                    }
                  >
                    {item.type}
                  </Badge>
                  <h2 className="text-base font-medium text-ink">
                    <Link href={`/resource/${item.slug}`} className="hover:text-primary">
                      {item.name}
                    </Link>
                  </h2>
                  {item.verified && <span className="text-xs text-primary">✓</span>}
                </div>
                <p className="mt-1 text-sm text-ink-muted">{item.description}</p>
                <div className="mt-2 flex flex-wrap gap-3 font-mono text-[11px] text-ink-faint">
                  {item.stars != null && item.stars > 0 && (
                    <span>
                      ★{" "}
                      {item.stars >= 1000
                        ? `${(item.stars / 1000).toFixed(1)}k`
                        : item.stars}{" "}
                      stars
                    </span>
                  )}
                  <span>@{item.publisher}</span>
                </div>
              </div>
              {item.install?.command ? (
                <code className="shrink-0 rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11px] text-ink-muted">
                  {item.install.command}
                </code>
              ) : null}
            </article>
          ))}
        </div>
      </PageWithBackground>
    </main>
  );
}
