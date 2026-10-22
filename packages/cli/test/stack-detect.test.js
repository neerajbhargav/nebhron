import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { detectStack, recommendBundles } from "../lib/stack-detect.js";

function project(files) {
  const root = mkdtempSync(join(tmpdir(), "nebhron-stack-"));
  for (const [path, content] of Object.entries(files)) {
    const full = join(root, path);
    if (content === null) mkdirSync(full, { recursive: true });
    else {
      mkdirSync(join(full, ".."), { recursive: true });
      writeFileSync(full, content);
    }
  }
  return root;
}

const pkg = (deps, devDeps = {}) => JSON.stringify({ dependencies: deps, devDependencies: devDeps });

test("Next.js + React + TypeScript recommends fullstack-web-dev first", () => {
  const root = project({ "package.json": pkg({ next: "15", react: "19" }, { typescript: "5" }), "tsconfig.json": "{}" });
  assert.deepEqual(detectStack(root), ["nextjs", "react", "typescript"]);
  const { recommendations } = recommendBundles(root);
  assert.equal(recommendations[0].slug, "fullstack-web-dev");
  assert.equal(recommendations[0].score, 6);
});

test("a supabase/ folder recommends supabase-stack", () => {
  const root = project({ "supabase/config.toml": "" });
  assert.deepEqual(detectStack(root), ["supabase"]);
  assert.equal(recommendBundles(root).recommendations[0].slug, "supabase-stack");
});

test("Python + Supabase + Cursor gets only public bundles", () => {
  const root = project({ "pyproject.toml": "", "supabase": null, ".cursor": null });
  const slugs = recommendBundles(root).recommendations.map((r) => r.slug);
  assert.deepEqual(slugs, ["supabase-stack"]);
});

test("Cursor + Claude folders recommend ai-agent-toolkit", () => {
  const root = project({ ".cursor": null, ".claude": null });
  assert.deepEqual(detectStack(root), ["cursor", "claude"]);
  assert.equal(recommendBundles(root).recommendations[0].slug, "ai-agent-toolkit");
});

test("an empty project falls back to ai-agent-toolkit with score 0", () => {
  const { signals, recommendations } = recommendBundles(project({}));
  assert.deepEqual(signals, []);
  assert.equal(recommendations.length, 1);
  assert.equal(recommendations[0].slug, "ai-agent-toolkit");
  assert.equal(recommendations[0].score, 0);
});

test("a broken package.json is ignored, not fatal", () => {
  const root = project({ "package.json": "{not json", "tsconfig.json": "{}" });
  assert.deepEqual(detectStack(root), ["typescript"]);
});
