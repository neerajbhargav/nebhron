---
title: "My agent setup workflow: from empty repo to full harness"
slug: agent-setup-workflow-empty-to-harness
author: neeraj
date: 2026-07-10
tags:
  - workflow
  - nebhron
  - setup
excerpt: A step-by-step walkthrough of outfitting a fresh repo with skills, MCP servers, and lock files — featuring nebhron init and copy-paste prompts at each stage.
---

Every new project starts the same way: empty repo, ambitious plans, and twenty browser tabs of "skills I should install someday." Here's the workflow I actually use — from `git init` to a fully outfitted agent harness in under ten minutes.

## Step 1: Scaffold the project

Create your project however you normally would. The stack signals Nebhron looks for:

- `package.json` with Next.js or React → recommends **fullstack-web-dev**
- `supabase/` directory → recommends **supabase-stack**
- `.cursor/` or `.agents/` → detects Cursor
- `pyproject.toml` → flags Python

No special setup needed. Nebhron reads what's already there.

## Step 2: Run nebhron init

```bash
npx nebhron init
```

Nebhron scans your cwd, prints detected signals, and recommends a bundle. For a typical Next.js + Supabase project:

```
Detected signals: nextjs, react, supabase, cursor

Recommended bundles:
  1. Fullstack Web Dev (fullstack-web-dev)
     Next.js + React project detected
     3 resources
```

Accept the recommendation or pick another. Add `--apply` to run installs immediately:

```bash
npx nebhron init -y --apply
```

This writes `.nebhron/lock.json` and runs `npx skills add` for each skill resource.

## Step 3: Prompt the agent to verify

After install, run this in your agent to confirm everything landed:

```prompt
Check my agent setup:
1. List all files in .agents/skills/ (or .cursor/skills/)
2. Read .nebhron/lock.json and summarize installed bundles
3. Check .cursor/mcp.json for configured MCP servers
4. Report any gaps — skills referenced in lock but missing on disk

Format as a checklist with ✓ or ✗ for each item.
```

If anything shows ✗, run `npx nebhron doctor` from the terminal for a second opinion.

## Step 4: Add the Nebhron MCP

The CLI gets you started. The MCP keeps you going — search and install bundles without leaving the agent.

Add to `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "nebhron": {
      "command": "npx",
      "args": ["-y", "@nebhron/mcp"]
    }
  }
}
```

Then prompt the agent to test it:

```prompt
Use the nebhron MCP search tool to find skills related to "postgres".
Show me the top 3 results with install commands.
Recommend which one fits a Supabase project and why.
```

If the MCP responds with structured JSON, you're wired correctly.

## Step 5: Stash resources for later

Not everything needs installing today. When you find a useful GitHub repo on X or in a thread:

```bash
npx nebhron add https://github.com/owner/repo
```

This saves it to `.nebhron/stash.json` with an install command. Review your stash anytime:

```bash
npx nebhron stash list
```

## Step 6: Share your setup

Nebhron generates shareable setup pages. After installing a bundle:

```
https://nebhron.dev/setup/fullstack-web-dev
```

Send that link to a teammate. They get the install command, MCP config, and resource list — one-click onboarding.

## The full sequence

```bash
git init my-project && cd my-project
# ... scaffold your stack ...
npx nebhron init -y --apply
npx nebhron doctor
npx nebhron add anthropics/skills
```

Then paste the verification prompt from Step 3 into your agent. Done.

From empty repo to full harness: one CLI command, two prompts, five minutes. The browser tabs can stay closed.
