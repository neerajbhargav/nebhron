---
title: "Writing SKILL.md files agents actually read"
slug: writing-skill-md-agents-actually-read
author: neeraj
date: 2026-07-09
tags:
  - authoring
  - skills
  - skill-md
excerpt: Most SKILL.md files are too long, too vague, or buried in the wrong directory. Here's the structure that gets agents to read and follow your skill every time.
---

I've reviewed dozens of agent skills. The ones that get used share a structure. The ones that don't are usually long READMEs with "skill" in the filename.

A SKILL.md is not documentation for humans. It's **instructions for an agent** — concise, trigger-based, and scannable in under 30 seconds.

## The anatomy of a useful SKILL.md

```
skill-name/
├── SKILL.md          # Required — agent reads this first
├── references/       # Optional — deep docs the agent pulls on demand
└── scripts/          # Optional — executable helpers
```

The SKILL.md itself should be **under 200 lines**. Everything else goes in `references/`.

### Section 1: One-line purpose

Start with a single sentence. The agent uses this to decide relevance.

```markdown
# Supabase Postgres Best Practices

Optimize Supabase Postgres queries, indexes, and RLS policies.
```

Not: "This skill provides comprehensive guidance for working with Supabase..." Agents skim. One line wins.

### Section 2: When to use (triggers)

This is the most important section. List explicit trigger conditions:

```markdown
## When to use

- Writing or reviewing SQL queries against Supabase
- Designing table schemas or indexes
- Debugging slow queries or missing indexes
- Setting up Row Level Security policies
- Any task mentioning "postgres", "supabase", "RLS", or "migration"
```

Agents pattern-match your task against these bullets. More triggers = more invocations. Be generous.

### Section 3: Core rules

Numbered, imperative rules. Not prose — commands.

```markdown
## Core rules

1. Always check for existing indexes before suggesting new ones
2. Prefer `EXPLAIN ANALYZE` over guessing query performance
3. Never suggest `SELECT *` in production queries
4. RLS policies must be tested with both authenticated and anon roles
5. Use `statement_timeout` for DDL on large tables
```

Five to ten rules max. If you need more, put them in `references/advanced.md`.

## Test your skill with this prompt

After writing SKILL.md, test it immediately:

```prompt
Read the skill at .agents/skills/[skill-name]/SKILL.md.
Without me describing the task, tell me:
1. What domain this skill covers
2. Three example tasks that should trigger it
3. The first rule you'd follow

Then simulate applying it to: "My Supabase query on the orders table takes 4 seconds."
```

If the agent can't answer all three, your SKILL.md needs work. Usually the triggers section is too vague.

## The rewrite prompt

Got an existing skill that nobody uses? Feed it to the agent:

```prompt
Read this SKILL.md and rewrite it for agent consumption:
- Add a one-line purpose at the top
- Extract a "When to use" section with 5+ trigger conditions
- Convert prose paragraphs into numbered imperative rules
- Move anything over 200 lines to a references/ file
- Keep the rewritten SKILL.md under 150 lines

Show me the rewritten version as a diff.
```

Paste the output back into your repo. Ship it.

## Common mistakes

**Too long.** Agents read SKILL.md once per session, if at all. A 500-line file gets summarized badly or skipped.

**No triggers.** Without "When to use", the agent has no signal for when to reach for your skill.

**README cosplay.** Installation instructions, contribution guidelines, and badges belong in README.md — not SKILL.md.

**Wrong directory.** Skills must land in the agent-specific path:
- Cursor → `.agents/skills/`
- Claude Code → `.claude/skills/`
- Codex → `.codex/skills/`

Nebhron handles this via bundles. Install once, paths resolve per agent.

## Ship it via Nebhron

Once your SKILL.md is tight, publish it:

```bash
npx nebhron add your-org/your-skill-repo
npx nebhron stash list
```

Or bundle it with related skills for one-command install:

```yaml
# nebhron.bundle.yaml
resources:
  - ref: your-skill-slug
    type: skill
```

A good SKILL.md is short, triggered, and imperative. Write for the agent, not your GitHub stars.
