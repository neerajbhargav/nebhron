"use client";

import { useState } from "react";
import { CodeBlock } from "./CodeBlock";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Resource = {
  ref: string;
  type: string;
  name: string;
  install: { type: string; value: string; hint?: string } | null;
};

type ReadmeData = {
  excerpt: string;
  steps: string[];
};

type InstallPanelProps = {
  slug: string;
  name?: string;
  agents: string[];
  resources: Resource[];
  mode?: "bundle" | "resource";
  readme?: ReadmeData;
  githubZip?: string;
  skillCopyText?: string;
};

export function InstallPanel({
  slug,
  name,
  agents,
  resources,
  mode = "bundle",
  readme,
  githubZip,
  skillCopyText,
}: InstallPanelProps) {
  const runtimes = agents.length ? agents : ["cursor", "claude", "codex"];
  const [runtime, setRuntime] = useState(runtimes[0] ?? "cursor");
  const [tab, setTab] = useState<"cli" | "easy">("cli");
  const [copied, setCopied] = useState(false);
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const dryCmd = `npx nebhron install ${slug}`;
  const applyCmd = `npx nebhron install ${slug} --apply --runtime ${runtime}`;

  const skillCount = resources.filter((r) => r.type === "skill").length;
  const mcpCount = resources.filter((r) => r.type === "mcp").length;
  const ruleCount = resources.filter((r) => r.type === "rule").length;

  const displayName = name ?? slug;
  const agentPrompt = `Install the Nebhron ${mode} "${displayName}" in this project. Run: ${applyCmd}\nThen verify with: npx nebhron doctor`;

  const defaultSteps =
    mode === "bundle"
      ? [
          `Download Nebhron if needed: open https://nebhron.dev/bundles/${slug}`,
          "Open Cursor (or your AI editor) and start a new chat",
          "Paste the install prompt below and send it. Your agent runs the install",
          "When done, open Settings → MCP and confirm servers were added",
          "Run Nebhron Doctor from the terminal, or ask your agent to verify the setup",
        ]
      : [
          "Open Cursor and start a new chat with your agent",
          "Paste the install prompt below. No terminal required",
          "Your agent will add the skill or MCP to your project",
          'Ask your agent: "Verify my agent setup with nebhron doctor"',
        ];

  const readmeSteps = readme?.steps?.length ? readme.steps : [];
  const steps = readmeSteps.length > 0 ? readmeSteps : defaultSteps;

  function toggleStep(i: number) {
    setChecked((prev) => ({ ...prev, [i]: !prev[i] }));
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(skillCopyText ?? agentPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <aside className="sticky top-20 border border-line p-6">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">Install</p>

      <div className="mt-5 flex gap-5 border-b border-line">
        {(
          [
            { id: "cli" as const, label: "CLI" },
            { id: "easy" as const, label: "Easy Install" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "-mb-px border-b pb-2.5 text-[13px] transition-colors",
              tab === t.id
                ? "border-primary text-ink"
                : "border-transparent text-ink-faint hover:text-ink-muted",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "cli" ? (
        <div className="mt-5 space-y-5">
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
              Runtime
            </p>
            <div className="flex flex-wrap gap-1.5">
              {runtimes.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setRuntime(a)}
                  className={cn(
                    "border px-2.5 py-1 font-mono text-[11px] transition-colors",
                    runtime === a
                      ? "border-primary text-primary"
                      : "border-line text-ink-faint hover:border-border hover:text-ink-muted",
                  )}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
          <CodeBlock code={applyCmd} label="CLI" />
          <CodeBlock code={dryCmd} label="Dry run" />
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          <p className="text-sm text-ink-muted">
            No terminal needed. Follow these steps in plain English.
          </p>

          {githubZip && (
            <Button asChild variant="outline" className="w-full">
              <a href={githubZip} download>
                Download ZIP
              </a>
            </Button>
          )}

          <ol className="space-y-2">
            {steps.map((step, i) => (
              <li key={i}>
                <label className="flex cursor-pointer gap-3 border border-line p-3 text-sm text-ink-muted transition-colors hover:border-border">
                  <input
                    type="checkbox"
                    checked={!!checked[i]}
                    onChange={() => toggleStep(i)}
                    className="mt-0.5 accent-[var(--accent-primary)]"
                  />
                  <span className={cn(checked[i] && "line-through opacity-60")}>{step}</span>
                </label>
              </li>
            ))}
          </ol>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
              Step {steps.length + 1}: Paste this to your agent
            </p>
            <pre className="max-h-40 overflow-auto border border-line bg-transparent p-3 font-mono text-[11px] leading-relaxed text-ink-muted whitespace-pre-wrap">
              {skillCopyText ?? agentPrompt}
            </pre>
            <Button type="button" className="w-full" onClick={copyPrompt}>
              {copied ? "Copied" : "Copy to clipboard"}
            </Button>
          </div>

          {readme?.excerpt && (
            <div className="border border-line p-3">
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                From the README
              </p>
              <p className="text-sm text-ink-muted">{readme.excerpt}</p>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 space-y-1 border-t border-line pt-5 font-mono text-[11px] text-ink-faint">
        <p className="mb-2 text-[10px] uppercase tracking-[0.12em] text-ink-muted">
          {mode === "bundle" ? "What you get" : "Adds"}
        </p>
        {skillCount > 0 && (
          <p>
            + {skillCount} skill{skillCount !== 1 ? "s" : ""}
          </p>
        )}
        {mcpCount > 0 && (
          <p>
            + {mcpCount} MCP{mcpCount !== 1 ? "s" : ""}
          </p>
        )}
        {ruleCount > 0 && (
          <p>
            + {ruleCount} rule{ruleCount !== 1 ? "s" : ""}
          </p>
        )}
        {mcpCount > 0 && <p>~ .cursor/mcp.json (merge)</p>}
        <p>+ .nebhron/lock.json (created)</p>
      </div>
    </aside>
  );
}
