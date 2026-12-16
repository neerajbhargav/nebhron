# ASCII backgrounds

Nebhron landing pages use **curated ASCII art** from `apps/web/public/backgrounds/` — not inline strings in components.

## Current files

| File | Used on | Opacity | Aesthetic |
|------|---------|---------|-----------|
| `hero-field.txt` | Homepage hero | ~14% | Nothing-style terrain gradient |
| `grid-scan.txt` | How-it-works section | ~8% | Teenage Engineering ruler grid |
| `wave-signal.txt` | MCP setup block | ~10% | Oscilloscope / signal lines |
| `hex-mesh.txt` | Available for footer/sections | ~7% | Honeycomb mesh (DESIGN_BRIEF) |

## How it works

- **Loader:** `apps/web/src/lib/ascii-backgrounds.ts` — reads `.txt` files at build time
- **Component:** `apps/web/src/components/AsciiBackground.tsx` — `<pre>` with placement CSS per id
- **Homepage:** `apps/web/src/app/page.tsx` wires hero + section backgrounds

Terminal block logo (`NEBHRON` banner art) stays in `Terminal.tsx` — that's UI chrome, not a page background.

## Adding a new background

1. Add `public/backgrounds/your-name.txt` (monospace-safe, keep under ~40 lines)
2. Register in `ASCII_BACKGROUNDS` in `ascii-backgrounds.ts` with id, placement, opacity
3. Add CSS variant in `ascii-background.module.css` if placement differs
4. Use `<AsciiBackground id="..." art={loadAsciiBackground("...")} />` on the target page

## X / Twitter research workflow (manual curation — not automated)

**Status: NOT automated in the app.** Nebhron does not browse X at runtime.

For MVP, ASCII inspiration is **curated offline**:

1. Search X for landing-page ASCII art (e.g. `#asciiart`, `terminal landing page`, Nothing/TE aesthetic accounts)
2. Use browser automation or manual save to collect candidates
3. Simplify to monochrome `.txt` (remove color ANSI), test at 8–14% opacity on `#0A0A0A`
4. Drop approved files into `public/backgrounds/` and register in `ascii-backgrounds.ts`

Future (optional): CLI `nebhron add --from-x <url>` stub exists in `packages/cli/commands/add.js` for GitHub link extraction from X posts — not wired to background ingestion yet.

## Design constraints

- Dark base `#0A0A0A`, accent `#FF6B35` at low opacity
- No motion on ASCII layers (static only)
- `aria-hidden="true"` — decorative only
- Hide heavy backgrounds on mobile (`max-width: 768px`) where they clutter
