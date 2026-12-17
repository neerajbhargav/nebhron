import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Where catalog data lives: $NEBHRON_DATA_DIR, the monorepo root (packages/catalog/../..),
 * or the `catalog/` folder shipped next to the bundled CLI (dist/../catalog).
 */
function findDataRoot() {
  const candidates = [
    process.env.NEBHRON_DATA_DIR,
    join(__dirname, "../.."),
    join(__dirname, "../catalog"),
    join(process.cwd(), "../.."), // Next.js app at apps/web (dev and Vercel functions)
    process.cwd(),
  ].filter(Boolean);
  return candidates.find((dir) => existsSync(join(dir, "data/catalog.json"))) ?? join(__dirname, "../..");
}
const REPO_ROOT = findDataRoot();
const INCLUDE_PRIVATE = process.env.NEBHRON_INCLUDE_PRIVATE === "1";

/**
 * Resolve Nebhron repo root (works from any workspace package).
 */
export function getRepoRoot() {
  return REPO_ROOT;
}

let _catalog = null;

/**
 * Load static catalog JSON (skills, MCPs, categories).
 */
export function loadCatalog() {
  if (!_catalog) {
    const path = join(REPO_ROOT, "data/catalog.json");
    const raw = JSON.parse(readFileSync(path, "utf-8"));
    // Derive category counts from resources — the JSON's hardcoded counts drift.
    const counts = {};
    for (const r of raw.resources ?? []) {
      counts[r.category] = (counts[r.category] ?? 0) + 1;
    }
    raw.categories = (raw.categories ?? []).map((c) => ({
      ...c,
      count: counts[c.id] ?? 0,
    }));
    _catalog = raw;
  }
  return _catalog;
}

/**
 * Get a single resource by slug.
 */
export function getResource(slug) {
  const { resources } = loadCatalog();
  return resources.find((r) => r.slug === slug) ?? null;
}

/**
 * Resolve install command/hint for a resource ref.
 */
export function getInstallInfo(ref) {
  const resource = getResource(ref);
  if (!resource?.install) return null;
  if (resource.install.command) {
    return { type: "command", value: resource.install.command };
  }
  if (resource.install.mcp) {
    return {
      type: "mcp",
      value: resource.install.mcp,
      hint: resource.install.hint,
    };
  }
  return null;
}

/**
 * Enrich bundle manifest resources with catalog metadata.
 */
function enrichResources(manifestResources) {
  return manifestResources.map((entry) => {
    const meta = getResource(entry.ref);
    const install = getInstallInfo(entry.ref);
    return {
      ref: entry.ref,
      type: entry.type,
      optional: entry.optional ?? false,
      name: meta?.name ?? entry.ref,
      description: meta?.description ?? "",
      tags: meta?.tags ?? [],
      verified: meta?.verified ?? false,
      install,
    };
  });
}

/**
 * Load all bundle manifests from bundles/ subdirectories.
 */
export function loadBundles() {
  const bundlesDir = join(REPO_ROOT, "bundles");
  if (!existsSync(bundlesDir)) return [];

  const bundles = [];
  for (const dir of readdirSync(bundlesDir, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const manifestPath = join(bundlesDir, dir.name, "nebhron.bundle.yaml");
    if (!existsSync(manifestPath)) continue;

    const manifest = parseYaml(readFileSync(manifestPath, "utf-8"));
    // Personal or work bundles stay out of public listings unless explicitly included.
    if (manifest.visibility === "private" && !INCLUDE_PRIVATE) continue;
    bundles.push({
      slug: manifest.name,
      name: titleCase(manifest.name),
      version: manifest.version,
      description: manifest.description,
      publisher: manifest.publisher ?? "unknown",
      tags: manifest.tags ?? [],
      agents: manifest.agents ?? [],
      resources: enrichResources(manifest.resources ?? []),
      manifest,
      manifestPath: `bundles/${dir.name}/nebhron.bundle.yaml`,
    });
  }
  return bundles;
}

/**
 * Get a single bundle by slug.
 */
export function getBundle(slug) {
  return loadBundles().find((b) => b.slug === slug) ?? null;
}

/**
 * Load all shareable setups from data/setups/.
 */
export function loadSetups() {
  const setupsDir = join(REPO_ROOT, "data/setups");
  if (!existsSync(setupsDir)) return [];

  const setups = [];
  for (const file of readdirSync(setupsDir)) {
    if (!file.endsWith(".json")) continue;
    const data = JSON.parse(readFileSync(join(setupsDir, file), "utf-8"));
    if (data.visibility === "private" && !INCLUDE_PRIVATE) continue;
    setups.push(data);
  }
  return setups;
}

/**
 * Get a single setup by id.
 */
export function getSetup(id) {
  return loadSetups().find((s) => s.id === id) ?? null;
}

/**
 * Get trending resources sorted by stars then installs.
 */
export function getTrending({ limit = 20 } = {}) {
  const { resources } = loadCatalog();
  return [...resources]
    .sort((a, b) => (b.stars ?? 0) - (a.stars ?? 0) || (b.installs ?? 0) - (a.installs ?? 0))
    .slice(0, limit);
}

/**
 * Search catalog — bundles + resources.
 */
export function search(query, { type = "all", limit = 20 } = {}) {
  const q = (query ?? "").toLowerCase().trim();
  const catalog = loadCatalog();
  const bundles = loadBundles();

  const matchesQuery = (item) => {
    if (!q) return true;
    const haystack = [
      item.slug,
      item.name,
      item.description,
      ...(item.tags ?? []),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  };

  const results = [];

  if (type !== "bundle") {
    for (const r of catalog.resources) {
      if (type !== "all" && r.type !== type) continue;
      if (!matchesQuery(r)) continue;
      results.push({ ...r, kind: r.type });
    }
  }

  if (type === "all" || type === "bundle") {
    for (const b of bundles) {
      if (!matchesQuery(b)) continue;
      results.push({
        slug: b.slug,
        name: b.name,
        type: "bundle",
        kind: "bundle",
        description: b.description,
        publisher: b.publisher,
        version: b.version,
        tags: b.tags,
        resourceCount: b.resources.length,
      });
    }
  }

  return results.slice(0, limit);
}

const CASED_WORDS = { ai: "AI", kpi: "KPI", mcp: "MCP", seo: "SEO", ide: "IDE" };

function titleCase(slug) {
  return slug
    .split("-")
    .map((w) => CASED_WORDS[w] ?? w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
