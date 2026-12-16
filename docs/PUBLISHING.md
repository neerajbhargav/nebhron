# Publishing on Nebhron

Contributors sign in (GitHub recommended), verify repo ownership, and submit to a **pending review queue**. Approved items appear in `data/catalog.json` or `content/articles/` via maintainer merge.

## Routes

| Route | Purpose |
|-------|---------|
| `/onboarding` | Optional 4-step wizard (skip anytime) |
| `/login` | OAuth: GitHub, Google, Apple |
| `/dashboard` | Your submissions (requires auth when Supabase configured) |
| `/publish` | Hub — resource, article, bundle |
| `/publish/resource` | Skill / MCP / rule from GitHub repo |
| `/publish/article` | Markdown article with frontmatter |
| `/publish/bundle` | Curated harness from catalog picks |

## Storage: Supabase vs file-based

| Condition | Where submissions go |
|-----------|----------------------|
| `NEXT_PUBLIC_SUPABASE_*` set + migrations applied | `resource_submissions`, `article_submissions`, `bundle_submissions` tables |
| No Supabase env (local dev) | JSON files under `data/submissions/{resources,bundles}/` and `data/article-submissions/` |

File submissions are gitignored; use them for local testing only.

## Resource manifest (`nebhron.yaml`)

Place at the **root** of your GitHub repo (or rely on auto-detection of `SKILL.md` / MCP config in a future pass).

Minimal example:

```yaml
schema: nebhron.resource/v1
name: my-skill
version: 1.0.0
type: skill
description: One-line description for the catalog (10–500 chars).
publisher: your-github-username
tags:
  - productivity
  - cursor
agents:
  - cursor
  - claude
install:
  git: https://github.com/you/my-skill
  path: .
```

Schema: `packages/schema/nebhron.resource.schema.json`

Supported `type` values: `skill`, `mcp`, `hook`, `subagent`, `rule`, `bundle`.

### Publish flow

1. Sign in with **GitHub** (needed for repo verification).
2. Open `/publish/resource` → paste repo URL → **Verify ownership**.
3. Nebhron calls GitHub API with your token; you must be **owner** or have **admin** on the repo.
4. Fill slug, name, type, description → **Submit for review**.
5. Maintainers approve → catalog entry + verified badge.

## Articles

Markdown with YAML frontmatter:

```markdown
---
title: Harness Your Agent
excerpt: Short summary for cards
tags: [cursor, skills]
---

## Intro

Body text…

```prompt
Copy-paste prompt block for agents.
```
```

Submit at `/publish/article`. Drafts and pending items land in `article_submissions` (Supabase) or `data/article-submissions/*.json` (file mode).

Published articles live in `content/articles/` after review.

## Bundles (`nebhron.bundle.yaml`)

Example (see `bundles/fullstack-web-dev/nebhron.bundle.yaml`):

```yaml
name: fullstack-web-dev
version: 1.0.0
description: Next.js, Supabase and Vercel MCP for fullstack web work
publisher: nebhron
tags: [nextjs, supabase, vercel, web]
# visibility: private   # optional: hide from search, stack detection and the npm package
agents:
  - cursor
  - claude
resources:
  - ref: some-catalog-slug
  - ref: another-skill
    optional: true
```

Use `/publish/bundle` to pick catalog resources, preview YAML, optionally link a GitHub repo, and submit.

## Verified publisher badge

Shown when:

- GitHub repo verification succeeds on resource publish, and
- Submission is approved and merged into the catalog with `verified: true`.

## Review queue (maintainers)

**File mode:** inspect JSON in `data/submissions/` and `data/article-submissions/`.

**Supabase mode:** query `*_submissions` tables where `status = 'pending'`, approve by updating status and copying into catalog sources.

## CLI install (end users)

After approval, users install via:

```bash
npx nebhron install <slug>
```

See main README for bundle and stash commands.
