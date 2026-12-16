import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { LOCK_FILE } from "@nebhron/install-engine";
import { loadStash } from "../lib/stash-store.js";

function check(name, ok, detail = "") {
  const icon = ok ? "✓" : "✗";
  const line = detail ? `${name} - ${detail}` : name;
  console.log(`  ${icon} ${line}`);
  return ok;
}

export async function doctorCheck() {
  const cwd = process.cwd();
  console.log("nebhron doctor - checking agent setup\n");

  let passed = 0;
  let failed = 0;

  const tally = (ok) => {
    if (ok) passed++;
    else failed++;
  };

  // Lock file
  const lockPath = join(cwd, LOCK_FILE);
  const hasLock = existsSync(lockPath);
  tally(check("Lock file", hasLock, hasLock ? LOCK_FILE : `${LOCK_FILE} missing - run nebhron install`));

  if (hasLock) {
    try {
      const lock = JSON.parse(readFileSync(lockPath, "utf-8"));
      const bundleCount = Object.keys(lock.bundles ?? {}).length;
      tally(check("Lock file valid JSON", true, `${bundleCount} bundle(s) tracked`));
    } catch {
      tally(check("Lock file valid JSON", false, "parse error"));
    }
  }

  // Stash file
  const stash = loadStash(cwd);
  tally(check("Stash file", existsSync(join(cwd, ".nebhron/stash.json")), `${stash.items.length} item(s)`));

  // MCP config
  const mcpPath = join(cwd, ".cursor/mcp.json");
  if (existsSync(mcpPath)) {
    try {
      const mcp = JSON.parse(readFileSync(mcpPath, "utf-8"));
      const servers = Object.keys(mcp.mcpServers ?? {});
      tally(check("MCP config valid JSON", true, `.cursor/mcp.json - ${servers.length} server(s)`));
      const hasNebhron = servers.some((s) => s.toLowerCase().includes("nebhron"));
      tally(check("Nebhron MCP entry", hasNebhron, hasNebhron ? "found" : "optional - add @nebhron/mcp"));
    } catch {
      tally(check("MCP config valid JSON", false, ".cursor/mcp.json parse error"));
    }
  } else {
    tally(check("MCP config", false, ".cursor/mcp.json not found"));
  }

  // Skill paths
  const skillPaths = [".agents/skills", ".cursor/skills", ".claude/skills"];
  const foundSkills = skillPaths.filter((p) => existsSync(join(cwd, p)));
  tally(
    check(
      "Skill directories",
      foundSkills.length > 0,
      foundSkills.length > 0 ? foundSkills.join(", ") : "none found - install a bundle first",
    ),
  );

  // Agent detection
  const agents = [];
  if (existsSync(join(cwd, ".cursor")) || existsSync(join(cwd, ".agents"))) agents.push("cursor");
  if (existsSync(join(cwd, ".claude"))) agents.push("claude");
  if (existsSync(join(cwd, ".codex"))) agents.push("codex");
  tally(check("Agent platforms", agents.length > 0, agents.length > 0 ? agents.join(", ") : "none detected"));

  console.log(`\n${passed} passed, ${failed} issue(s)`);

  if (failed > 0) {
    console.log("\nFix suggestions:");
    if (!hasLock) console.log("  → npx nebhron init");
    if (!existsSync(mcpPath)) console.log("  → Add Nebhron MCP to .cursor/mcp.json (see docs/MCP_SETUP.md)");
    if (foundSkills.length === 0) console.log("  → npx nebhron install <bundle> --apply");
  }
}
