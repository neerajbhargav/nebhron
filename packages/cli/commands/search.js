import { search as catalogSearch } from "@nebhron/catalog";

export async function searchMarketplace(query) {
  const results = catalogSearch(query || "", { limit: 50 });

  if (results.length === 0) {
    console.log(`No results for "${query}"`);
    return;
  }

  console.log(`Found ${results.length} result(s) for "${query || "*"}":\n`);
  for (const r of results) {
    const type = r.type ?? r.kind;
    console.log(`  [${type}] ${r.slug}`);
    console.log(`    ${r.name} - ${r.description}\n`);
  }
}
