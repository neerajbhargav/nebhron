# Nebhron Launch Checklist

**Target:** Tonight — July 11, 2026

## Pre-launch verification (all verified Jul 11, 2026)

- [x] `npm install && npm run build` passes locally (29 pages)
- [x] `npx nebhron init` detects stack and recommends bundle
- [x] `npx nebhron add https://github.com/supabase/agent-skills` stashes + prints install cmd
- [x] `npx nebhron doctor` prints ✓/✗ report
- [x] `npx nebhron install fullstack-web-dev --apply` writes `.nebhron/lock.json` (dry-run now writes nothing)
- [x] MCP tools respond: `search`, `get_bundle`, `get_resource`, `list_categories`, `install_bundle`, `check_updates`
- [x] Web routes load: `/`, `/browse`, `/bundles/fullstack-web-dev`, `/setup/fullstack-web-dev`, `/trending`, `/docs/mcp-setup`, `/api/badge/[slug]`, `/opengraph-image`
- [x] Catalog: 46 resources with REAL GitHub stars (verified via gh api Jul 11), 8 bundles, 8 setups
- [x] Terminal homepage: interactive, wired to live catalog (search/install/doctor/ls)

⚠️ Vercel import: root `vercel.json` was deleted deliberately — set **Root Directory: apps/web** in the Vercel dashboard; `apps/web/vercel.json` handles the monorepo install.

## Deploy web app (Vercel)

```bash
cd ~/nebhron
npm install
npm run build

# Option A: Vercel CLI
npx vercel --cwd apps/web --prod

# Option B: GitHub → Vercel import
# 1. Push repo to github.com/neerajbhargav/nebhron
# 2. Import in vercel.com → set Root Directory: apps/web
# 3. Framework: Next.js (auto-detected)
# 4. Add domain: nebhron.dev (when ready)
```

## npm publish (CLI + MCP)

```bash
# When ready for public npm (after repo is public):
cd packages/catalog && npm publish --access public
cd packages/install-engine && npm publish --access public
cd packages/schema && npm publish --access public
cd packages/cli && npm publish --access public
cd apps/mcp && npm publish --access public
```

For launch tonight, local `npx nebhron` via monorepo works without npm publish.

## MCP Registry submit

1. Ensure `@nebhron/mcp` is published to npm
2. Submit to [MCP Registry](https://github.com/modelcontextprotocol/registry) or Cursor plugin marketplace
3. Include: server name, description, install snippet from `/docs/mcp-setup`

## GitHub repo

```bash
cd ~/nebhron
git add .
git commit -m "feat: Nebhron MVP — agent marketplace with init, stash, MCP, bundles"
# Create repo on GitHub, then:
git remote add origin git@github.com:neerajbhargav/nebhron.git
git push -u origin main
```

## Domain (nebhron.dev)

- Point DNS to Vercel after deploy
- Update `metadataBase` in `apps/web/src/app/layout.tsx` when live

## X launch post draft

See README or copy from launch section below.

---

## Launch post (copy-ready)

```
Introducing Nebhron — Harness.

Curated harnesses for AI agents: skills + MCPs + rules,
installed, locked, and verified in one command.
Not another million-item crawl.

→ npx nebhron install research-stack   # whole setup, one command
→ npx nebhron doctor                   # proves it actually works

46 hand-verified resources. Real star counts. 8 tested bundles.
The homepage is a terminal — go type `help`.

Browse: nebhron.dev
GitHub: github.com/neerajbhargav/nebhron

Built for Cursor, Claude Code, Codex. Free & open.
```

## Post-launch (week 1)

- [ ] Wire Supabase + pgvector for live catalog
- [ ] GitHub OAuth publish flow
- [ ] npm publish `@nebhron/cli` and `@nebhron/mcp`
- [ ] MCP registry listing
- [ ] `nebhron stack --share` for X posting
- [ ] Embeddable badge endpoint `/api/badge/[slug]`
