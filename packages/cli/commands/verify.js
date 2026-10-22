import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { getRepoRoot, loadBundles } from "@nebhron/catalog";
import { parseInstallCommand, MCP_SERVERS } from "@nebhron/install-engine";
import { parseRepoUrl } from "../lib/stash-store.js";

const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const CATALOG_PATH = "data/catalog.json";
const REPORT_PATH = "data/verify-report.json";
const CACHE_PATH = ".cache/verify-http.json";
// The skills CLI searches up to 5 directories below the repo root.
const MAX_SKILL_DEPTH = 7;
const MAX_SKILL_FILES = 300;

/**
 * HTTP GET with a JSON file cache. Returns { status, body }.
 * Rate limits and server errors throw, so they abort the run
 * instead of being recorded as catalog failures.
 */
export function createCachedGet({ cachePath, fetchImpl = fetch, now = Date.now, token } = {}) {
  let cache = {};
  try {
    cache = JSON.parse(readFileSync(cachePath, "utf-8"));
  } catch {
    /* no cache yet */
  }

  async function get(url, { accept = "application/json", text = false } = {}) {
    const hit = cache[url];
    if (hit && now() - hit.at < CACHE_TTL_MS) return hit;

    const headers = { Accept: accept, "User-Agent": "nebhron-verify" };
    if (token && url.startsWith("https://api.github.com/")) headers.Authorization = `Bearer ${token}`;
    const res = await fetchImpl(url, { headers });
    if (res.status === 403 || res.status === 429 || res.status >= 500) {
      throw new Error(`${url} returned HTTP ${res.status} (rate limit or outage; set GITHUB_TOKEN)`);
    }
    const body = res.ok ? (text ? await res.text() : await res.json()) : null;
    const entry = { at: now(), status: res.status, body };
    cache[url] = entry;
    return entry;
  }

  get.save = () => {
    if (!cachePath) return;
    mkdirSync(dirname(cachePath), { recursive: true });
    writeFileSync(cachePath, JSON.stringify(cache));
  };
  return get;
}

function skillName(markdown) {
  const front = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const name = front?.[1].match(/^name:\s*["']?([^"'\r\n]+?)["']?\s*$/m);
  return name?.[1] ?? null;
}

async function checkRepo(get, owner, repo) {
  const res = await get(`https://api.github.com/repos/${owner}/${repo}`);
  if (res.status !== 200) {
    return { ok: false, detail: `github.com/${owner}/${repo} returned HTTP ${res.status}` };
  }
  const { full_name, archived, stargazers_count, default_branch } = res.body;
  if (full_name.toLowerCase() !== `${owner}/${repo}`.toLowerCase()) {
    return { ok: false, detail: `github.com/${owner}/${repo} moved to ${full_name}` };
  }
  if (archived) return { ok: false, detail: `${full_name} is archived` };
  return { ok: true, detail: full_name, stars: stargazers_count, branch: default_branch };
}

async function checkSkills(get, owner, repo, branch, wanted) {
  const head = await get(`https://api.github.com/repos/${owner}/${repo}/commits/${branch}`, {
    accept: "application/vnd.github.sha",
    text: true,
  });
  if (head.status !== 200) return { ok: false, detail: `could not resolve ${branch} (HTTP ${head.status})` };
  const sha = head.body.trim();

  const tree = await get(`https://api.github.com/repos/${owner}/${repo}/git/trees/${sha}?recursive=1`);
  if (tree.status !== 200) return { ok: false, sha, detail: `tree returned HTTP ${tree.status}` };
  const files = tree.body.tree
    .map((t) => t.path)
    .filter((p) => basename(p) === "SKILL.md" && p.split("/").length <= MAX_SKILL_DEPTH);
  const truncated = tree.body.truncated ? " (tree truncated)" : "";

  if (files.length === 0) return { ok: false, sha, detail: `no SKILL.md found${truncated}` };
  if (wanted.length === 0) return { ok: true, sha, detail: `${files.length} SKILL.md file(s)` };

  // The skills CLI matches --skill against the SKILL.md frontmatter name.
  // Check files whose folder already has the wanted name first.
  const want = new Set(wanted.map((w) => w.toLowerCase()));
  const folder = (p) => basename(dirname(p)).toLowerCase();
  const ordered = [...files.filter((p) => want.has(folder(p))), ...files.filter((p) => !want.has(folder(p)))];
  const found = new Map();
  for (const path of ordered.slice(0, MAX_SKILL_FILES)) {
    const raw = await get(`https://raw.githubusercontent.com/${owner}/${repo}/${sha}/${path}`, {
      accept: "text/plain",
      text: true,
    });
    const name = raw.status === 200 ? skillName(raw.body)?.toLowerCase() : null;
    if (name && want.has(name) && !found.has(name)) found.set(name, path);
    if (found.size === want.size) break;
  }
  const missing = wanted.filter((w) => !found.has(w.toLowerCase()));
  if (missing.length) {
    return { ok: false, sha, detail: `no skill named ${missing.join(", ")} in ${owner}/${repo}${truncated}` };
  }
  return { ok: true, sha, detail: [...found.values()].join(", ") };
}

async function checkNpmPackage(get, pkg) {
  const res = await get(`https://registry.npmjs.org/${pkg.replace("/", "%2f")}`, {
    accept: "application/vnd.npm.install-v1+json",
  });
  if (res.status !== 200) return { ok: false, detail: `npm ${pkg} returned HTTP ${res.status}` };
  const latest = res.body["dist-tags"]?.latest;
  const deprecated = res.body.versions?.[latest]?.deprecated;
  if (deprecated) return { ok: false, detail: `npm ${pkg}@${latest} is deprecated: ${deprecated}` };
  return { ok: true, detail: `npm ${pkg}@${latest}` };
}

/** Check one catalog resource. Returns { status: pass|fail|skip, checks, repo, sha, stars }. */
async function verifyResource(get, r) {
  const checks = [];
  const add = (name, result) => {
    checks.push({ name, ok: result.ok, detail: result.detail });
    return result;
  };
  const out = { slug: r.slug, type: r.type, checks };

  let source = null;
  if (r.install?.command) {
    try {
      source = parseInstallCommand(r.install.command);
      add("install-command", { ok: true, detail: r.install.command });
    } catch (err) {
      add("install-command", { ok: false, detail: err.message });
    }
  }

  const linked = r.links?.github ? parseRepoUrl(r.links.github) : null;
  if (source && linked && `${linked.owner}/${linked.repo}`.toLowerCase() !== `${source.owner}/${source.repo}`.toLowerCase()) {
    add("links-match", {
      ok: false,
      detail: `links.github is ${linked.owner}/${linked.repo} but the install uses ${source.owner}/${source.repo}`,
    });
  }

  const repo = source ?? (linked?.owner ? linked : null);
  if (repo) {
    const res = add("github-repo", await checkRepo(get, repo.owner, repo.repo));
    out.repo = `${repo.owner}/${repo.repo}`;
    if (res.ok) {
      out.stars = res.stars;
      if (source) {
        const skills = add("skill-path", await checkSkills(get, repo.owner, repo.repo, res.branch, source.skills));
        out.sha = skills.sha;
      }
    }
  }

  const server = r.install?.mcp ? MCP_SERVERS[r.install.mcp] : null;
  if (server?.command === "npx") {
    const pkg = server.args.find((a) => !a.startsWith("-"));
    add("npm-package", await checkNpmPackage(get, pkg));
  }

  out.status = checks.length === 0 ? "skip" : checks.every((c) => c.ok) ? "pass" : "fail";
  return out;
}

/**
 * Check every catalog resource and every bundle ref.
 * `get` is the HTTP function from createCachedGet (tests pass a fake).
 */
export async function verifyCatalog({ resources, bundles, get, now = () => new Date() }) {
  const results = [];
  for (const r of resources) {
    const result = await verifyResource(get, r);
    if (r.verified && result.status !== "pass") {
      result.checks.push({ name: "verified-flag", ok: false, detail: "catalog says verified: true but the check did not pass" });
      result.status = "fail";
    }
    results.push(result);
  }

  const slugs = new Set(resources.map((r) => r.slug));
  const bundleResults = bundles.map((b) => {
    const missing = b.resources.map((x) => x.ref).filter((ref) => !slugs.has(ref));
    return { slug: b.slug, status: missing.length ? "fail" : "pass", missing };
  });

  const count = (s) => results.filter((r) => r.status === s).length;
  return {
    checkedAt: now().toISOString(),
    resources: resources.length,
    passed: count("pass"),
    failed: count("fail"),
    skipped: count("skip"),
    bundles: bundleResults,
    results,
  };
}

// Keep the catalog's existing \uXXXX escapes so a write only changes real values.
function writeAsciiJson(path, data) {
  const json = JSON.stringify(data, null, 2).replace(
    /[\u007f-￿]/g,
    (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"),
  );
  writeFileSync(path, json + "\n");
}

export async function verifyCommand(args = []) {
  const root = getRepoRoot();
  const write = args.includes("--write");
  const catalogFile = join(root, CATALOG_PATH);
  const catalog = JSON.parse(readFileSync(catalogFile, "utf-8"));
  const get = createCachedGet({
    cachePath: join(root, CACHE_PATH),
    token: process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN,
  });

  console.log(`nebhron verify — checking ${catalog.resources.length} catalog resources\n`);
  let report;
  try {
    // With --write, flags are recomputed, so do not fail on the old ones.
    const resources = write ? catalog.resources.map((r) => ({ ...r, verified: false })) : catalog.resources;
    report = await verifyCatalog({ resources, bundles: loadBundles(), get });
  } finally {
    get.save();
  }

  for (const r of report.results) {
    const bad = r.checks.filter((c) => !c.ok).map((c) => c.detail);
    if (r.status === "pass") console.log(`  ✓ ${r.slug}`);
    else if (r.status === "skip") console.log(`  - ${r.slug} — no GitHub repo or package to check`);
    else console.log(`  ✗ ${r.slug} — ${bad.join("; ")}`);
  }
  for (const b of report.bundles.filter((x) => x.status === "fail")) {
    console.log(`  ✗ bundle ${b.slug} — unknown refs: ${b.missing.join(", ")}`);
  }
  const badBundles = report.bundles.filter((b) => b.status === "fail").length;
  console.log(
    `\n${report.passed} passed, ${report.failed} failed, ${report.skipped} skipped of ${report.resources} resources; ` +
      `${report.bundles.length - badBundles}/${report.bundles.length} bundles resolve (${report.checkedAt})`,
  );

  if (write) {
    const byslug = new Map(report.results.map((r) => [r.slug, r]));
    for (const r of catalog.resources) {
      const result = byslug.get(r.slug);
      r.verified = result.status === "pass";
      if (result.stars != null) r.stars = result.stars;
    }
    writeAsciiJson(catalogFile, catalog);
    writeFileSync(join(root, REPORT_PATH), JSON.stringify(report, null, 2) + "\n");
    console.log(`Wrote ${CATALOG_PATH} (verified, stars) and ${REPORT_PATH}`);
  }

  return report.failed === 0 && badBundles === 0;
}
