// Builds a single self-contained npm package `nebhron` in packages/cli/publish/:
// the CLI and its workspace libraries bundled into one file, plus the public catalog data.
// Private bundles (visibility: private) are left out. No npm org is needed.
import { build } from "esbuild";
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const here = dirname(fileURLToPath(import.meta.url));
const cli = join(here, "..");
const root = join(cli, "../..");
const out = join(cli, "publish");
const cliPkg = JSON.parse(readFileSync(join(cli, "package.json"), "utf-8"));

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "dist"), { recursive: true });

await build({
  entryPoints: [join(cli, "bin/nebhron.js")],
  outfile: join(out, "dist/nebhron.mjs"),
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node20",
  banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" },
  legalComments: "eof",
});

// Catalog data, without private bundles.
const data = join(out, "catalog");
mkdirSync(join(data, "data"), { recursive: true });
cpSync(join(root, "data/catalog.json"), join(data, "data/catalog.json"));
if (existsSync(join(root, "data/setups"))) {
  mkdirSync(join(data, "data/setups"), { recursive: true });
  for (const file of readdirSync(join(root, "data/setups")).filter((f) => f.endsWith(".json"))) {
    const setup = JSON.parse(readFileSync(join(root, "data/setups", file), "utf-8"));
    if (setup.visibility === "private") continue;
    cpSync(join(root, "data/setups", file), join(data, "data/setups", file));
  }
}
const skipped = [];
for (const dir of readdirSync(join(root, "bundles"), { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const manifest = join(root, "bundles", dir.name, "nebhron.bundle.yaml");
  if (!existsSync(manifest)) continue;
  if (parseYaml(readFileSync(manifest, "utf-8")).visibility === "private") {
    skipped.push(dir.name);
    continue;
  }
  cpSync(join(root, "bundles", dir.name), join(data, "bundles", dir.name), { recursive: true });
}

const pkg = {
  name: "nebhron",
  version: cliPkg.version,
  description: "Find, install and bundle agent skills, MCP servers and rules for Claude Code, Cursor and Codex from one command.",
  keywords: ["mcp", "agent-skills", "claude-code", "cursor", "codex", "cli", "marketplace"],
  homepage: "https://github.com/neerajbhargav/nebhron#readme",
  repository: { type: "git", url: "git+https://github.com/neerajbhargav/nebhron.git" },
  license: "MIT",
  author: "Neeraj Bhargav Rondla",
  type: "module",
  bin: { nebhron: "dist/nebhron.mjs" },
  files: ["dist", "catalog", "README.md", "LICENSE"],
  engines: { node: ">=20" },
};
writeFileSync(join(out, "package.json"), JSON.stringify(pkg, null, 2) + "\n");
cpSync(join(cli, "README.md"), join(out, "README.md"));
cpSync(join(root, "LICENSE"), join(out, "LICENSE"));
console.log(`built ${out} (nebhron@${pkg.version}); private bundles left out: ${skipped.join(", ") || "none"}`);
