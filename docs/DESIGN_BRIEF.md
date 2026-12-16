# Nebhron Marketplace — Design Brief

**For Claude Design and Google Stitch**

Upload this document or copy-paste sections into your design tools. Product name: **Nebhron**. Tagline: **Harness.**

---

## Creative Direction (paste at top of any prompt)

> Design Nebhron as if Teenage Engineering made a catalog for AI agent tooling. Nothing.tech's monochrome confidence. NuPhy's creator-studio energy. Lofree's tactile warmth in the details only. Nous Research's typographic restraint. Every skill and bundle is a product object with a spec sheet, not a database row. The homepage hero is a live MCP search demo. Install panels show exactly what files change. No AI slop. No purple gradients. Typography carries the design. One accent color. Grid visible beneath the surface. Dark mode first. The user should feel they're browsing a hardware drop, not a SaaS template.

---

## Product Context

### What Nebhron Is

Nebhron is a free, open **agent marketplace** where developers discover, install, and bundle agent tooling from across the internet. It is the agent's app store — search once, install everywhere.

**Tagline:** Harness.

**One-liner:** Discover, install, and bundle the best agent tooling so your AI finds what it needs before you remember the GitHub link.

### What It Sells

| Asset type | Description | Example install |
|---|---|---|
| **Skills** | Agent skill packages (prompts, workflows, domain expertise) | `npx skills add owner/repo` |
| **MCP servers** | Model Context Protocol servers that extend agent capabilities | Merge into `.cursor/mcp.json` |
| **Rules** | Agent behavior rules and configs | Write to `.cursor/rules/` |
| **Hooks** | Agent lifecycle hooks | Write to agent-specific hook paths |
| **Bundles** | Curated harnesses combining multiple resources | `npx nebhron install fullstack-web-dev` |

### How It Works

1. **Discover** — Browse the web catalog or search via the Nebhron MCP server from inside Cursor, Claude Code, or Codex.
2. **Install** — One command writes skills, MCP configs, rules, and lock files to the correct agent paths.
3. **Build** — `.nebhron/lock.json` tracks installed versions; stash lists save resources for later.

### MCP Server

Nebhron ships an MCP server (`@nebhron/mcp`) with tools: `search`, `get_bundle`, `get_resource`, `list_categories`, `install_bundle`. The homepage search demo should mirror MCP `search` output exactly.

### Audience

- **Primary:** Developers using Cursor, Claude Code, Codex, and other agentic IDEs. Technical, tired of manual setup.
- **Secondary:** Creators who publish and curate harness bundles.

### MVP Scope (design accordingly)

- Free marketplace — no pricing tables, no checkout
- Static catalog transitioning to Supabase + pgvector
- GitHub OAuth publish flow (planned)
- Routes partially implemented: `/`, `/browse`, `/bundles/[slug]`; others are design targets

---

## 0. Design Mission

Build a marketplace that feels like a **product studio catalog**, not a SaaS landing page. Skills, MCPs, rules, and bundles are **physical artifacts** — objects you'd find in a Teenage Engineering manual or on a Nothing product page. Discovery feels like browsing a curated hardware drop, not scrolling an app store.

**The user should feel:** This was designed by people who care about objects, type, and silence.

**The agent should feel:** This is infrastructure I can query — precise, indexed, trustworthy.

---

## 1. Brand Personality

### Personality Matrix

```
PRECISE          ████████████░░  (TE, Nothing)
PLAYFUL          ██████░░░░░░░░  (TE, Lofree — restrained)
INDUSTRIAL       ████████████░░  (Nothing, TE)
WARM/HUMAN       ████░░░░░░░░░░  (Lofree, NuPhy — accent only)
TECHNICAL        ██████████████  (Nous, Nothing)
EDITORIAL        ██████████░░░░  (X curators, NuPhy)
ANTI-SLOP        ██████████████  (all references)
```

### Voice and Copy

Short sentences. No "supercharge," "leverage," "revolutionize." Write like a product label.

**Good:**
- "3 skills. 2 MCPs. One install."
- "Indexed from GitHub. Verified by publisher."

**Bad:**
- "Supercharge your AI workflow with our cutting-edge marketplace!"

---

## 2. Inspiration Synthesis

Study these references deeply. Do not copy — extract principles.

### Nothing.tech

| Extract | Apply to Nebhron |
|---|---|
| Monochrome + single accent (red) | Black/white base + ONE electric accent (locked: TE orange `#FF6B35`) |
| Dot matrix / glyph typography | Resource IDs, version numbers, metadata labels in dot-matrix or pixel-adjacent face |
| Transparency and layers | Card UI with frosted glass, subtle grid visible beneath |
| "Raw" honesty | Show install commands, file paths, manifest JSON — don't hide the machinery |
| Product-as-hero photography | Each bundle gets object-style hero treatment (abstract, not literal screenshots) |
| Nothing OS spacing | Generous negative space; UI breathes |

### Teenage Engineering

| Extract | Apply |
|---|---|
| Technical drawing aesthetic | Bundle manifests as spec sheets — dimensions, ports, compatibility table |
| Knurled/industrial labels | Small caps mono labels: `SKILL · v2.1 · VERIFIED` |
| Playful precision | Micro-delight: knob-turn animation on filter, tape-deck loading for install |
| Orange/teal functional color | Accent used ONLY for interactive/active states |
| Grid + ruler marks | Background subtle grid (8px or 12px); alignment visible in layout |
| Manual/documentation UI | `/docs` and resource pages feel like a product manual, not help center |

### NuPhy Studio

| Extract | Apply |
|---|---|
| Creator/studio energy | Publisher profiles feel like designer portfolios |
| Hex/honeycomb subtle patterns | Background texture on catalog pages (very low opacity) |
| Bold but refined color pops | Category badges with saturated but controlled hues |
| Community curation | "Staff pick" and "Editor's loadout" sections |
| Product configurator feel | Bundle install = choosing switches/keycaps — modular selection UI |

### Lofree

| Extract | Apply |
|---|---|
| Tactile roundness | Buttons, pills, cards: 8–12px radius, soft not bubbly |
| Retro-modern fusion | Monospace + humanist pairing; vintage catalog meets 2026 |
| Pastel secondary palette | Secondary tags/chips in muted pastels (not primary UI) |
| Physicality | Hover states feel "pressable" — subtle shadow lift, 1px depress on click |
| Typewriter rhythm | Staggered text reveal on hero; letter-by-letter for tagline optional |

### Nous Research

| Extract | Apply |
|---|---|
| Typography IS the design | Headlines carry the page; minimal decoration |
| Research credibility | Verified badges, install counts — quiet not loud |
| Dark-first restraint | Default dark mode; light mode optional and equally refined |
| No decoration for decoration's sake | Every element earns its place |
| Long-form readability | Resource descriptions set beautifully (measure 65ch, line-height 1.6) |

### X Design Curators (portfolios)

| Extract | Apply |
|---|---|
| Personal editorial voice | Homepage copy short, opinionated, human |
| Portfolio grid rhythm | Catalog = gallery grid, not database table |
| Case-study depth | Bundle pages = case study: problem → what's included → install |
| Process visibility | "How we tested this bundle" section on featured harnesses |
| Bold single-image moments | One full-bleed hero per key page, rest is quiet |

---

## 3. Visual System

### 3.1 Color Tokens

**Accent decision (locked):** `#FF6B35` (Teenage Engineering orange) for all primary CTAs and active states. Secondary accent `#00C896` (TE teal) for verified/success only.

#### Dark Mode (primary)

| Token | Hex | Usage |
|---|---|---|
| `bg-base` | `#0A0A0A` | Page background (Nothing-near-black) |
| `bg-elevated` | `#141414` | Cards, panels |
| `bg-surface` | `#1C1C1C` | Inputs, code blocks |
| `border-subtle` | `#2A2A2A` | Card borders, dividers |
| `border-active` | `#3A3A3A` | Hover borders |
| `text-primary` | `#F5F5F0` | Headlines (warm white) |
| `text-secondary` | `#8A8A85` | Body, descriptions |
| `text-tertiary` | `#5A5A55` | Labels, metadata |
| `accent-primary` | `#FF6B35` | CTA, active states |
| `accent-secondary` | `#00C896` | Success, verified (sparingly) |
| `accent-warning` | `#FFB800` | Stale/outdated resources |
| `grid-line` | `#1A1A1A` | Background grid at 4% opacity |

#### Light Mode (secondary)

| Token | Hex | Usage |
|---|---|---|
| `bg-base` | `#F7F6F2` | Warm off-white (Lofree paper) |
| `bg-elevated` | `#FFFFFF` | Cards, panels |
| `bg-surface` | `#EFEEE9` | Inputs, inset areas |
| `border-subtle` | `#E0DFD8` | Card borders, dividers |
| `border-active` | `#C8C7C0` | Hover borders |
| `text-primary` | `#0A0A0A` | Headlines |
| `text-secondary` | `#5A5A55` | Body |
| `text-tertiary` | `#8A8A85` | Labels, metadata |
| `accent-primary` | `#FF6B35` | Same as dark |
| `accent-secondary` | `#00A87A` | Adjusted teal for light bg |
| `accent-warning` | `#D99A00` | Stale resources |
| `grid-line` | `#E8E7E2` | Background grid at 6% opacity |

#### Category Accent Chips (NuPhy-inspired, muted)

Use at 15% opacity background + full saturation text.

| Category | Color |
|---|---|
| Skills | `#6B8CFF` |
| MCPs | `#FF6B9D` |
| Rules | `#9B7BFF` |
| Bundles | `#FFB347` |
| Hooks | `#5BCFA3` |

### 3.2 Typography

**Display / Headlines:** Something with character — NOT Inter/Roboto.

| Role | Font direction | Fallback |
|---|---|---|
| Display | NDot (Nothing-adjacent dot matrix) OR Space Mono OR IBM Plex Mono bold | system-ui |
| Headlines | Söhne, Geist, or Helvetica Now — clean grotesk | system-ui |
| Body | Same grotesk, regular weight | system-ui |
| Mono / CLI | JetBrains Mono or IBM Plex Mono — all commands, manifests, MCP output | monospace |
| Labels | Grotesk small caps, 11px, letter-spacing 0.08em, tertiary color | — |

#### Type Scale (8px grid)

| Name | Size | Weight | Use |
|---|---|---|---|
| `display-xl` | 72px / 64px mobile | 500 | Hero only |
| `display-lg` | 48px | 500 | Page titles |
| `heading-md` | 24px | 500 | Section heads |
| `body-lg` | 18px | 400 | Lead paragraphs |
| `body-md` | 15px | 400 | Default body |
| `label-sm` | 11px | 500 caps | Metadata, badges |
| `mono-md` | 14px | 400 | Code, CLI |

### 3.3 Spacing and Grid

- Base unit: **8px**
- Content max-width: **1200px** (catalog), **800px** (detail/read)
- Section padding: **80px** vertical desktop, **48px** mobile
- Card gap: **16px** catalog grid, **24px** featured
- Background: 12-column grid visible at **2% opacity** on catalog pages (TE ruler aesthetic)

### 3.4 Radius and Elevation

| Element | Radius | Shadow |
|---|---|---|
| Cards | 12px | none — border only (Nothing flat) |
| Buttons | 8px | none |
| Pills/badges | 999px | none |
| Modals | 16px | `0 24px 48px rgba(0,0,0,0.4)` |
| Code blocks | 8px | inset border |

**No drop shadows on cards.** Depth via border contrast + background elevation only.

### 3.5 Iconography

- Line icons, 1.5px stroke, 20x20 default
- Prefer no icons where type suffices
- Custom icons for: skill, MCP, rule, bundle, hook — geometric, TE-style (circles + lines, not illustrative)
- Verified badge: simple checkmark in circle, accent color — not a shield

### 3.6 Motion

| Interaction | Motion | Duration |
|---|---|---|
| Page load | Stagger fade-up, 20ms between elements | 400ms ease-out |
| Search results | Fade + 4px Y translate | 200ms |
| Card hover | Border color shift + 1px Y lift | 150ms |
| Copy CLI | Button text → "Copied" + checkmark | 200ms |
| Install progress | TE tape-deck style progress bar OR dot matrix loading | — |
| Filter toggle | Pill slide (NuPhy switcher) | 250ms spring |
| Hero text | Optional typewriter for tagline (Lofree) — once only, skippable | — |

**Forbidden:** parallax, scroll-jacking, floating particles, gradient animations.

---

## 4. Information Architecture

```
/                     Homepage (editorial + search + featured)
/browse               Catalog (gallery grid + filters)
/browse/skills        Type filter
/browse/mcp           Type filter
/browse/bundles       Type filter
/resource/[slug]      Resource detail (skill, MCP, rule)
/bundle/[slug]        Bundle detail (spec sheet hero)
/publisher/[username] Creator portfolio
/stash                Saved lists (logged in)
/stash/[list]         List detail
/publish              Submit flow (3 steps)
/docs                 Manual-style documentation
/docs/mcp-setup       MCP configuration guide
/changelog            Platform updates
```

**Note:** Current MVP implements `/`, `/browse`, `/resource/[slug]`, `/bundles/[slug]`, `/about`, `/setup/[id]`. Design all routes; engineering will follow.

---

## 5. Page-by-Page Design Specs

### 5.1 Homepage

**Layout:** Single column editorial, full-bleed hero, then contained sections.

**Hero (full viewport height, min 600px)**

```
[small caps label]  AGENT MARKETPLACE · v0.1

[display-xl]       Harness

[body-lg, secondary] Curated harnesses of skills, MCPs, and rules —
                     installed, locked, and verified. One command — or Easy Install.

[mono block, surface bg]  npx nebhron install fullstack-web-dev

[primary CTA]  Browse catalog          [ghost CTA]  Add MCP

[dot matrix decoration — abstract pattern, bottom-right, 20% opacity]
```

**Live search demo (signature moment #1)**

- Centered search input, monospace placeholder: `search skills, mcps, bundles…`
- On type (demo mode): results animate in below — 3 rows showing type badge, name, verified, install hint
- Styled exactly as MCP `search` tool output would appear
- Label above: `MCP · search(query="…")` in label-sm caps

**Stats strip (Nothing spec-sheet style)**

```
┌─────────────┬─────────────┬─────────────┬─────────────┐
│  247        │  89         │  12         │  5          │
│  RESOURCES  │  MCPs       │  BUNDLES    │  VERIFIED   │
└─────────────┴─────────────┴─────────────┴─────────────┘
```

Mono numbers, caps labels, border grid.

**Featured bundles (horizontal scroll or 3-col grid)**

- Bundle cards as product cards — not app store tiles
- Each card: abstract geometric hero (unique per bundle), name, constituent count, runtime pills
- TE-style label: `HARNESS · FULL-STACK WEB DEV · v1.2.0`

**How it works (3 columns, minimal)**

```
01 DISCOVER          02 INSTALL           03 BUILD
Agent searches       One command          Ship your project
via MCP or web         writes your stack
```

Number in accent, title in heading-md, one line description.

**MCP setup snippet**

- Expandable panel, manual aesthetic
- `.cursor/mcp.json` block with syntax highlight
- Copy button

**Footer**

- Minimal: Docs · GitHub · MCP Registry · Publish · Twitter/X
- No mega-footer

---

### 5.2 Catalog / Browse (`/browse`)

**Header**

- Page title: `Catalog` (display-lg)
- Subtitle: `247 resources indexed` (label-sm, tertiary)

**Filter bar (sticky below nav)**

```
[All] [Skills] [MCPs] [Rules] [Bundles]     [Runtime ▾] [Verified ☐]     [search…]
```

- Pills not dropdowns where possible (NuPhy switcher)
- Active pill: accent underline, not filled background

**Grid**

- 3 columns desktop, 2 tablet, 1 mobile
- Gap 16px
- Cards uniform height within row

**Resource card anatomy**

```
┌────────────────────────────────────┐
│ [TYPE BADGE]          [verified ✓] │
│                                    │
│  Resource Name                     │
│  One-line description truncated…   │
│                                    │
│  ★ 1.2k    cursor · claude         │
│  ──────────────────────────────── │
│  npx skills add owner/repo         │
└────────────────────────────────────┘
```

- Border: `border-subtle`, hover → `border-active`
- No thumbnail images for individual resources (type badge is enough)
- Bundle cards: include abstract color block top 80px (unique gradient per bundle, geometric not organic)

**Empty state**

- Mono: `No results for "xyz"`
- Suggestion: `Try broader terms or browse bundles`

---

### 5.3 Bundle Detail (`/bundle/[slug]`)

**Hero — TE product page style (full width)**

```
[label] HARNESS · FULL-STACK WEB DEV

[display-lg] Full-Stack Web Dev

[spec row]
VERSION 1.2.0  ·  PUBLISHER @acme  ·  VERIFIED  ·  847 INSTALLS

[abstract geometric hero — full bleed 400px height]
[unique composition per bundle — circles, grids, lines in accent + mono]
```

**Install panel (sticky sidebar desktop, bottom sheet mobile)**

```
┌─ INSTALL ──────────────────────┐
│ Runtime   [Cursor][Claude][Codex] │
│ Scope     [Project][Global]       │
│                                   │
│ ┌─────────────────────────────┐  │
│ │ npx nebhron install \        │  │
│ │   fullstack-web-dev \       │  │
│ │   --runtime cursor -y       │  │
│ └─────────────────────────────┘  │
│              [Copy] [Install]     │
│                                   │
│ Adds:                             │
│  + 3 skills                       │
│  + 2 MCPs                         │
│  + 1 rule                         │
│  ~ .cursor/mcp.json (merge)       │
└───────────────────────────────────┘
```

**Manifest spec sheet (signature moment #3)**

- Table: `COMPONENT · TYPE · VERSION · SOURCE`
- Expandable rows show install config JSON
- Compatibility matrix: runtime × resource checkmarks

**"What changes" diff preview (signature moment #2)**

```
FILES MODIFIED
  .agents/skills/supabase/     +1 skill
  .agents/skills/vercel/       +1 skill
  .cursor/mcp.json             +2 servers (merge)
  .cursor/rules/nextjs.mdc     +1 rule
  .nebhron/lock.json            created
```

**Constituent resources**

- Linked cards to each resource detail page

**Publisher block**

- Avatar, @handle, verified, link to profile

---

### 5.4 Resource Detail (`/resource/[slug]`)

**Header**

```
[TYPE BADGE · SKILL]

Resource Name
by @publisher · verified · updated 3 days ago

★ 2.4k GitHub stars  ·  312 installs  ·  cursor, claude, codex
```

**Two column layout**

- Left (60%): Description, README excerpt, version history
- Right sticky (40%): Install panel with **CLI / Easy Install tabs** (same as bundle)

**Easy Install mode**

- Numbered checklist parsed from README (Installation / Setup / Getting Started)
- Download ZIP when GitHub repo known
- Copy-to-clipboard agent prompt — no terminal required

**"What your agent sees" block**

- Styled as MCP tool response JSON
- Shows exactly what `get_resource` returns
- Mono block, surface background

---

### 5.5 Publisher Profile (`/publisher/[username]`)

**Portfolio layout (X curator aesthetic)**

```
[avatar — geometric placeholder if none]

@username
Verified publisher · 12 resources · 3 bundles · joined Mar 2026

[bio text]

── PUBLISHED ──────────────────

[grid of their resources and bundles, same card style]
```

- Feel like a designer's portfolio, not a GitHub profile clone
- Optional: "Editor's note" on featured publishers (staff pick quote)

---

### 5.6 My Stash (`/stash`)

**Saved lists (logged in)**

```
MY STASH

[+ New list]

┌─────────────────┐  ┌─────────────────┐
│ Want to try     │  │ Acme prod       │
│ 14 items        │  │ 8 items         │
└─────────────────┘  └─────────────────┘

RECENT INSTALLS
[timeline list with rollback option]
```

- List cards: minimal, name + count + last updated
- Drag-to-reorder optional (v2)

---

### 5.7 Publish Flow (`/publish`)

**3-step wizard, centered, max 480px**

```
Step 1 — Connect GitHub
[GitHub OAuth button — mono icon + label]

Step 2 — Select repository
[repo dropdown after auth]

Step 3 — Preview & publish
[manifest preview]
[resource type detected]
[Publish button]
```

- Progress indicator: `01 ─── 02 ─── 03` dot matrix style
- Success state: resource live + share link

---

## 6. Component Library

| Component | Variants | Notes |
|---|---|---|
| `Button` | primary, ghost, mono | Primary = accent fill; ghost = border only |
| `Badge` | type (skill/mcp/rule/bundle), verified, runtime | Small caps labels |
| `Card` | resource, bundle, list | Border-only elevation |
| `SearchInput` | default, mcp-demo | Mono placeholder |
| `CodeBlock` | cli, json, mcp-response | Copy button top-right |
| `InstallPanel` | resource, bundle | Sticky sidebar pattern |
| `FilterPills` | single, multi | NuPhy switcher slide |
| `SpecTable` | manifest, compatibility | TE manual style |
| `StatBlock` | homepage stats | Mono numbers |
| `PublisherChip` | inline, full | Avatar + @handle |
| `RuntimePill` | cursor, claude, codex, generic | Toggle in install panel |
| `DiffPreview` | file tree | Install preview |
| `EmptyState` | search, stash | Mono message |
| `Nav` | global | Logo + Browse + Bundles + Publish + Stash + Docs |
| `Footer` | minimal | One row links |

---

## 7. Navigation

**Global nav (sticky, blur backdrop)**

```
[NEBHRON logo — wordmark, mono]     Browse  Bundles  Publish  Stash  Docs     [GitHub icon] [theme toggle]
```

- Nav height: 56px
- Background: `bg-base` at 80% opacity + backdrop-blur
- Logo: custom wordmark — all caps mono, letter-spacing 0.15em
- Theme toggle: sun/moon line icon, no label

---

## 8. Signature Moments (must nail these 3)

### Moment 1 — Live MCP search on homepage

User types → results appear as MCP tool output. Proves the product without explanation. **This is the hero.**

### Moment 2 — Install diff preview on bundle page

Shows exact files modified before install. Developer trust. Nothing-style transparency.

### Moment 3 — Bundle spec sheet

TE product manual aesthetic. Manifest as beautiful table, not JSON dump. Makes bundles feel like **hardware kits**.

---

## 9. Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| `< 768px` | Single column; install panel → bottom sheet |
| `768–1024px` | 2-col catalog; sidebar collapses |
| `> 1024px` | Full layout; sticky install panel |

- Touch targets: min 44px
- Mobile nav: hamburger → full-screen overlay, mono links

---

## 10. Dark / Light Mode

- **Default: dark** (Nothing/Nous primary)
- Toggle persists in localStorage
- Light mode: full redesign not just invert — warm paper bg, adjusted borders
- Code blocks: always dark (even in light mode) — terminal aesthetic

---

## 11. Deliverables Checklist

### For Claude Design

- [ ] Homepage (desktop + mobile)
- [ ] Catalog browse page with filters active
- [ ] Bundle detail page with install panel + spec sheet + diff preview
- [ ] Resource detail page
- [ ] Design system page (all tokens, type, components)
- [ ] Publisher profile page
- [ ] Nav component (dark + light)

### For Google Stitch

- [ ] Homepage hero section (interactive search demo priority)
- [ ] Resource card component
- [ ] Bundle card component
- [ ] Install panel component (all states)
- [ ] Code block with copy
- [ ] Filter pill bar
- [ ] Spec table component
- [ ] Mobile bottom sheet install panel

---

## 12. Anti-Patterns (DO NOT)

- Purple gradients, floating orbs, AI brain icons
- Inter as display font
- Rounded pill everything (Lofree radius only where specified)
- Stock illustrations of robots
- "Trusted by 10,000 teams" fake social proof
- App Store-style star ratings prominently
- Hamburger-heavy mobile with hidden search
- Carousels auto-playing
- Testimonial sections
- Pricing tables (free MVP — no pricing yet)
- Chat widget

---

## 13. Reference Links (Mood Board)

| Reference | URL | Study |
|---|---|---|
| Nothing.tech | https://nothing.tech | CMF, typography, product pages |
| Teenage Engineering | https://teenage.engineering | Manual aesthetic, spec sheets, color |
| NuPhy | https://nuphy.com | Studio energy, configurator, community |
| Lofree | https://lofree.co | Tactile UI, retro-modern, pastels |
| Nous Research | https://nousresearch.com | Restraint, type-led, credibility |
| Nothing OS UI | Search Dribbble/Behance | Glyph, dot matrix, spacing |
| TE OP-1 field | Product page | Technical drawing hero style |

---

## 14. Google Stitch Component Prompts

Copy individual prompts below into Google Stitch. Each prompt is self-contained. See also `DESIGN_BRIEF_STITCH.md` for a prompts-only file.

### Global Nav

Design a sticky 56px navigation bar for Nebhron, an agent marketplace. Dark mode default: `#0A0A0A` background at 80% opacity with backdrop blur. Left: NEBHRON wordmark in all-caps monospace, letter-spacing 0.15em. Center-right links: Browse, Bundles, Publish, Stash, Docs — grotesk 15px, secondary text color `#8A8A85`, hover to primary `#F5F5F0`. Far right: GitHub line icon (1.5px stroke) and sun/moon theme toggle. No drop shadow. Border-bottom 1px `#2A2A2A`. Industrial, Nothing.tech meets Teenage Engineering. No purple, no gradients.

### Homepage Hero + MCP Search Demo

Design a full-viewport hero (min 600px) for Nebhron marketplace. Top label in small caps: `AGENT MARKETPLACE · v0.1`. Headline display-xl (72px): "Harness." — two lines, warm white `#F5F5F0`. Subtitle body-lg in `#8A8A85`. Below: monospace code block on `#1C1C1C` surface showing `npx nebhron install fullstack-web-dev`. Two buttons: primary filled `#FF6B35` "Browse catalog", ghost border-only "Add MCP". Centerpiece: live search demo — label `MCP · search(query="…")` above a search input with mono placeholder `search skills, mcps, bundles…`. Show 3 animated result rows below (type badge, name, verified check, install hint) styled as MCP tool JSON output. Dot-matrix abstract decoration bottom-right at 20% opacity. Dark bg `#0A0A0A`, subtle 12px grid at 2% opacity. Teenage Engineering catalog meets Nothing.tech.

### Stat Block

Design a horizontal 4-column stats strip for Nebhron homepage. Nothing spec-sheet style: bordered grid cells, no card shadows. Large mono numbers (JetBrains Mono, 48px): 247, 89, 12, 5. Small caps labels below: RESOURCES, MCPs, BUNDLES, VERIFIED in 11px tertiary `#5A5A55`. Borders `#2A2A2A`. Background transparent on `#0A0A0A`. Industrial, precise.

### Resource Card

Design a catalog card for individual agent resources (skills, MCPs, rules). 12px radius, 1px border `#2A2A2A`, bg `#141414`, no shadow. Top row: type badge (small caps, category color at 15% bg opacity) left, verified checkmark right in `#00C896`. Title heading-md `#F5F5F0`. One-line description truncated, secondary color. Meta row: star count + runtime pills (cursor, claude). Bottom divider then mono install command `npx skills add owner/repo` in 14px. Hover: border shifts to `#3A3A3A`, 1px lift. 16px internal padding. Gallery grid item, not app store tile.

### Bundle Card

Design a product-style bundle card for Nebhron. Top 80px: abstract geometric hero block — circles, grid lines, accent `#FF6B35` + monochrome, unique per bundle (not organic gradients). Below: TE label `HARNESS · FULL-STACK WEB DEV · v1.2.0` in 11px caps. Bundle name 24px. Description one line. Footer: `3 skills · 2 MCPs · 1 rule` + runtime pills. 12px radius, border-only elevation. Feels like Teenage Engineering product card, not SaaS.

### Filter Pill Bar

Design a sticky filter bar for Nebhron catalog. Horizontal pills: All, Skills, MCPs, Rules, Bundles. NuPhy switcher style: active state = accent underline `#FF6B35`, not filled background. Inactive: tertiary text, transparent bg. Right side: Runtime dropdown, Verified checkbox, search input with mono placeholder. Bar bg `#0A0A0A` 80% + blur, bottom border `#2A2A2A`. Pill slide animation on switch (250ms spring). 48px height.

### Search Input (MCP Demo)

Design a search input for Nebhron MCP live demo. Full width max 640px centered. Surface bg `#1C1C1C`, 8px radius, 1px border `#2A2A2A`. Monospace placeholder `search skills, mcps, bundles…` in `#5A5A55`. Label above in 11px caps: `MCP · search(query="react")`. Focus: border `#3A3A3A`, no glow ring. Optional search icon line-style 20px. Dark mode terminal aesthetic.

### Code Block with Copy

Design a code block component for Nebhron. Always dark (`#1C1C1C` bg) even in light mode. Variants: CLI (mono green-tinted text), JSON (syntax highlighted), MCP response. 8px radius, inset 1px border `#2A2A2A`. JetBrains Mono 14px. Copy button top-right: small ghost button, on click shows "Copied" + checkmark for 200ms. Example content: `.cursor/mcp.json` with nebhron MCP server config. Nothing-style raw honesty — show the machinery.

### Install Panel (Desktop Sidebar)

Design a sticky install panel for Nebhron bundle page. Width 320px, bg `#141414`, border `#2A2A2A`, 12px radius. Header: INSTALL in 11px caps. Runtime toggles: Cursor, Claude, Codex as pill toggles — selected gets accent `#FF6B35` underline. Scope: Project / Global radio. Code block with multi-line `npx nebhron install fullstack-web-dev --runtime cursor -y`. Copy + Install buttons below. "Adds:" list with `+ 3 skills`, `+ 2 MCPs`, `~ .cursor/mcp.json (merge)`. TE manual sidebar aesthetic. No shadows.

### Install Panel (Mobile Bottom Sheet)

Design a mobile bottom sheet install panel for Nebhron. Slides up from bottom, covers lower 60% viewport. Drag handle top center. Same content as desktop install panel: runtime pills, scope, CLI command, copy/install buttons, adds list. Backdrop overlay `rgba(0,0,0,0.6)`. Sheet bg `#141414`, top radius 16px. Touch targets min 44px. Sticky "Install" CTA pinned to sheet bottom.

### Spec Table (Bundle Manifest)

Design a Teenage Engineering manual-style spec table for Nebhron bundle manifest. Columns: COMPONENT, TYPE, VERSION, SOURCE — 11px small caps headers in tertiary. Rows: resource name, type badge, semver, GitHub URL mono. Expandable rows reveal install config JSON in nested code block. Alternate row bg `#141414` / transparent. 1px borders `#2A2A2A`. Below table: compatibility matrix grid (runtime × resource checkmarks). Industrial technical drawing feel.

### Diff Preview (Files Modified)

Design a "What changes" file diff preview for Nebhron install. Header: FILES MODIFIED in caps. Tree list monospace: `.agents/skills/supabase/` → `+1 skill`, `.cursor/mcp.json` → `+2 servers (merge)`, `.nebhron/lock.json` → `created`. Use `+` prefix in accent `#FF6B35`, paths in primary, annotations in secondary. Surface bg `#1C1C1C`, 8px radius. Nothing-style transparency — show exact files before install.

### Button

Design button component for Nebhron. Three variants: Primary — filled `#FF6B35`, white text, 8px radius, no shadow. Ghost — 1px border `#2A2A2A`, transparent bg, primary text. Mono — monospace font, surface bg, for CLI-adjacent actions. Height 40px desktop, 44px mobile. Hover: primary darkens 10%, ghost border → `#3A3A3A`. Active: 1px depress (Lofree tactile). No pill shape unless specified.

### Badge

Design badge component for Nebhron. Variants: type badges (SKILL, MCP, RULE, BUNDLE, HOOK) with category colors at 15% opacity background; verified badge (checkmark circle, `#00C896`); runtime pills (cursor, claude, codex). All 11px small caps, letter-spacing 0.08em, full radius 999px for pills, 4px radius for type badges. No shields, no illustrative icons.

### Runtime Pill Toggle

Design runtime selector pills for Nebhron install panel. Options: Cursor, Claude, Codex, Generic. Unselected: border `#2A2A2A`, tertiary text. Selected: accent underline `#FF6B35`, primary text, no fill. NuPhy configurator switcher feel. Horizontal row, 8px gap, 32px height, min 44px touch on mobile.

### Publisher Chip

Design publisher attribution chip. Inline variant: 24px geometric avatar placeholder + `@acme` mono + optional verified dot. Full variant: 48px avatar, name, resource count, link chevron. Portfolio aesthetic, not GitHub clone. Border-none, sits on elevated card bg.

### Empty State

Design empty state for Nebhron search. Centered mono message: `No results for "xyz"` in `#8A8A85`. Secondary suggestion: `Try broader terms or browse bundles` with ghost link. No illustration. Minimal, Nous Research restraint.

### Footer

Design minimal one-row footer for Nebhron. Links: Docs, GitHub, MCP Registry, Publish, Twitter/X — 15px secondary color, 32px gap. No mega-footer, no newsletter, no columns. Top border `#2A2A2A`. Centered or left-aligned under 1200px container.

### Publish Wizard Step Indicator

Design 3-step publish progress for Nebhron. Dot-matrix style: `01 ─── 02 ─── 03`. Active step in accent `#FF6B35`, completed in primary, upcoming in tertiary. Centered above 480px max-width form. Teenage Engineering precision.

### How It Works (3-Column)

Design a 3-column "How it works" section. Columns: 01 DISCOVER, 02 INSTALL, 03 BUILD. Large accent numbers, heading-md titles, one-line body descriptions. No icons. Generous 80px section padding. Grid-aligned to 12-column layout at 2% opacity.

---

*End of design brief. Stitch-only prompts also available in `DESIGN_BRIEF_STITCH.md`.*
