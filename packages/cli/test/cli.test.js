import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const bin = join(dirname(fileURLToPath(import.meta.url)), "..", "bin", "nebhron.js");
const bundlesDir = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "bundles");
const run = (args, opts = {}) => execFileSync(process.execPath, [bin, ...args], { encoding: "utf-8", ...opts });

test("help lists every command", () => {
  const out = run(["--help"]);
  for (const cmd of ["init", "search", "install", "add", "stash", "doctor"]) assert.match(out, new RegExp(`nebhron ${cmd}`));
});

test("search finds public bundles", () => {
  assert.match(run(["search", "nextjs"]), /fullstack-web-dev/);
});

test("private bundles never show in search", () => {
  const privateBundles = readdirSync(bundlesDir).filter((name) => {
    const manifest = join(bundlesDir, name, "nebhron.bundle.yaml");
    return existsSync(manifest) && /^visibility:\s*private\s*$/m.test(readFileSync(manifest, "utf-8"));
  });
  for (const name of privateBundles) assert.match(run(["search", name]), /No results/);
});

test("install without --apply is a dry run that writes nothing", () => {
  const dir = mkdtempSync(join(tmpdir(), "nebhron-"));
  try {
    run(["install", "fullstack-web-dev"], { cwd: dir });
    assert.deepEqual(readdirSync(dir), []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
