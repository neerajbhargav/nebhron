"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type SearchItem = {
  slug: string;
  name: string;
  type: string;
  description: string;
  verified?: boolean;
  install?: string;
  href: string;
};

export function SearchDemo({
  items,
  quiet = false,
}: {
  items: SearchItem[];
  quiet?: boolean;
}) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return items.slice(0, quiet ? 4 : 5);
    return items
      .filter((item) => {
        const hay = [item.slug, item.name, item.type, item.description].join(" ").toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 8);
  }, [query, items, quiet]);

  return (
    <section
      className={cn(
        "w-full border border-line",
        quiet ? "bg-transparent p-4 opacity-90" : "bg-transparent p-4 md:p-5",
      )}
    >
      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
        Search
      </p>
      <Input
        type="search"
        className="h-9 border-line bg-transparent font-mono text-sm"
        placeholder="fullstack, mcp, skill…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search marketplace"
      />
      <div className="mt-3 border-t border-line">
        {results.length === 0 ? (
          <p className="px-1 py-5 text-center text-sm text-ink-muted">
            No results for &quot;{query}&quot;
          </p>
        ) : (
          results.map((item) => (
            <Link
              key={`${item.type}-${item.slug}`}
              href={item.href}
              className="flex items-center gap-3 border-b border-line px-1 py-2.5 transition-colors last:border-b-0 hover:text-ink"
            >
              <span className="w-14 shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                {item.type}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-ink-muted group-hover:text-ink">
                {item.name}
              </span>
              {item.verified && (
                <span className="shrink-0 font-mono text-[10px] text-primary">ok</span>
              )}
            </Link>
          ))
        )}
      </div>
    </section>
  );
}
