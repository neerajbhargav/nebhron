"use client";

import Link from "next/link";
import { SearchDemo, type SearchItem } from "@/components/SearchDemo";
import { CodeBlock } from "@/components/CodeBlock";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/motion/reveal";

type Bundle = {
  slug: string;
  name: string;
  description: string;
  version: string;
  resources: unknown[];
  agents: string[];
};

type Stats = {
  resourceCount: number;
  mcpCount: number;
  bundleCount: number;
  verifiedCount: number;
};

const MCP_SNIPPET = `{
  "mcpServers": {
    "nebhron": {
      "command": "npx",
      "args": ["-y", "@nebhron/mcp"]
    }
  }
}`;

export function HomeClient({
  featured,
  stats,
  searchItems,
}: {
  featured: Bundle[];
  stats: Stats;
  searchItems: SearchItem[];
  heroAscii: string;
  signalAscii: string;
}) {
  const primary = featured.slice(0, 2);

  return (
    <main className="mx-auto max-w-[1100px] px-5 lg:px-8">
      {/* Manifesto hero · left-aligned, brand first */}
      <section className="relative grid grid-cols-1 gap-16 py-24 md:py-32 lg:grid-cols-12 lg:gap-10 lg:py-36">
        <div className="lg:col-span-7">
          <FadeUp>
            <h1 className="text-[clamp(2.75rem,7vw,5rem)] font-medium tracking-tighter text-ink">
              Nebhron
            </h1>
          </FadeUp>
          <FadeUp delay={0.06}>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
              Harness
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-8 max-w-[36ch] text-[15px] leading-relaxed text-ink-muted md:text-base">
              Curated skills, MCPs, and rules. Install a whole harness with one command.
            </p>
          </FadeUp>
          <FadeUp delay={0.14} className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/browse">Browse catalog</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/docs/mcp-setup">Add MCP</Link>
            </Button>
          </FadeUp>
        </div>

        <FadeUp delay={0.16} className="lg:col-span-5 lg:pt-16">
          <SearchDemo items={searchItems} quiet />
        </FadeUp>
      </section>

      {/* Spec-sheet stats · mono + thin rules */}
      <section className="border-y border-line py-8 sm:py-10">
        <dl className="grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-0">
          {[
            { value: stats.resourceCount, label: "Resources" },
            { value: stats.mcpCount, label: "MCPs" },
            { value: stats.bundleCount, label: "Bundles" },
            { value: stats.verifiedCount, label: "Verified" },
          ].map((s, i) => (
            <div
              key={s.label}
              className={i > 0 ? "sm:border-l sm:border-line sm:pl-8" : undefined}
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                {s.label}
              </dt>
              <dd className="mt-2 font-mono text-2xl tracking-tight text-ink tabular-nums md:text-3xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Featured · 2-col asymmetric product cards */}
      <section className="py-24 md:py-32">
        <div className="mb-12 flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-medium tracking-tight text-ink md:text-3xl">
            Featured harnesses
          </h2>
          <Link
            href="/browse?type=bundle"
            className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint hover:text-ink"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {primary.map((bundle, i) => (
            <Link
              key={bundle.slug}
              href={`/bundles/${bundle.slug}`}
              className={`group block border border-line p-8 transition-colors duration-200 hover:border-border md:p-10 ${
                i === 0 ? "md:col-span-7" : "md:col-span-5"
              }`}
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                  Harness
                </span>
                <span className="font-mono text-[10px] text-ink-faint">v{bundle.version}</span>
              </div>
              <h3 className="text-xl font-medium tracking-tight text-ink md:text-2xl">
                {bundle.name}
              </h3>
              <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-ink-muted">
                {bundle.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-ink-faint">
                <span>{bundle.resources.length} resources</span>
                {bundle.agents.map((a) => (
                  <span key={a}>{a}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works · stacked list */}
      <section className="grid grid-cols-1 gap-12 border-t border-line py-24 md:py-32 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <h2 className="text-2xl font-medium tracking-tight text-ink md:text-3xl">
            Discover. Install. Verify.
          </h2>
          <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-ink-muted">
            Search via MCP or the web, write a lockfile in one command, then prove it with doctor.
          </p>
        </div>
        <div className="flex flex-col divide-y divide-line border-t border-line lg:col-span-7 lg:col-start-6">
          {[
            {
              title: "Discover",
              body: "Agent searches via MCP or you browse the catalog.",
            },
            {
              title: "Install",
              body: "One command writes your stack and a lockfile.",
            },
            {
              title: "Verify",
              body: "nebhron doctor proves the setup actually works.",
            },
          ].map((step) => (
            <div key={step.title} className="py-7">
              <h3 className="text-base font-medium text-ink">{step.title}</h3>
              <p className="mt-2 max-w-[50ch] text-sm text-ink-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MCP setup */}
      <section className="border border-line px-6 py-10 md:px-10 md:py-14 mb-8">
        <div className="max-w-xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">Setup</p>
          <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink">MCP</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            Add the Nebhron MCP server to Cursor or Claude Desktop to search and install without
            leaving your agent.
          </p>
          <div className="mt-8">
            <CodeBlock code={MCP_SNIPPET} label=".cursor/mcp.json" />
          </div>
          <Button asChild variant="outline" className="mt-8">
            <Link href="/docs/mcp-setup">Full setup guide</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
