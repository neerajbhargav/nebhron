import { BrowseClient } from "@/components/BrowseClient";
import { buildBrowseItems } from "@/lib/catalog";

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; runtime?: string; q?: string }>;
}) {
  const params = await searchParams;
  const items = buildBrowseItems();

  return (
    <main className="mx-auto max-w-[1100px] px-5 py-16 lg:px-8 lg:py-24">
      <h1 className="text-3xl font-medium tracking-tight text-ink md:text-4xl">Catalog</h1>
      <p className="mt-2 font-mono text-[11px] text-ink-faint">
        {items.length} resources indexed
      </p>
      <div className="mt-12">
        <BrowseClient
          items={items}
          initialType={params.type ?? "all"}
          initialRuntime={params.runtime ?? "all"}
          initialQuery={params.q ?? ""}
        />
      </div>
    </main>
  );
}
