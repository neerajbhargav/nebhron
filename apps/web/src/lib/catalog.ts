import {
  loadBundles as loadBundlesRaw,
  loadCatalog as loadCatalogRaw,
  getBundle as getBundleRaw,
  getResource as getResourceRaw,
  search as searchRaw,
  getTrending as getTrendingRaw,
  loadSetups as loadSetupsRaw,
  getSetup as getSetupRaw,
} from "@nebhron/catalog";
import type { Bundle, Catalog, CatalogResource, Setup } from "./catalog-types";

export function loadCatalog(): Catalog {
  return loadCatalogRaw() as Catalog;
}

export function loadBundles(): Bundle[] {
  return loadBundlesRaw() as Bundle[];
}

export function getBundle(slug: string): Bundle | null {
  return getBundleRaw(slug) as Bundle | null;
}

export function getResource(slug: string): CatalogResource | null {
  return getResourceRaw(slug) as CatalogResource | null;
}

export function search(query: string, options?: { type?: string; limit?: number }) {
  return searchRaw(query, options);
}

export function getTrending(limit = 20) {
  return getTrendingRaw({ limit });
}

export function loadSetups(): Setup[] {
  return loadSetupsRaw() as Setup[];
}

export function getSetup(id: string): Setup | null {
  return getSetupRaw(id) as Setup | null;
}

export function getFeaturedBundles(limit = 3): Bundle[] {
  return loadBundles().slice(0, limit);
}

export function getCatalogStats() {
  const catalog = loadCatalog();
  const bundles = loadBundles();
  const verified = catalog.resources.filter((r) => r.verified).length;
  return {
    bundleCount: bundles.length,
    skillCount: catalog.resources.filter((r) => r.type === "skill").length,
    mcpCount: catalog.resources.filter((r) => r.type === "mcp").length,
    resourceCount: catalog.resources.length,
    verifiedCount: verified,
  };
}

export function buildSearchItems() {
  const items = [];
  const catalog = loadCatalog();
  for (const r of catalog.resources) {
    items.push({
      slug: r.slug,
      name: r.name,
      type: r.type,
      description: r.description,
      verified: r.verified,
      install: r.install?.command ?? r.install?.hint,
      href: `/resource/${r.slug}`,
    });
  }
  for (const b of loadBundles()) {
    items.push({
      slug: b.slug,
      name: b.name,
      type: "bundle",
      description: b.description,
      verified: b.resources.every((r) => r.verified),
      install: `npx nebhron install ${b.slug}`,
      href: `/bundles/${b.slug}`,
    });
  }
  return items;
}

export function buildBrowseItems() {
  const items = [];
  for (const b of loadBundles()) {
    items.push({
      slug: b.slug,
      name: b.name,
      description: b.description,
      type: "bundle",
      tags: b.tags,
      href: `/bundles/${b.slug}`,
      runtimes: b.agents,
      verified: b.resources.every((r) => r.verified),
      install: `npx nebhron install ${b.slug}`,
    });
  }
  const catalog = loadCatalog();
  for (const r of catalog.resources) {
    items.push({
      slug: r.slug,
      name: r.name,
      description: r.description,
      type: r.type,
      tags: r.tags,
      href: `/resource/${r.slug}`,
      runtimes: r.runtimes,
      verified: r.verified,
      stars: r.stars,
      install: r.install?.command ?? r.install?.hint,
    });
  }
  return items;
}
