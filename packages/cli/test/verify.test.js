import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { verifyCatalog, createCachedGet } from "../commands/verify.js";

const SHA = "a".repeat(40);
const skillMd = (name) => `---\nname: ${name}\ndescription: x\n---\n# body`;

// A fake GitHub + npm: one healthy skills repo, one archived repo, one MCP package.
const ROUTES = {
  "https://api.github.com/repos/good/skills": { full_name: "good/skills", archived: false, stargazers_count: 42, default_branch: "main" },
  "https://api.github.com/repos/good/skills/commits/main": SHA,
  [`https://api.github.com/repos/good/skills/git/trees/${SHA}?recursive=1`]: {
    truncated: false,
    tree: [{ path: "skills/alpha/SKILL.md" }, { path: "skills/beta-dir/SKILL.md" }, { path: "README.md" }],
  },
  [`https://raw.githubusercontent.com/good/skills/${SHA}/skills/alpha/SKILL.md`]: skillMd("alpha"),
  [`https://raw.githubusercontent.com/good/skills/${SHA}/skills/beta-dir/SKILL.md`]: skillMd("beta"),
  "https://api.github.com/repos/old/repo": { full_name: "old/repo", archived: true, stargazers_count: 1, default_branch: "main" },
  "https://api.github.com/repos/Old-Name/thing": { full_name: "new-owner/thing", archived: false, stargazers_count: 5, default_branch: "main" },
  "https://registry.npmjs.org/@upstash%2fcontext7-mcp": { "dist-tags": { latest: "1.0.0" }, versions: { "1.0.0": {} } },
  "https://registry.npmjs.org/@supabase%2fmcp-server-supabase": {
    "dist-tags": { latest: "2.0.0" },
    versions: { "2.0.0": { deprecated: "use something else" } },
  },
};

const fakeGet = async (url) => (url in ROUTES ? { status: 200, body: ROUTES[url] } : { status: 404, body: null });

const skill = (slug, command, extra = {}) => ({
  slug,
  type: "skill",
  install: { command },
  links: { github: `https://github.com/${command.split(" ")[3]}` },
  ...extra,
});

async function run(resources, bundles = []) {
  const report = await verifyCatalog({ resources, bundles, get: fakeGet, now: () => new Date("2026-10-22T00:00:00Z") });
  return { report, by: Object.fromEntries(report.results.map((r) => [r.slug, r])) };
}

test("a real repo, real SKILL.md and matching --skill names pass", async () => {
  const { by } = await run([
    skill("whole", "npx skills add good/skills"),
    skill("one", "npx skills add good/skills --skill alpha"),
    skill("by-frontmatter-name", "npx skills add good/skills --skill beta"),
  ]);
  for (const slug of ["whole", "one", "by-frontmatter-name"]) assert.equal(by[slug].status, "pass", slug);
  assert.equal(by.one.sha, SHA);
  assert.equal(by.one.stars, 42);
});

test("a planted bad entry fails: subpath install, unknown skill, missing repo", async () => {
  const { report, by } = await run([
    skill("subpath", "npx skills add good/skills/nextjs"),
    skill("unknown-skill", "npx skills add good/skills --skill nextjs"),
    skill("no-repo", "npx skills add nobody/nothing"),
    skill("shell", "npx skills add good/skills; rm -rf ~"),
  ]);
  assert.equal(report.failed, 4);
  assert.match(by.subpath.checks[0].detail, /Unsupported skills source/);
  assert.match(by["unknown-skill"].checks.find((c) => !c.ok).detail, /no skill named nextjs/);
  assert.match(by["no-repo"].checks.find((c) => !c.ok).detail, /HTTP 404/);
  assert.equal(by.shell.status, "fail");
});

test("archived, moved and mismatched repos fail", async () => {
  const { by } = await run([
    { slug: "archived", type: "mcp", links: { github: "https://github.com/old/repo" } },
    { slug: "moved", type: "mcp", links: { github: "https://github.com/Old-Name/thing" } },
    skill("mismatch", "npx skills add good/skills", { links: { github: "https://github.com/old/repo" } }),
  ]);
  assert.match(by.archived.checks[0].detail, /archived/);
  assert.match(by.moved.checks[0].detail, /moved to new-owner\/thing/);
  assert.match(by.mismatch.checks.find((c) => c.name === "links-match").detail, /links.github is old\/repo/);
});

test("MCP servers that --apply writes must exist on npm and not be deprecated", async () => {
  const { by } = await run([
    { slug: "ctx", type: "mcp", install: { mcp: "context7" } },
    { slug: "supa", type: "mcp", install: { mcp: "supabase" } },
  ]);
  assert.equal(by.ctx.status, "pass");
  assert.equal(by.supa.status, "fail");
  assert.match(by.supa.checks[0].detail, /deprecated/);
});

test("nothing to check is a skip, but a skip marked verified fails", async () => {
  const { by } = await run([
    { slug: "site", type: "directory", links: { homepage: "https://example.com" } },
    { slug: "claims", type: "directory", links: { homepage: "https://example.com" }, verified: true },
  ]);
  assert.equal(by.site.status, "skip");
  assert.equal(by.claims.status, "fail");
  assert.equal(by.claims.checks.at(-1).name, "verified-flag");
});

test("bundles must only reference catalog slugs", async () => {
  const { report } = await run([skill("whole", "npx skills add good/skills")], [
    { slug: "ok", resources: [{ ref: "whole" }] },
    { slug: "broken", resources: [{ ref: "whole" }, { ref: "ghost" }] },
  ]);
  assert.deepEqual(report.bundles, [
    { slug: "ok", status: "pass", missing: [] },
    { slug: "broken", status: "fail", missing: ["ghost"] },
  ]);
});

test("the HTTP cache reuses fresh entries and refuses to cache rate limits", async () => {
  const cachePath = join(mkdtempSync(join(tmpdir(), "nebhron-cache-")), "c.json");
  let calls = 0;
  let clock = 0;
  const fetchImpl = async (url) => {
    calls++;
    if (url.endsWith("/limited")) return { status: 403, ok: false };
    return { status: 200, ok: true, json: async () => ({ n: calls }) };
  };
  const get = createCachedGet({ cachePath, fetchImpl, now: () => clock });
  assert.deepEqual((await get("https://x/a")).body, { n: 1 });
  assert.deepEqual((await get("https://x/a")).body, { n: 1 });
  assert.equal(calls, 1);
  get.save();
  clock = 25 * 60 * 60 * 1000;
  const reloaded = createCachedGet({ cachePath, fetchImpl, now: () => clock });
  assert.deepEqual((await reloaded("https://x/a")).body, { n: 2 }, "stale after 24 h");
  await assert.rejects(reloaded("https://x/limited"), /HTTP 403/);
});
