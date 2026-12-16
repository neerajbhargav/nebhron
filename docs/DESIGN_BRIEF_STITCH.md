# Nebhron — Google Stitch Component Prompts

Copy one block at a time into Google Stitch. Dark mode default. Accent: `#FF6B35`. No purple gradients, no AI slop.

**Creative direction:** Design Nebhron as if Teenage Engineering made a catalog for AI agent tooling. Nothing.tech monochrome confidence. Typography carries the design. One accent color. Grid visible beneath the surface.

---

## Global Nav

```
Design a sticky 56px navigation bar for Nebhron, an agent marketplace. Dark mode default: #0A0A0A background at 80% opacity with backdrop blur. Left: NEBHRON wordmark in all-caps monospace, letter-spacing 0.15em. Center-right links: Browse, Bundles, Publish, Stash, Docs — grotesk 15px, secondary text color #8A8A85, hover to primary #F5F5F0. Far right: GitHub line icon (1.5px stroke) and sun/moon theme toggle. No drop shadow. Border-bottom 1px #2A2A2A. Industrial, Nothing.tech meets Teenage Engineering. No purple, no gradients.
```

---

## Homepage Hero + MCP Search Demo

```
Design a full-viewport hero (min 600px) for Nebhron marketplace. Top label in small caps: AGENT MARKETPLACE · v0.1. Headline display-xl (72px): "Harness." — two lines, warm white #F5F5F0. Subtitle body-lg in #8A8A85. Below: monospace code block on #1C1C1C surface showing npx nebhron install fullstack-web-dev. Two buttons: primary filled #FF6B35 "Browse catalog", ghost border-only "Add MCP". Centerpiece: live search demo — label MCP · search(query="…") above a search input with mono placeholder search skills, mcps, bundles…. Show 3 animated result rows below (type badge, name, verified check, install hint) styled as MCP tool JSON output. Dot-matrix abstract decoration bottom-right at 20% opacity. Dark bg #0A0A0A, subtle 12px grid at 2% opacity. Teenage Engineering catalog meets Nothing.tech.
```

---

## Stat Block

```
Design a horizontal 4-column stats strip for Nebhron homepage. Nothing spec-sheet style: bordered grid cells, no card shadows. Large mono numbers (JetBrains Mono, 48px): 247, 89, 12, 5. Small caps labels below: RESOURCES, MCPs, BUNDLES, VERIFIED in 11px tertiary #5A5A55. Borders #2A2A2A. Background transparent on #0A0A0A. Industrial, precise.
```

---

## Resource Card

```
Design a catalog card for individual agent resources (skills, MCPs, rules). 12px radius, 1px border #2A2A2A, bg #141414, no shadow. Top row: type badge (small caps, category color at 15% bg opacity) left, verified checkmark right in #00C896. Title heading-md #F5F5F0. One-line description truncated, secondary color. Meta row: star count + runtime pills (cursor, claude). Bottom divider then mono install command npx skills add owner/repo in 14px. Hover: border shifts to #3A3A3A, 1px lift. 16px internal padding. Gallery grid item, not app store tile.
```

---

## Bundle Card

```
Design a product-style bundle card for Nebhron. Top 80px: abstract geometric hero block — circles, grid lines, accent #FF6B35 + monochrome, unique per bundle (not organic gradients). Below: TE label HARNESS · FULL-STACK WEB DEV · v1.2.0 in 11px caps. Bundle name 24px. Description one line. Footer: 3 skills · 2 MCPs · 1 rule + runtime pills. 12px radius, border-only elevation. Feels like Teenage Engineering product card, not SaaS.
```

---

## Filter Pill Bar

```
Design a sticky filter bar for Nebhron catalog. Horizontal pills: All, Skills, MCPs, Rules, Bundles. NuPhy switcher style: active state = accent underline #FF6B35, not filled background. Inactive: tertiary text, transparent bg. Right side: Runtime dropdown, Verified checkbox, search input with mono placeholder. Bar bg #0A0A0A 80% + blur, bottom border #2A2A2A. Pill slide animation on switch (250ms spring). 48px height.
```

---

## Search Input (MCP Demo)

```
Design a search input for Nebhron MCP live demo. Full width max 640px centered. Surface bg #1C1C1C, 8px radius, 1px border #2A2A2A. Monospace placeholder search skills, mcps, bundles… in #5A5A55. Label above in 11px caps: MCP · search(query="react"). Focus: border #3A3A3A, no glow ring. Optional search icon line-style 20px. Dark mode terminal aesthetic.
```

---

## Code Block with Copy

```
Design a code block component for Nebhron. Always dark (#1C1C1C bg) even in light mode. Variants: CLI (mono green-tinted text), JSON (syntax highlighted), MCP response. 8px radius, inset 1px border #2A2A2A. JetBrains Mono 14px. Copy button top-right: small ghost button, on click shows "Copied" + checkmark for 200ms. Example content: .cursor/mcp.json with nebhron MCP server config. Nothing-style raw honesty — show the machinery.
```

---

## Install Panel (Desktop Sidebar)

```
Design a sticky install panel for Nebhron bundle page. Width 320px, bg #141414, border #2A2A2A, 12px radius. Header: INSTALL in 11px caps with tab switcher: CLI | Easy install. "I'm not technical" pill toggle. Runtime toggles: Cursor, Claude, Codex as pill toggles — selected gets accent #FF6B35 underline. CLI tab: code block npx nebhron install fullstack-web-dev --runtime cursor. Easy install tab: numbered checklist (Download → Open Cursor → Paste prompt → Verify), Download ZIP button, copy-to-clipboard prompt preview. "What you'll get:" list with + 3 skills, + 2 MCPs, ~ .cursor/mcp.json (merge). TE manual sidebar aesthetic. No shadows.
```

---

## Easy Install Checklist

```
Design an Easy Install checklist for Nebhron non-technical users. Vertical numbered steps with checkboxes, plain English (no monospace except copy block). Step final: "Paste this to your agent" with pre-filled prompt in surface #1C1C1C block + Copy to clipboard button. Optional README excerpt below in secondary text. Download ZIP as accent-outlined button. Mobile-friendly 44px tap targets. Warm, approachable — NuPhy energy without losing industrial grid.
```

---

## Install Panel (Mobile Bottom Sheet)

```
Design a mobile bottom sheet install panel for Nebhron. Slides up from bottom, covers lower 60% viewport. Drag handle top center. Same content as desktop install panel: runtime pills, scope, CLI command, copy/install buttons, adds list. Backdrop overlay rgba(0,0,0,0.6). Sheet bg #141414, top radius 16px. Touch targets min 44px. Sticky "Install" CTA pinned to sheet bottom.
```

---

## Spec Table (Bundle Manifest)

```
Design a Teenage Engineering manual-style spec table for Nebhron bundle manifest. Columns: COMPONENT, TYPE, VERSION, SOURCE — 11px small caps headers in tertiary. Rows: resource name, type badge, semver, GitHub URL mono. Expandable rows reveal install config JSON in nested code block. Alternate row bg #141414 / transparent. 1px borders #2A2A2A. Below table: compatibility matrix grid (runtime × resource checkmarks). Industrial technical drawing feel.
```

---

## Diff Preview (Files Modified)

```
Design a "What changes" file diff preview for Nebhron install. Header: FILES MODIFIED in caps. Tree list monospace: .agents/skills/supabase/ → +1 skill, .cursor/mcp.json → +2 servers (merge), .nebhron/lock.json → created. Use + prefix in accent #FF6B35, paths in primary, annotations in secondary. Surface bg #1C1C1C, 8px radius. Nothing-style transparency — show exact files before install.
```

---

## Button

```
Design button component for Nebhron. Three variants: Primary — filled #FF6B35, white text, 8px radius, no shadow. Ghost — 1px border #2A2A2A, transparent bg, primary text. Mono — monospace font, surface bg, for CLI-adjacent actions. Height 40px desktop, 44px mobile. Hover: primary darkens 10%, ghost border → #3A3A3A. Active: 1px depress (Lofree tactile). No pill shape unless specified.
```

---

## Badge

```
Design badge component for Nebhron. Variants: type badges (SKILL, MCP, RULE, BUNDLE, HOOK) with category colors at 15% opacity background; verified badge (checkmark circle, #00C896); runtime pills (cursor, claude, codex). All 11px small caps, letter-spacing 0.08em, full radius 999px for pills, 4px radius for type badges. No shields, no illustrative icons.
```

---

## Runtime Pill Toggle

```
Design runtime selector pills for Nebhron install panel. Options: Cursor, Claude, Codex, Generic. Unselected: border #2A2A2A, tertiary text. Selected: accent underline #FF6B35, primary text, no fill. NuPhy configurator switcher feel. Horizontal row, 8px gap, 32px height, min 44px touch on mobile.
```

---

## Publisher Chip

```
Design publisher attribution chip. Inline variant: 24px geometric avatar placeholder + @acme mono + optional verified dot. Full variant: 48px avatar, name, resource count, link chevron. Portfolio aesthetic, not GitHub clone. Border-none, sits on elevated card bg.
```

---

## Empty State

```
Design empty state for Nebhron search. Centered mono message: No results for "xyz" in #8A8A85. Secondary suggestion: Try broader terms or browse bundles with ghost link. No illustration. Minimal, Nous Research restraint.
```

---

## Footer

```
Design minimal one-row footer for Nebhron. Links: Docs, GitHub, MCP Registry, Publish, Twitter/X — 15px secondary color, 32px gap. No mega-footer, no newsletter, no columns. Top border #2A2A2A. Centered or left-aligned under 1200px container.
```

---

## Publish Wizard Step Indicator

```
Design 3-step publish progress for Nebhron. Dot-matrix style: 01 ─── 02 ─── 03. Active step in accent #FF6B35, completed in primary, upcoming in tertiary. Centered above 480px max-width form. Teenage Engineering precision.
```

---

## How It Works (3-Column)

```
Design a 3-column "How it works" section. Columns: 01 DISCOVER, 02 INSTALL, 03 BUILD. Large accent numbers, heading-md titles, one-line body descriptions. No icons. Generous 80px section padding. Grid-aligned to 12-column layout at 2% opacity.
```

---

*Full design brief with page specs, tokens, and wireframes: `DESIGN_BRIEF.md`*
