import { existsSync } from "node:fs";
import { join } from "node:path";

export const LOCK_FILE = ".nebhron/lock.json";

/**
 * Install paths per agent platform.
 * Follows vercel-labs/skills conventions:
 *   Cursor  → .agents/skills
 *   Claude  → .claude/skills
 *   Codex   → .codex/skills
 */
export const AGENT_PATHS = {
  cursor: {
    skill: ".agents/skills",
    hook: ".cursor/hooks",
    rule: ".cursor/rules",
    mcp: ".cursor/mcp.json",
    subagent: ".cursor/agents",
  },
  claude: {
    skill: ".claude/skills",
    hook: ".claude/hooks",
    rule: "CLAUDE.md",
    mcp: ".mcp.json",
    subagent: ".claude/agents",
  },
  codex: {
    skill: ".codex/skills",
    hook: ".codex/hooks",
    rule: "AGENTS.md",
    mcp: ".codex/mcp.json",
    subagent: ".codex/agents",
  },
  windsurf: {
    skill: ".windsurf/skills",
    hook: ".windsurf/hooks",
    rule: ".windsurfrules",
    mcp: ".windsurf/mcp.json",
    subagent: ".windsurf/agents",
  },
  copilot: {
    skill: ".github/skills",
    hook: ".github/hooks",
    rule: ".github/copilot-instructions.md",
    mcp: ".vscode/mcp.json",
    subagent: ".github/agents",
  },
};

/**
 * Detect which agent platforms are present in a project directory.
 */
export function detectAgents(projectRoot) {
  const detected = [];
  if (existsSync(join(projectRoot, ".cursor")) || existsSync(join(projectRoot, ".agents"))) {
    detected.push("cursor");
  }
  if (existsSync(join(projectRoot, ".claude"))) {
    detected.push("claude");
  }
  if (existsSync(join(projectRoot, ".codex"))) {
    detected.push("codex");
  }
  if (existsSync(join(projectRoot, ".windsurf"))) {
    detected.push("windsurf");
  }
  if (existsSync(join(projectRoot, ".github", "copilot-instructions.md"))) {
    detected.push("copilot");
  }
  return detected;
}

/**
 * Resolve the install path for a resource type on a given agent.
 */
export function resolveInstallPath(agent, resourceType) {
  const paths = AGENT_PATHS[agent];
  if (!paths) {
    throw new Error(`Unknown agent: ${agent}`);
  }
  const p = paths[resourceType];
  if (!p) {
    throw new Error(`Unknown resource type "${resourceType}" for agent "${agent}"`);
  }
  return p;
}

/**
 * MCP servers that `install --apply` can write into an agent's MCP config.
 * Anything not listed here is left for the user to configure by hand.
 */
export const MCP_SERVERS = {
  nebhron: { command: "npx", args: ["-y", "@nebhron/mcp"] },
  supabase: { command: "npx", args: ["-y", "@supabase/mcp-server-supabase"] },
  vercel: { url: "https://mcp.vercel.com" },
  context7: { command: "npx", args: ["-y", "@upstash/context7-mcp"] },
  github: { command: "npx", args: ["-y", "@modelcontextprotocol/server-github"] },
  notion: { command: "npx", args: ["-y", "@notionhq/notion-mcp-server"] },
};

const NAME = /^[A-Za-z0-9][A-Za-z0-9_.-]*$/;
const ALLOWED = "npx skills add <owner>/<repo> [--skill <name>]";

/**
 * Turn a catalog install command into an argv array for execFile (no shell).
 * Only one installer shape is allowed: `npx skills add <owner>/<repo>` plus
 * optional `--skill <name>` pairs. Every token must match a strict pattern,
 * so shell syntax such as `;`, `&&`, `$()` or quotes is rejected.
 */
export function parseInstallCommand(command) {
  const argv = String(command ?? "").trim().split(/\s+/);
  const [bin, tool, verb, source = "", ...rest] = argv;
  if (bin !== "npx" || tool !== "skills" || verb !== "add") {
    throw new Error(`Unsupported install command "${command}". Allowed: ${ALLOWED}`);
  }
  const parts = source.split("/");
  if (parts.length !== 2 || !parts.every((p) => NAME.test(p))) {
    throw new Error(`Unsupported skills source "${source}". Allowed: ${ALLOWED}`);
  }
  const skills = [];
  for (let i = 0; i < rest.length; i += 2) {
    if (rest[i] !== "--skill" || !NAME.test(rest[i + 1] ?? "")) {
      const arg = rest[i] === "--skill" ? `--skill ${rest[i + 1] ?? ""}` : rest[i];
      throw new Error(`Unsupported install argument "${arg}". Allowed: ${ALLOWED}`);
    }
    skills.push(rest[i + 1]);
  }
  return { file: "npx", args: argv.slice(1), owner: parts[0], repo: parts[1], skills };
}
