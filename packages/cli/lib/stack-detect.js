import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { loadBundles } from "@nebhron/catalog";

const SIGNALS = [
  {
    id: "nextjs",
    weight: 3,
    detect: (root) => {
      const pkg = readPackageJson(root);
      if (!pkg) return false;
      return Boolean(
        pkg.dependencies?.next ||
          pkg.devDependencies?.next ||
          existsSync(join(root, "next.config.ts")) ||
          existsSync(join(root, "next.config.js")) ||
          existsSync(join(root, "next.config.mjs")),
      );
    },
  },
  {
    id: "react",
    weight: 2,
    detect: (root) => {
      const pkg = readPackageJson(root);
      return Boolean(pkg?.dependencies?.react || pkg?.devDependencies?.react);
    },
  },
  {
    id: "supabase",
    weight: 3,
    detect: (root) =>
      existsSync(join(root, "supabase")) ||
      Boolean(readPackageJson(root)?.dependencies?.["@supabase/supabase-js"]),
  },
  {
    id: "python",
    weight: 2,
    detect: (root) =>
      existsSync(join(root, "pyproject.toml")) ||
      existsSync(join(root, "requirements.txt")) ||
      existsSync(join(root, "setup.py")),
  },
  {
    id: "cursor",
    weight: 2,
    detect: (root) =>
      existsSync(join(root, ".cursor")) || existsSync(join(root, ".agents")),
  },
  {
    id: "claude",
    weight: 2,
    detect: (root) => existsSync(join(root, ".claude")),
  },
  {
    id: "typescript",
    weight: 1,
    detect: (root) =>
      existsSync(join(root, "tsconfig.json")) ||
      Boolean(readPackageJson(root)?.devDependencies?.typescript),
  },
  {
    id: "vercel",
    weight: 1,
    detect: (root) => existsSync(join(root, "vercel.json")),
  },
];

const BUNDLE_MATCHES = [
  {
    bundle: "fullstack-web-dev",
    signals: ["nextjs", "react", "typescript"],
    minScore: 4,
    reason: "Next.js + React project detected",
  },
  {
    bundle: "supabase-stack",
    signals: ["supabase"],
    minScore: 3,
    reason: "Supabase project detected",
  },
  {
    bundle: "ai-agent-toolkit",
    signals: ["cursor", "claude"],
    minScore: 3,
    reason: "Agent IDE project - AI toolkit recommended",
  },
];

function readPackageJson(root) {
  const path = join(root, "package.json");
  if (!existsSync(path)) return null;
  try {
    return JSON.parse(readFileSync(path, "utf-8"));
  } catch {
    return null;
  }
}

export function detectStack(root = process.cwd()) {
  const detected = [];
  for (const signal of SIGNALS) {
    if (signal.detect(root)) {
      detected.push(signal.id);
    }
  }
  return detected;
}

export function recommendBundles(root = process.cwd()) {
  const signals = detectStack(root);
  const signalSet = new Set(signals);
  const bundles = loadBundles();
  const recommendations = [];

  for (const match of BUNDLE_MATCHES) {
    const score = match.signals.reduce(
      (sum, s) => sum + (signalSet.has(s) ? (SIGNALS.find((x) => x.id === s)?.weight ?? 1) : 0),
      0,
    );
    if (score >= match.minScore) {
      const bundle = bundles.find((b) => b.slug === match.bundle);
      if (bundle) {
        recommendations.push({
          slug: match.bundle,
          name: bundle.name,
          description: bundle.description,
          reason: match.reason,
          score,
          resourceCount: bundle.resources.length,
        });
      }
    }
  }

  recommendations.sort((a, b) => b.score - a.score);

  if (recommendations.length === 0 && bundles.length > 0) {
    const fallback = bundles.find((b) => b.slug === "ai-agent-toolkit") ?? bundles[0];
    recommendations.push({
      slug: fallback.slug,
      name: fallback.name,
      description: fallback.description,
      reason: "General agent toolkit - works with any project",
      score: 0,
      resourceCount: fallback.resources.length,
    });
  }

  return { signals, recommendations };
}
