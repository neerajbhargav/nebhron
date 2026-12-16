import { NextResponse } from "next/server";
import { getUpdates } from "@/lib/ai-updates";

export const dynamic = "force-dynamic";
export const revalidate = 3600;

export async function GET() {
  const data = await getUpdates({ allowFetch: true });

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600",
    },
  });
}
