import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

export type AsciiBackgroundId =
  | "hero-field"
  | "grid-scan"
  | "wave-signal"
  | "hex-mesh";

export type AsciiBackgroundMeta = {
  id: AsciiBackgroundId;
  file: string;
  label: string;
  /** Placement hint for CSS module variants */
  placement: "hero" | "section" | "footer";
  opacity: number;
  /** Inspiration note · e.g. X landing-page research */
  source?: string;
};

/** Curated ASCII backgrounds · files live in public/backgrounds/ */
export const ASCII_BACKGROUNDS: AsciiBackgroundMeta[] = [
  {
    id: "hero-field",
    file: "hero-field.txt",
    label: "Terrain field",
    placement: "hero",
    opacity: 0.14,
    source: "Nothing-style terrain gradient (inline v0 → public/backgrounds)",
  },
  {
    id: "grid-scan",
    file: "grid-scan.txt",
    label: "Grid scan",
    placement: "section",
    opacity: 0.08,
    source: "TE ruler / spec-sheet grid aesthetic",
  },
  {
    id: "wave-signal",
    file: "wave-signal.txt",
    label: "Signal waves",
    placement: "section",
    opacity: 0.1,
    source: "Oscilloscope / signal motif",
  },
  {
    id: "hex-mesh",
    file: "hex-mesh.txt",
    label: "Hex mesh",
    placement: "footer",
    opacity: 0.07,
    source: "Low-opacity honeycomb (DESIGN_BRIEF.md)",
  },
];

function backgroundsDir() {
  return join(process.cwd(), "public/backgrounds");
}

export function listAsciiBackgroundFiles(): string[] {
  const dir = backgroundsDir();
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith(".txt"));
}

export function loadAsciiBackground(id: AsciiBackgroundId): string {
  const meta = ASCII_BACKGROUNDS.find((b) => b.id === id);
  if (!meta) return "";
  const path = join(backgroundsDir(), meta.file);
  if (!existsSync(path)) return "";
  return readFileSync(path, "utf-8").trimEnd();
}

export function getAsciiBackgroundMeta(id: AsciiBackgroundId): AsciiBackgroundMeta | undefined {
  return ASCII_BACKGROUNDS.find((b) => b.id === id);
}
