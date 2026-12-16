import { NextResponse } from "next/server";
import { loadCatalog, getBundle } from "@/lib/catalog";

export const dynamic = "force-dynamic";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function badgeSvg(label: string, value: string) {
  const charW = 7.2;
  const pad = 10;
  const labelW = Math.ceil(label.length * charW) + pad * 2;
  const valueW = Math.ceil(value.length * charW) + pad * 2;
  const w = labelW + valueW;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="24" role="img" aria-label="${esc(label)}: ${esc(value)}">
  <rect width="${labelW}" height="24" rx="4" fill="#0a0a0a"/>
  <rect x="${labelW - 4}" width="4" height="24" fill="#0a0a0a"/>
  <rect x="${labelW}" width="${valueW - 4}" height="24" fill="#141414"/>
  <rect x="${w - 4}" width="4" height="24" rx="4" fill="#141414"/>
  <rect x="${w - 8}" width="8" height="24" rx="4" fill="#141414"/>
  <rect width="${w}" height="24" rx="4" fill="none" stroke="#2a2a2a"/>
  <text x="${labelW / 2}" y="16" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="11" fill="#ff6b35" letter-spacing="1">${esc(label)}</text>
  <text x="${labelW + (valueW - 4) / 2}" y="16" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="11" fill="#f5f5f0">${esc(value)}</text>
</svg>`;
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const bundle = getBundle(slug);
  const resource = loadCatalog().resources.find((r) => r.slug === slug);

  if (!bundle && !resource) {
    return new NextResponse(badgeSvg("nebhron", "not indexed"), {
      status: 404,
      headers: { "Content-Type": "image/svg+xml" },
    });
  }

  const value = bundle
    ? `install ${slug}`
    : `${resource!.type} · on nebhron`;

  return new NextResponse(badgeSvg("nebhron", value), {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
