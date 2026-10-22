import { test } from "node:test";
import assert from "node:assert/strict";
import { search, getTrending, loadCatalog, getBundle } from "@nebhron/catalog";

test("search matches slug, name, description and tags, case-insensitively", () => {
  const slugs = search("SUPABASE", { limit: 100 }).map((r) => r.slug);
  assert.ok(slugs.includes("supabase-mcp"), "resource by slug");
  assert.ok(slugs.includes("supabase-stack"), "bundle by slug");
  for (const r of search("supabase", { limit: 100 })) {
    const text = [r.slug, r.name, r.description, ...(r.tags ?? [])].join(" ").toLowerCase();
    assert.ok(text.includes("supabase"), `${r.slug} does not mention the query`);
  }
});

test("search filters by type and respects limit", () => {
  const mcps = search("", { type: "mcp", limit: 100 });
  assert.ok(mcps.length > 0);
  assert.ok(mcps.every((r) => r.type === "mcp"));
  const bundles = search("", { type: "bundle", limit: 100 });
  assert.ok(bundles.length > 0 && bundles.every((r) => r.kind === "bundle"));
  assert.equal(search("", { limit: 3 }).length, 3);
});

test("search with no match returns an empty list", () => {
  assert.deepEqual(search("zzz-no-such-thing-zzz"), []);
});

test("getTrending sorts by stars, highest first, and limits", () => {
  const top = getTrending({ limit: 10 });
  assert.equal(top.length, 10);
  for (let i = 1; i < top.length; i++) {
    assert.ok((top[i - 1].stars ?? 0) >= (top[i].stars ?? 0), `${top[i - 1].slug} before ${top[i].slug}`);
  }
  const max = Math.max(...loadCatalog().resources.map((r) => r.stars ?? 0));
  assert.equal(top[0].stars, max);
});

test("category counts are derived from resources", () => {
  const { categories, resources } = loadCatalog();
  for (const c of categories) {
    assert.equal(c.count, resources.filter((r) => r.category === c.id).length, c.id);
  }
});

test("bundle resources carry the catalog verified flag", () => {
  const bundle = getBundle("supabase-stack");
  assert.ok(bundle);
  for (const r of bundle.resources) assert.equal(typeof r.verified, "boolean", r.ref);
});
