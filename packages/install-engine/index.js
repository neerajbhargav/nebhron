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
