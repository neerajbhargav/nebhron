# Nebhron Launch Catalog: Curated AI Skills, MCP Servers, and Directories

## Overview

This report organizes the current Nebhron project structure and proposes a curated launch catalog of AI agent skills, MCP servers, and meta directories that are widely discussed and shared in July 2026. The goal is to prepopulate Nebhron with high-quality, trending resources while clearly crediting their creators and linking to original GitHub repos and marketplaces.[^3][^4][^5][^6][^7]

## Existing Nebhron Data Model

The Nebhron web app’s main landing page (`apps/web/src/app/page.tsx`) already consumes catalog data via helper functions from `@/lib/catalog`. These helpers wrap the `@nebhron/catalog` module and expose structured data for bundles, resources, and search items.

### Catalog JSON Schema

The backing data file `data/catalog.json` defines a simple but expressive schema with `categories` and `resources`.

```json
{
  "categories": [
    { "id": "web", "name": "Web Development", "count": 6 },
    { "id": "database", "name": "Database", "count": 3 },
    { "id": "devops", "name": "DevOps & Deploy", "count": 3 },
    { "id": "ai", "name": "AI & Agents", "count": 4 },
    { "id": "testing", "name": "Testing & QA", "count": 2 },
    { "id": "design", "name": "Design & UX", "count": 2 }
  ],
  "resources": [
    {
      "slug": "nextjs-app-router",
      "name": "Next.js App Router",
      "type": "skill",
      "description": "Patterns and conventions for Next.js 15 App Router — routing, server components, caching, and data fetching.",
      "publisher": "vercel-labs",
      "version": "1.0.0",
      "tags": ["nextjs", "react", "web", "app-router"],
      "category": "web",
      "stars": 4200,
      "installs": 1240,
      "verified": true,
      "runtimes": ["cursor", "claude", "codex"],
      "install": { "command": "npx skills add vercel-labs/agent-skills/nextjs" }
    },
    ...
  ]
}
```

This schema already supports:

- Skills vs MCPs via `type`.
- Category and tags for browsing.
- Popularity metrics via `stars` and `installs`.
- Verification flags.
- Install commands suitable for agent tooling.

Helper functions like `getCatalogStats` and `buildSearchItems` operate directly on this schema to populate hero stats and the search demo.

## External Ecosystem: Skills Repositories

The broader ecosystem includes several curated directories of skills and skill repositories that are frequently shared on social media, blogs, and marketplace sites.[^6][^9][^10]

### Skills Over MCP Featured Repos

Skills Over MCP maintains a “Featured skill repos” page that lists hand-picked GitHub repositories containing `SKILL.md` files for Claude Code, Cursor, and related agents. These are particularly valuable seeds for Nebhron.[^6]

| Repo slug (for Nebhron) | GitHub repo | Publisher/creator | Primary focus |
| --- | --- | --- | --- |
| `academic-research-skills` | `Imbad0202/academic-research-skills` | Imbad0202 | Academic research and writing loop (research, write, review, revise) for serious writing workflows.[^6] |
| `ai-research-skills` | `Orchestra-Research/AI-Research-SKILLs` | Orchestra Research | AI research and engineering skills for technical and scientific projects.[^6] |
| `andrej-karpathy-skills` | `forrestchang/andrej-karpathy-skills` | Forrest Chang | Agent behavior skill pack derived from Andrej Karpathy’s guidelines; complements existing Karpathy-related entries.[^6] |
| `architecture-diagram-generator` | `Cocoon-AI/architecture-diagram-generator` | Cocoon AI | Dark-themed system architecture diagram generator using HTML/SVG; widely used for system design.[^6] |
| `caveman-token-reducer` | `JuliusBrussee/caveman` | Julius Brussee | Aggressive token reduction tool to cut LLM token usage (often cited as “reduce by 65%”).[^6] |
| `claude-ads` | `AgriciDaniel/claude-ads` | Agrici Daniel | Comprehensive paid advertising audit and optimization skill for campaign performance.[^6][^3] |
| `claude-seo` | `AgriciDaniel/claude-seo` | Agrici Daniel | Multi-skill SEO pack covering technical audits, content optimization, and extensions.[^6][^3] |
| `jeffallan-claude-skills` | `Jeffallan/claude-skills` | Jeff Allan | ~66 specialized skills aimed at full-stack developers (testing, infra, etc.).[^6] |
| `alirezarezvani-claude-skills` | `alirezarezvani/claude-skills` | Alireza Rezvani | Large multi-domain skill repository with hundreds of skills for engineering, marketing, and other workflows.[^6] |
| `everything-claude-code` | `affaan-m/everything-claude-code` | Affan M. | High-level harness for Claude Code performance, focusing on skills, instincts, memory, and self-improvement.[^6][^10] |
| `graphify-coding` | `safishamsi/graphify` | Safi Shamsi | Graph-based coding assistant that builds cross-linked context across repos and tools.[^6] |
| `humanizer-writing` | `blader/humanizer` | Blader | Writing humanization skill that removes signs of AI-generated text.[^6] |
| `last30days-research` | `mvanhorn/last30days-skill` | M. Van Horn | Cross-platform trend research over Reddit, X, YouTube, Hacker News, and Polymarket for the last 30 days.[^6] |
| `marketingskills-corey` | `coreyhaines31/marketingskills` | Corey Haines | Marketing skills pack across CRO, copywriting, SEO, and analytics.[^6][^3] |
| `obsidian-skills` | `kepano/obsidian-skills` | Kepano | Skills for operating on Obsidian notes, JSON canvas files, and vault structures.[^6] |
| `planning-with-files` | `OthmanAdi/planning-with-files` | OthmanAdi | Manus-style persistent planning via Markdown files for long-running projects.[^6] |
| `scientific-agent-skills` | `K-Dense-AI/scientific-agent-skills` | K-Dense AI | Skills tailored for scientific research and engineering workflows.[^6] |
| `skill-seekers` | `yusufkaraaslan/Skill_Seekers` | Yusuf Karaaslan | Converts documentation websites, GitHub repos, and PDFs into Claude skills.[^6] |
| `anthropic-skills` | `anthropics/skills` | Anthropic | Official public skills repository from Anthropic used as a baseline across the ecosystem.[^6] |
| `spencerpauly-skills-repo` | `spencerpauly/skills-repo` | Spencer Pauly | Starter template and example repository for building custom skills collections.[^6] |
| `trailofbits-security-skills` | (Trail of Bits security repo) | Trail of Bits | Security-focused skills for vulnerability detection and reverse engineering.[^6] |
| `mattpocock-claude-skills` | (Matt Pocock’s `.claude` skills repo) | Matt Pocock | Engineering-focused skills tuned for “real engineers", often referenced in curated lists.[^6][^10] |

These repositories are frequently cross-referenced in social posts and independent lists of “top Claude skills and GitHub repos”, making them strong candidates for Nebhron’s default catalog.[^3][^10][^6]

### Marketing and Growth Skills

Separate blog posts and marketing-focused guides highlight specific repositories as “best marketing skills GitHub repos” for AI agents. These often overlap with the featured repos above but emphasize marketing use cases.[^3]

Notable marketing-related skill repos:

- `AgriciDaniel/claude-ads` – multi-layer paid advertising audit and optimization.[^3][^6]
- `AgriciDaniel/claude-seo` – universal SEO skill pack.[^6][^3]
- `coreyhaines31/marketingskills` – marketing stacks and workflows from a practitioner.[^3][^6]
- `mvanhorn/last30days-skill` – content and trend research across major platforms.[^10][^6]

These make natural seeds for Nebhron categories like `marketing`, `growth`, or `content`, and can be combined into curated “Growth stack” bundles.

## External Ecosystem: MCP Servers

Several directories and articles rank MCP servers by popularity and provide install commands for Claude Code, Cursor, Windsurf, Cline, and related environments.[^5][^11][^12][^13][^14][^15][^7]

### MCP Market and Server Directory Sites

- **MCP Market** – public directory of MCP servers that connect agents to products like Figma, Databricks, Storybook, and Ghidra.[^7]
- **ContextBolt MCP server directory** – ranks 90+ servers by popularity and lets users copy install commands in one click.[^13]
- **Taskade’s “best MCP servers” article** – highlights Taskade’s own workspace server, Exa search MCP, and other integration servers.[^14]
- **DevToolLab, Vibehackers, Codersera, Tecadrise** – independent blogs listing “top MCP servers” with setups and use cases.[^11][^12][^15][^5]

### Common MCP Categories

Across these sources, the same MCP categories recur:[^5][^13][^14][^7]

- **Filesystem MCP** – file system access (read/write local files, project navigation).
- **GitHub MCP** – repository browsing, PR review, issues, and diffs.
- **Browser MCP** – general browsing, scraping, and web automation.
- **Search MCP** – specialized search providers such as Exa for research-grade search.[^14]
- **Design MCPs** – integrations with Figma and Storybook for design and component handoff.[^7]
- **Data MCPs** – integrations with Databricks, warehouses, and analytics platforms.[^7]
- **Security MCPs** – integration with tools like Ghidra for reverse engineering.[^7]
- **Workspace MCPs** – Taskade, Obsidian, Notion-like tools that synchronize notes/tasks.[^14][^7]

### Representative MCP Servers to Seed

Nebhron can treat each MCP server as a `type: "mcp"` resource with fields like `slug`, `name`, `publisher`, `description`, `tags`, `category`, `runtimes`, and `install.command`. Representative entries include:

| MCP server | Category | Publisher | Use case |
| --- | --- | --- | --- |
| Filesystem MCP | `integration` | Various authors | Access and edit local project files; core to coding workflows, listed in nearly all MCP guides.[^5][^13] |
| GitHub MCP | `integration` | Various authors | Fetch repos, PRs, issues, and diffs for code review and maintenance.[^5][^13] |
| Browser MCP | `integration` | Various authors | General browsing, scraping, and multi-tab navigation; often recommended as a default install.[^5][^15] |
| Exa search MCP | `search` | Taskade / Exa | High-quality web search specialized for coding and research tasks.[^14] |
| Figma MCP | `design` | Community / Figma | Inspect and manipulate Figma components, design tokens, and frames from within agents.[^7] |
| Storybook MCP | `design` | Dev tooling creators | Interact with Storybook component docs for design systems and front-end projects.[^7] |
| Databricks MCP | `data` | Databricks & partners | Query lakehouse data, execute notebooks, and integrate analytics workflows.[^7] |
| Ghidra MCP | `security` | Security community | Reverse engineering and binary analysis via Ghidra integration.[^7] |
| Taskade MCP server | `workspace` | Taskade | Workspace integration for notes, tasks, and projects across Taskade and agents.[^14] |
| Obsidian MCP | `workspace` | Obsidian community | Integrates Obsidian vault and note operations into the MCP ecosystem.[^7][^6] |

Exact install commands and JSON configuration snippets for each MCP server can be sourced from MCP Market and individual blog posts. These commands typically include an `mcpServers` block with `command` and `args` fields for each server (similar to the Nebhron MCP snippet already on your landing page).[^13][^14][^7]

## Meta Marketplaces and Directories

Beyond discrete skills and MCP servers, Nebhron can credit meta marketplaces and directories as first-class resources.[^4][^16][^9][^6][^7]

### Key Directories

- **Skills Over MCP** – featured skill repos and per-repo pages with MCP URLs and install snippets.[^6]
- **MCP Market** – server directory linking MCP implementations to tools like Figma, Databricks, Storybook, and Ghidra.[^7]
- **Kilo Marketplace** – curated collection of skills, MCP servers, and modes for the Kilo ecosystem (VS Code extension, CLI).[^4]
- **LobeHub Skills Marketplace (`skill-repos` page)** – curated directory of external skill repositories, similar in intent to Nebhron.[^9]
- **MCP Market Skills Leaderboard** – ranks the most popular agent skills by GitHub stars.[^16]
- **Independent “Top MCP servers” guides** – vibehackers.io, Codersera, DevToolLab, Taskade, Tecadrise, ContextBolt.[^12][^15][^11][^13][^5][^14]

These directories can be represented in Nebhron as `type: "directory"` resources with external links and short descriptions.

## Suggested Nebhron Resource Entries

### Skills (type: "skill")

For each skill repository, Nebhron can add a `resources` entry with fields like:

```json
{
  "slug": "academic-research-skills",
  "name": "Academic Research Skills",
  "type": "skill",
  "description": "Full academic loop for Claude and Cursor: research, drafting, review, and revision workflows based on Imbad0202's skill pack.",
  "publisher": "Imbad0202",
  "version": "1.0.0",
  "tags": ["research", "writing", "academic"],
  "category": "ai",
  "stars": 0,
  "installs": 0,
  "verified": true,
  "runtimes": ["cursor", "claude"],
  "install": { "command": "npx skills add Imbad0202/academic-research-skills" },
  "links": {
    "github": "https://github.com/Imbad0202/academic-research-skills",
    "directory": "https://skillsovermcp.com/connect"
  }
}
```

Similar entries can be created for `AgriciDaniel/claude-ads`, `AgriciDaniel/claude-seo`, `coreyhaines31/marketingskills`, `mvanhorn/last30days-skill`, `kepano/obsidian-skills`, and other featured repos.[^10][^3][^6]

### MCP Servers (type: "mcp")

MCP servers can use a similar shape with an explicit `type`:

```json
{
  "slug": "exa-search-mcp",
  "name": "Exa Search MCP",
  "type": "mcp",
  "description": "High-quality web search MCP for Claude, Cursor, and Windsurf, based on Taskade's Exa integration.",
  "publisher": "Taskade",
  "version": "1.0.0",
  "tags": ["mcp", "search", "exa"],
  "category": "ai",
  "stars": 0,
  "installs": 0,
  "verified": true,
  "runtimes": ["cursor", "claude", "windsurf"],
  "install": {
    "command": "py exact MCP config snippet from MCP Market / Taskade docs>"
  },
  "links": {
    "docs": "https://www.taskade.com/blog/mcp-servers",
    "directory": "https://mcpmarket.com/"
  }
}
```

Analogous entries can represent filesystem, GitHub, browser, Figma, Storybook, Databricks, Ghidra, Taskade workspace, and Obsidian MCP servers.[^13][^14][^7]

### Directories (type: "directory")

Directories can be modeled with simplified entries:

```json
{
  "slug": "skills-over-mcp",
  "name": "Skills Over MCP",
  "type": "directory",
  "description": "Hand-picked public GitHub skill repositories with live MCP URLs and install snippets for Claude Code and Cursor.",
  "publisher": "Skills Over MCP",
  "tags": ["directory", "skills"],
  "category": "ai",
  "verified": true,
  "links": {
    "homepage": "https://skillsovermcp.com/connect"
  }
}
```

Similar entries can be created for MCP Market, Kilo Marketplace, LobeHub Skills Marketplace, and the MCP Market Skills Leaderboard.[^16][^9][^4][^6][^7]

## Launch Bundles

Nebhron already supports bundles via `loadBundles` and `getFeaturedBundles`. Launch bundles can combine the skills and MCP servers above into opinionated stacks.

### Example Bundles

- **Research Stack** – includes academic and scientific skills (`academic-research-skills`, `AI-Research-SKILLs`, `scientific-agent-skills`), trend research (`last30days-skill`), and Exa search MCP.[^10][^14][^6]
- **Marketing Stack** – includes `claude-ads`, `claude-seo`, `marketingskills`, plus browser and analytics MCPs.[^14][^3][^6]
- **Full-Stack Dev Stack** – combines `jeffallan-claude-skills`, `alirezarezvani-claude-skills`, `graphify`, and core MCPs (filesystem, GitHub, browser).[^5][^13][^6]
- **Workspace Stack** – bundles `obsidian-skills`, Taskade MCP, and Obsidian MCP to give a PKM-focused workflow.[^6][^14][^7]

Each bundle can have a `name`, `slug`, `description`, `version`, `resources` array (referencing resource slugs), `agents` (runtimes), and a Nebhron-specific install command (e.g., `npx nebhron install research-stack`).

## Credit and Linking

For launch, Nebhron should:

- Show **publisher names** prominently on cards (e.g., “by Imbad0202", “by Agrici Daniel", “by Anthropic").[^6]
- Provide **direct GitHub links** for each skill repo, and/or icons linking to GitHub and documentation pages.[^9][^6]
- Link back to **directories and marketplaces** like Skills Over MCP, MCP Market, Kilo Marketplace, and LobeHub for further discovery.[^4][^9][^7][^6]
- Clearly indicate **install commands** using the same snippets referenced in directories and guides to preserve user trust.[^11][^13][^14]

## Summary

Nebhron already has an effective data model for skills and MCPs and a landing page that reads from this model. By expanding `data/catalog.json` with curated skill repositories and MCP servers sourced from Skills Over MCP, MCP Market, and other ranked lists, Nebhron can launch tonight with a rich, high-quality catalog and clear creator attribution.

The entries and bundles described above provide a blueprint for populating the catalog. They cover academic research, marketing, full-stack development, workspace workflows, integration MCPs, and meta directories, aligning Nebhron with what the broader AI tooling community is actively sharing and using in mid-2026.[^13][^5][^3][^7][^6]

---

## References

3. [Best Marketing Skills GitHub Repos for AI Agents in 2026 - HyperFX AI](https://www.hyperfx.ai/blog/best-marketing-skills-github-repos-2026) - This guide ranks the 8 best marketing skills repos in 2026 by skill ... Hyper combines both: marketi...

4. [Kilo Marketplace - A curated collection of Skills, MCP Servers, and ...](https://github.com/Kilo-Org/kilo-marketplace) - Kilo Marketplace - A curated collection of Skills, MCP Servers, and Modes for enhancing AI agent cap...

5. [Best MCP Servers for Claude Code, Cursor & Windsurf (2026)](https://vibehackers.io/blog/best-mcp-servers) - The best MCP servers for Claude Code, Cursor, Windsurf, and every other AI coding tool in 2026. Cura...

6. [Featured skill repos on Skills Over MCP](https://skillsovermcp.com/connect) - Browse hand-picked public GitHub repos of SKILL.md files you can hand to Claude Code, Cursor, or Cod...

7. [MCP Market: Discover Top MCP Servers](https://mcpmarket.com/) - Discover MCP servers that connect Claude and Cursor to tools like Figma, Databricks, Storybook, and ...

9. [skill-repos | Skills Marketplace - LobeHub](https://lobehub.com/skills/joshrotenberg-skillet-skill-repos) - Curated directory of external skill repositories. Use when the user needs skills not available local...

10. [MCP Servers > 50 Claude skills > 25+ GitHub repos](https://x.com/Param_eth/status/2035394368014803041) - Top 50 Claude Skills & GitHub Repos for AI — The Only List You Need. I scanned 1,000+ repos and test...

11. [Best MCP Servers for Claude Code & Cursor (2026) - Codersera](https://codersera.com/blog/best-mcp-servers-claude-code-cursor-2026/) - A curated list of the 15 MCP servers worth installing for Claude Code and Cursor in 2026 — what each...

12. [Top 30 MCP Servers for Claude (2026): Ranked Field Guide](https://tecadrise.ai/blog/top-30-mcp-servers-claude-2026) - Stop installing random MCP servers. Our ranked list of 30 Claude MCP servers for files, GitHub, brow...

13. [Best MCP Servers: 94 Ranked for Claude, Cursor and Cline (2026)](https://contextbolt.com/tools/mcp-server-directory/) - The best MCP servers for Claude, Cursor, Windsurf and Cline. Our free directory ranks 94 by populari...

14. [Exa MCP Server](https://www.taskade.com/blog/mcp-servers) - 15 best MCP servers for Claude, Cursor, and Windsurf in 2026. Taskade leads for workspace integratio...

15. [Best MCP Servers in 2026 for Claude, Cursor & VS Code](https://devtoollab.com/blog/best-mcp-servers) - The best MCP servers to install in 2026 for Claude Code, Cursor, and VS Code. Covers setup, top pick...

16. [Skills Leaderboard | MCP Market](https://mcpmarket.com/tools/skills/leaderboard) - Discover the most popular Agent Skills ranked by GitHub stars.

