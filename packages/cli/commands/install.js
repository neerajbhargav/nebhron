import { execFileSync } from "node:child_process";
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { getBundle } from "@nebhron/catalog";
import {
  detectAgents,
  resolveInstallPath,
  parseInstallCommand,
  LOCK_FILE,
  AGENT_PATHS,
  MCP_SERVERS,
} from "@nebhron/install-engine";

// ponytail: execFile without a shell finds `npx` on POSIX only; Windows needs npx.cmd handling.
const runInstaller = (file, args, opts) => execFileSync(file, args, { ...opts, stdio: "inherit" });

export function loadExistingLock(cwd) {
  const lockPath = join(cwd, LOCK_FILE);
  if (!existsSync(lockPath)) return { version: 1, bundles: {} };
  try {
    const lock = JSON.parse(readFileSync(lockPath, "utf-8"));
    return { version: 1, ...lock, bundles: lock.bundles ?? {} };
  } catch {
    return { version: 1, bundles: {} };
  }
}

/** Returns "configured" when every target agent has the server, else "manual". */
function mergeMcpConfig(cwd, mcpName, agents) {
  const server = MCP_SERVERS[mcpName];
  if (!server) {
    console.log(`    → Manual MCP config needed for "${mcpName}"`);
    return "manual";
  }

  let status = "configured";
  for (const agent of agents) {
    // claude → .mcp.json, cursor → .cursor/mcp.json, …; fall back to cursor's path.
    const relPath = AGENT_PATHS[agent]?.mcp ?? AGENT_PATHS.cursor.mcp;
    const mcpPath = join(cwd, relPath);

    let config = { mcpServers: {} };
    if (existsSync(mcpPath)) {
      try {
        config = JSON.parse(readFileSync(mcpPath, "utf-8"));
        if (!config.mcpServers) config.mcpServers = {};
      } catch {
        console.log(`    ⚠ Could not parse ${relPath} - skipping MCP merge`);
        status = "manual";
        continue;
      }
    }

    if (config.mcpServers[mcpName]) {
      console.log(`    MCP "${mcpName}" already in ${relPath}`);
      continue;
    }

    config.mcpServers[mcpName] = server;
    mkdirSync(dirname(mcpPath), { recursive: true });
    writeFileSync(mcpPath, JSON.stringify(config, null, 2) + "\n");
    console.log(`    ✓ Added MCP "${mcpName}" to ${relPath}`);
  }
  return status;
}

/**
 * Plan (default) or apply a bundle install in `cwd`.
 * `run` executes an allowlisted installer argv; tests pass a stub.
 * Returns the lock object and the refs that failed.
 */
export async function installBundle(slug, options = {}) {
  const bundle = getBundle(slug);
  if (!bundle) {
    throw new Error(`Bundle not found: ${slug}. Try: nebhron search fullstack`);
  }

  const cwd = options.cwd ?? process.cwd();
  const run = options.run ?? runInstaller;
  const apply = options.apply ?? process.argv.includes("--apply");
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
  const failed = [];

  for (const resource of bundle.resources) {
    const paths = {};
    for (const agent of targetAgents) {
      paths[agent] = resolveInstallPath(agent, resource.type);
    }

    const install = resource.install;
    const installLine =
      install?.type === "command"
        ? install.value
        : install?.type === "mcp"
          ? `mcp:${install.value}`
          : "(no install command)";

    let argv = null;
    let rejected = null;
    if (install?.type === "command") {
      try {
        argv = parseInstallCommand(install.value);
      } catch (err) {
        rejected = err.message;
      }
    }

    console.log(`  [${resource.type}] ${resource.ref} - ${resource.name}`);
    console.log(`    → ${installLine}`);
    for (const [agent, p] of Object.entries(paths)) {
      console.log(`    ${agent}: ${p}`);
    }
    if (install?.hint) console.log(`    hint: ${install.hint}`);
    if (rejected) console.log(`    ✗ ${rejected}`);
    console.log();

    let status = "none";
    if (apply && install?.type === "command") {
      if (rejected) {
        status = "failed";
      } else {
        console.log(`    Running: ${argv.file} ${argv.args.join(" ")}`);
        try {
          run(argv.file, argv.args, { cwd });
          status = "installed";
          console.log(`    ✓ Installed ${resource.ref}\n`);
        } catch {
          status = "failed";
          console.error(`    ✗ Failed to run install for ${resource.ref}\n`);
        }
      }
    }
    if (apply && install?.type === "mcp") {
      status = mergeMcpConfig(cwd, install.value, targetAgents);
    }
    if (status === "failed") failed.push(resource.ref);

    lock.bundles[slug].resources.push({
      ref: resource.ref,
      type: resource.type,
      paths,
      install: installLine,
      ...(apply ? { status } : {}),
    });
  }

  if (apply) {
    mkdirSync(join(cwd, ".nebhron"), { recursive: true });
    writeFileSync(join(cwd, LOCK_FILE), JSON.stringify(lock, null, 2) + "\n");
    console.log(`Wrote ${LOCK_FILE}`);
    if (failed.length) {
      console.error(`\n${failed.length} install(s) failed: ${failed.join(", ")}`);
    } else {
      console.log("\nInstall applied. Run `nebhron doctor` to verify setup.");
    }
  } else {
    console.log(`\nDry run complete - no files written. Re-run with --apply to install skills, merge MCP config, and write ${LOCK_FILE}.`);
  }

  return { lock, failed };
}
