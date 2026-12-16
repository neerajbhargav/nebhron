import { marked } from "marked";

export type ContentSegment =
  | { type: "html"; content: string }
  | { type: "prompt"; content: string };

const PROMPT_BLOCK_RE = /```prompt\n([\s\S]*?)```/g;

marked.setOptions({
  gfm: true,
  breaks: false,
});

export function parseArticleBody(body: string): ContentSegment[] {
  const segments: ContentSegment[] = [];
  let lastIndex = 0;

  for (const match of body.matchAll(PROMPT_BLOCK_RE)) {
    const index = match.index ?? 0;

    if (index > lastIndex) {
      const md = body.slice(lastIndex, index).trim();
      if (md) {
        segments.push({ type: "html", content: marked.parse(md) as string });
      }
    }

    segments.push({ type: "prompt", content: match[1].trim() });
    lastIndex = index + match[0].length;
  }

  const remaining = body.slice(lastIndex).trim();
  if (remaining) {
    segments.push({ type: "html", content: marked.parse(remaining) as string });
  }

  return segments;
}
