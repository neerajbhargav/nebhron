# Nebhron

<p align="center">
  <strong>Harness</strong><br>
  The agent marketplace: skills, MCPs, and curated harness bundles.<br>
  One command for developers. Easy Install for everyone else.
</p>

<p align="center">
  <a href="#quick-start">Quick Start</a> ·
  <a href="#easy-install">Easy Install</a> ·
  <a href="#cli">CLI</a> ·
  <a href="#mcp">MCP</a> ·
  <a href="#web">Web</a> ·
  <a href="/about">About</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.0-orange" alt="version">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="license">
  <img src="https://img.shields.io/badge/node-%3E%3D20-green" alt="node">
</p>

---

## What is Nebhron?

Nebhron is a **free, open agent marketplace** where anyone can discover, install, and bundle agent tooling: skills, MCP servers, rules, and curated harnesses. Search once, install everywhere: Cursor, Claude Code, Codex, and more.

Built by [Neeraj Bhargav](https://neerajbhargav.com), Forward Deployed AI Engineer.

| Asset | Description | Install |
|---|---|---|
| **Skills** | Agent skill packages | `npx skills add owner/repo` |
| **MCP servers** | Model Context Protocol extensions | Merge into `.cursor/mcp.json` |
| **Bundles** | Curated harnesses | `npx nebhron install <bundle>` |

## 30-second demo

```bash
# Clone and run
git clone https://github.com/neerajbhargav/harnez.git nebhron
cd nebhron && npm install

# Scan your project, recommend + install a bundle
npx nebhron init

# Stash any GitHub repo for later
npx nebhron add https://github.com/supabase/agent-skills

# Verify your agent setup
npx nebhron doctor

# Search and install a bundle
npx nebhron search nextjs
npx nebhron install fullstack-web-dev --apply
```

## Easy Install

Not everyone lives in the terminal. On the web app, every resource and bundle detail page includes:

- **Easy Install tab**: step-by-step checklist, no CLI required
- **"I'm not technical" toggle**: switches from commands to visual instructions
- **Copy to clipboard**: paste an install prompt directly into Cursor or Claude
- **Download ZIP**: one-click GitHub archive when the resource has a public repo
- **README excerpt**: auto-fetched from GitHub (Installation / Setup / Getting Started sections)

Open any bundle → click **Easy install** → follow the wizard.

## CLI

```bash
nebhron init                  # Scan cwd → recommend bundle → install
nebhron search <query>        # Search marketplace
nebhron install <bundle>      # Install bundle (add --apply to run)
nebhron add <url>             # Stash GitHub repo or URL
nebhron stash [list|add|rm]   # Manage stashed resources
nebhron doctor                # Health check ✓/✗ report
```

Lockfile: `.nebhron/lock.json` · Manifests: `nebhron.bundle.yaml`

## MCP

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

**Tools:** `search`, `get_resource`, `get_bundle`, `list_categories`, `install_bundle`, `check_updates`

See [docs/MCP_SETUP.md](./docs/MCP_SETUP.md) for full setup.

## Web

```bash
npm run dev    # → http://localhost:3000
```

| Route | Description |
|---|---|
| `/` | Homepage with live MCP search demo |
| `/browse` | Catalog with type, runtime, search filters |
| `/resource/[slug]` | Resource detail + Easy Install + README excerpt |
| `/bundles/[slug]` | Bundle detail + Easy Install wizard |
| `/setup/[id]` | Shareable setup pages |
| `/about` | About Nebhron and Neeraj Bhargav |
| `/trending` | Resources by stars/installs |
| `/docs/mcp-setup` | MCP configuration guide |

**Deploy to Vercel:**

```bash
npx vercel --cwd apps/web --prod
```

Set root directory to `apps/web` when importing from GitHub.

## Monorepo

| Path | Package |
|---|---|
| `apps/web` | `@nebhron/web`: Next.js marketplace |
| `apps/mcp` | `@nebhron/mcp`: MCP server (not on npm yet; run from this repo) |
| `packages/cli` | Published to npm as `nebhron`: `npx nebhron` |
| `packages/catalog` | Shared catalog loader |
| `data/catalog.json` | Static resource index |
| `bundles/` | Bundle manifests (`nebhron.bundle.yaml`) |
| `data/setups/` | Shareable setup manifests |

## Seed bundles

- **fullstack-web-dev**: Next.js + Supabase + Vercel MCP
- **supabase-stack**: Full Supabase harness
- **ai-agent-toolkit**: AI SDK + Anthropic examples + Context7

Bundles marked `visibility: private` in their manifest stay out of search, stack detection and the npm package.

## License

MIT. Built by [Neeraj Bhargav](https://neerajbhargav.com).
