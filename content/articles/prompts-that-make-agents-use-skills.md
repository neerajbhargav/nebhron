---
title: "Prompts that make agents actually use your skills"
slug: prompts-that-make-agents-use-skills
author: neeraj
date: 2026-07-11
tags:
  - prompts
  - skills
  - workflows
excerpt: Most installed skills sit unused. These four prompts turn passive skill files into active agent behavior — discovery, invocation, and feedback loops.
---

You installed six skills last month. Your agent used one of them — probably by accident.

Skills don't activate themselves. Agents need explicit framing: *when* to reach for a skill, *how* to find it, and *what* to do when the skill's advice conflicts with the task at hand. These prompts fix that.

## The discovery prompt

Run this at the start of any session where you want the agent to inventory what's available:

```prompt
Before we begin, list every skill in .agents/skills/ and .cursor/skills/.
For each one, read the first 20 lines of SKILL.md and summarize:
- What domain it covers
- When I should invoke it (trigger conditions)
- One example task it would help with

Then tell me which 2 skills are most relevant to today's task.
```

This forces the agent to *read* skill files instead of guessing from filenames. The trigger-condition line is the key — it trains the agent to pattern-match your requests against skill metadata.

## The invocation prompt

When you know a skill exists but the agent isn't using it:

```prompt
This task involves [Supabase Postgres / Next.js routing / etc].
Check if a relevant skill exists in the skills directory.
If one matches, follow its instructions for the entire response.
Cite the skill name at the start: "Using skill: [name]".
If no skill matches, say so and proceed without one.
```

The citation requirement creates accountability. You'll immediately see whether the agent found the right skill or hallucinated one.

## The cross-skill prompt

Complex tasks often need multiple skills. This prompt sequences them:

```prompt
Break this task into phases. For each phase:
1. Identify the relevant skill (if any)
2. Apply that skill's guidance
3. Note any conflicts between skills

Phases: planning → implementation → verification.
Start with planning and tell me which skills you'll use.
```

Agents default to one skill or none. Explicit phasing prevents the "I used the React skill for your database migration" problem.

## The feedback loop prompt

After a session, capture what worked — this becomes fodder for your next SKILL.md edit:

```prompt
Review what we just did. For each skill you used:
- Was it helpful? (yes / partial / no)
- What was missing from the skill file?
- Suggest one line to add to SKILL.md that would have helped

Format as a markdown checklist I can paste into the skill repo.
```

Run this weekly. The output is directly actionable — paste the suggestions into your skill's SKILL.md or open a PR.

## Why this works

Skills are documentation, not magic. Agents treat them like any other file: they read them when told to, ignore them when not. The prompts above create **structured moments** where skill lookup is mandatory — discovery at session start, invocation at task time, feedback at session end.

Pair these with Nebhron bundles so the skills are actually installed:

```bash
npx nebhron init
npx nebhron doctor
```

Three prompts. Four minutes. Your installed skills stop collecting dust.
