import { execSync } from "node:child_process";
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { getBundle } from "@nebhron/catalog";
import {
  detectAgents,
  resolveInstallPath,
  LOCK_FILE,
  AGENT_PATHS,
} from "@nebhron/install-engine";

function loadExistingLock(cwd) {
  const lockPath = join(cwd, LOCK_FILE);
  if (!existsSync(lockPath)) return { version: 1, bundles: {} };
  try {
    return JSON.parse(readFileSync(lockPath, "utf-8"));
  } catch {
    return { version: 1, bundles: {} };
  }
}

function mergeMcpConfig(cwd, mcpName, agents = ["cursor"]) {
  const defaults = {
    nebhron: { command: "npx", args: ["-y", "@nebhron/mcp"] },
    supabase: { command: "npx", args: ["-y", "@supabase/mcp-server-supabase"] },
    vercel: { url: "https://mcp.vercel.com" },
    context7: { command: "npx", args: ["-y", "@upstash/context7-mcp"] },
    github: { command: "npx", args: ["-y", "@modelcontextprotocol/server-github"] },
    notion: { command: "npx", args: ["-y", "@notionhq/notion-mcp-server"] },
  };

  if (!defaults[mcpName]) {
    console.log(`    → Manual MCP config needed for "${mcpName}"`);
    return;
  }

  const targetAgents = agents?.length ? agents : ["cursor"];

  for (const agent of targetAgents) {
    // Write to the detected agent's MCP config (claude → .mcp.json,
    // cursor → .cursor/mcp.json, …); fall back to cursor's path.
    const relPath = AGENT_PATHS[agent]?.mcp ?? AGENT_PATHS.cursor.mcp;
    const mcpPath = join(cwd, relPath);

    let config = { mcpServers: {} };
    if (existsSync(mcpPath)) {
      try {
        config = JSON.parse(readFileSync(mcpPath, "utf-8"));
        if (!config.mcpServers) config.mcpServers = {};
      } catch {
        console.log(`    ⚠ Could not parse ${relPath} - skipping MCP merge`);
        continue;
      }
    }

    if (config.mcpServers[mcpName]) {
      console.log(`    MCP "${mcpName}" already in ${relPath}`);
      continue;
    }

    config.mcpServers[mcpName] = defaults[mcpName];
    const mcpDir = dirname(mcpPath);
    if (!existsSync(mcpDir)) mkdirSync(mcpDir, { recursive: true });
    writeFileSync(mcpPath, JSON.stringify(config, null, 2) + "\n");
    console.log(`    ✓ Added MCP "${mcpName}" to ${relPath}`);
  }
}

export async function installBundle(slug, options = {}) {
  const bundle = getBundle(slug);
  if (!bundle) {
    throw new Error(`Bundle not found: ${slug}. Try: nebhron search fullstack`);
  }

  const cwd = process.cwd();
  const agents = options.agents?.length ? options.agents : detectAgents(cwd);
  const targetAgents = agents.length ? agents : ["cursor", "claude"];

  console.log(`Installing bundle "${slug}" v${bundle.version}`);
  console.log(`Publisher: ${bundle.publisher}`);
  console.log(`Detected agents: ${targetAgents.join(", ")}\n`);

  const lock = loadExistingLock(cwd);
  lock.bundles[slug] = {
    version: bundle.version,
    installedAt: new Date().toISOString(),
    resources: [],
  };

  const apply = options.apply ?? process.argv.includes("--apply");

  for (const resource of bundle.resources) {
    const paths = {};
    for (const agent of targetAgents) {
      paths[agent] = resolveInstallPath(agent, resource.type);
    }

    const installLine =
      resource.install?.type === "command"
        ? resource.install.value
        : resource.install?.type === "mcp"
          ? `mcp:${resource.install.value}`
          : "(no install command)";

    lock.bundles[slug].resources.push({
      ref: resource.ref,
      type: resource.type,
      paths,
      install: installLine,
    });

    console.log(`  [${resource.type}] ${resource.ref} - ${resource.name}`);
    console.log(`    → ${installLine}`);
    for (const [agent, p] of Object.entries(paths)) {
      console.log(`    ${agent}: ${p}`);
    }
    if (resource.install?.hint) {
      console.log(`    hint: ${resource.install.hint}`);
    }
    console.log();

    if (apply && resource.install?.type === "command") {
      console.log(`    Running: ${resource.install.value}`);
      try {
        execSync(resource.install.value, { cwd, stdio: "inherit" });
        console.log(`    ✓ Installed ${resource.ref}`);
      } catch {
        console.error(`    ✗ Failed to run install for ${resource.ref}`);
      }
      console.log();
    }

    if (apply && resource.install?.type === "mcp") {
      mergeMcpConfig(cwd, resource.install.value, targetAgents);
    }
  }

  if (apply) {
    const lockDir = join(cwd, ".nebhron");
    if (!existsSync(lockDir)) mkdirSync(lockDir, { recursive: true });
    writeFileSync(join(cwd, LOCK_FILE), JSON.stringify(lock, null, 2) + "\n");
    console.log(`Wrote ${LOCK_FILE}`);
    console.log("\nInstall applied. Run `nebhron doctor` to verify setup.");
  } else {
    console.log(`\nDry run complete - no files written. Re-run with --apply to install skills, merge MCP config, and write ${LOCK_FILE}.`);
  }
}
