"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type BrowseItem = {
  slug: string;
  name: string;
  description: string;
  type: string;
  tags: string[];
  href: string;
  runtimes?: string[];
  verified?: boolean;
  stars?: number;
  install?: string;
};

const TYPE_FILTERS = [
  { id: "all", label: "All" },
  { id: "bundle", label: "Bundles" },
  { id: "skill", label: "Skills" },
  { id: "mcp", label: "MCPs" },
  { id: "rule", label: "Rules" },
  { id: "directory", label: "Directories" },
];

const RUNTIME_FILTERS = ["all", "cursor", "claude", "codex"];

function formatStars(stars: number) {
  return stars >= 1000 ? `${(stars / 1000).toFixed(1)}k` : String(stars);
}

function agentPrompt(item: BrowseItem) {
  const via = item.install ? `Run: ${item.install}` : `See ${item.href}`;
  return `Add "${item.name}" (${item.type}) to this project. ${via}\nThen verify the setup with: npx nebhron doctor`;
}

export function BrowseClient({
  items,
  initialType = "all",
  initialRuntime = "all",
  initialQuery = "",
}: {
  items: BrowseItem[];
  initialType?: string;
  initialRuntime?: string;
  initialQuery?: string;
}) {
  const [type, setType] = useState(initialType);
  const [runtime, setRuntime] = useState(initialRuntime);
  const [query, setQuery] = useState(initialQuery);
  const [copied, setCopied] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return items.filter((item) => {
      if (type !== "all" && item.type !== type) return false;
      if (runtime !== "all" && item.runtimes && !item.runtimes.includes(runtime)) return false;
      if (!q) return true;
      const hay = [item.slug, item.name, item.description, ...item.tags].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }, [items, type, runtime, query]);

  function copyPrompt(e: React.MouseEvent, item: BrowseItem) {
    e.preventDefault();
    e.stopPropagation();
    try {
      navigator.clipboard.writeText(agentPrompt(item));
      setCopied(item.slug);
      setTimeout(() => setCopied(null), 1400);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <>
      <div className="mb-10 flex flex-col gap-6">
        <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-line pb-3">
          {TYPE_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setType(f.id)}
              className={cn(
                "pb-3 -mb-3 border-b text-[13px] transition-colors",
                type === f.id
                  ? "border-primary text-ink"
                  : "border-transparent text-ink-faint hover:text-ink-muted",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <select
            className="h-9 rounded-sm border border-line bg-transparent px-3 text-sm text-ink-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            value={runtime}
            onChange={(e) => setRuntime(e.target.value)}
            aria-label="Filter by runtime"
          >
            {RUNTIME_FILTERS.map((r) => (
              <option key={r} value={r}>
                {r === "all" ? "All runtimes" : r}
              </option>
            ))}
          </select>
          <Input
            type="search"
            placeholder="Search catalog"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search catalog"
            className="border-line bg-transparent sm:max-w-sm"
          />
        </div>
      </div>

      <p className="mb-6 font-mono text-[11px] text-ink-faint">
        {filtered.length} resource{filtered.length !== 1 ? "s" : ""}
      </p>

      {filtered.length === 0 ? (
        <p className="border border-dashed border-line px-5 py-12 text-center text-sm text-ink-muted">
          No results. Try broader terms or browse bundles.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={`${item.type}-${item.slug}`}
              id={item.slug}
              className="group border border-line transition-colors duration-200 hover:border-border"
            >
              <Link href={item.href} className="block h-full p-6">
                <div className="mb-4 flex items-start justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                    {item.type}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 font-mono text-[10px] text-ink-faint hover:text-ink"
                      onClick={(e) => copyPrompt(e, item)}
                      title="Copy an agent-ready install prompt"
                    >
                      {copied === item.slug ? "copied" : "copy"}
                    </Button>
                    {item.verified && (
                      <span className="font-mono text-[10px] text-primary" title="Verified">
                        ok
                      </span>
                    )}
                  </div>
                </div>
                <h2 className="text-base font-medium tracking-tight text-ink">{item.name}</h2>
                <p className="mt-2 line-clamp-2 max-w-[55ch] text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-ink-faint">
                  {item.stars != null && item.stars > 0 && (
                    <span>★ {formatStars(item.stars)}</span>
                  )}
                  {item.runtimes?.slice(0, 3).map((r) => (
                    <span key={r}>{r}</span>
                  ))}
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
