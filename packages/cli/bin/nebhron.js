#!/usr/bin/env node

import {
  installBundle,
  searchMarketplace,
  stashCommand,
  initProject,
  addResource,
  doctorCheck,
  verifyCommand,
} from "../commands/index.js";

const [, , command, ...args] = process.argv;

const HELP = `
nebhron - Harness

Usage:
  nebhron init                  Scan project, recommend bundle, install
  nebhron search <query>        Search marketplace
  nebhron install <bundle>      Install a bundle (dry run by default)
  nebhron add <url>             Stash a GitHub repo or URL
  nebhron stash [list|add|rm]   Manage stashed resources
  nebhron doctor                Check agent setup health
  nebhron verify [--write]      Check catalog repos, skill paths and npm packages

Options:
  --apply                      Run installs (skills + MCP merge)
  --yes, -y                    Skip prompts (init)
  --help, -h                   Show this help

Examples:
  npx nebhron init
  npx nebhron init -y --apply
  npx nebhron add https://github.com/supabase/agent-skills
  npx nebhron install fullstack-web-dev --apply
  npx nebhron doctor
`;

async function main() {
  if (!command || command === "--help" || command === "-h") {
    console.log(HELP.trim());
    process.exit(0);
  }

  let result;
  try {
    switch (command) {
      case "init":
        result = await initProject({
          yes: process.argv.includes("-y") || process.argv.includes("--yes"),
          apply: process.argv.includes("--apply"),
        });
        break;
      case "search":
        await searchMarketplace(args.join(" ") || "");
        break;
      case "install": {
        const slug = args.find((a) => !a.startsWith("--"));
        if (!slug) {
          console.error("Error: bundle slug required. Example: nebhron install fullstack-web-dev");
          process.exit(1);
        }
        result = await installBundle(slug, { apply: process.argv.includes("--apply") });
        break;
      }
      case "add":
        await addResource(args.join(" "));
        break;
      case "stash":
        await stashCommand(args);
        break;
      case "doctor":
        await doctorCheck();
        break;
      case "verify":
        if (!(await verifyCommand(args))) process.exitCode = 1;
        break;
      default:
        console.error(`Unknown command: ${command}`);
        console.log(HELP.trim());
        process.exit(1);
    }
    if (result?.failed?.length) process.exitCode = 1;
  } catch (err) {
    console.error("Error:", err instanceof Error ? err.message : err);
    process.exit(1);
  }
}

main();
