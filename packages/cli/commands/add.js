import {
  loadStash,
  saveStash,
  parseRepoUrl,
  extractGithubFromHtml,
} from "../lib/stash-store.js";

export async function addResource(url, options = {}) {
  if (!url) {
    throw new Error("URL required. Example: nebhron add https://github.com/supabase/agent-skills");
  }

  let targetUrl = url;

  // Stub X/Twitter URL extraction
  if (/twitter\.com|x\.com/i.test(url)) {
    console.log("Fetching X/Twitter page for GitHub links (stub)...");
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "nebhron-cli/0.1" },
      });
      const html = await res.text();
      const ghLinks = extractGithubFromHtml(html);
      if (ghLinks.length > 0) {
        targetUrl = ghLinks[0];
        console.log(`Found GitHub link: ${targetUrl}`);
      } else {
        console.log("No GitHub links found on page. Stashing original URL.");
      }
    } catch {
      console.log("Could not fetch page. Stashing URL as-is.");
    }
  }

  const parsed = parseRepoUrl(targetUrl);
  const stash = loadStash();

  const existing = stash.items.find(
    (item) => item.url === parsed.url || (parsed.owner && item.owner === parsed.owner && item.repo === parsed.repo),
  );
  if (existing) {
    console.log(`Already stashed: ${existing.url}`);
    printInstallCommand(existing);
    return;
  }

  const item = {
    url: parsed.url,
    owner: parsed.owner,
    repo: parsed.repo,
    source: parsed.source,
    addedAt: new Date().toISOString(),
    note: options.note ?? null,
  };

  stash.items.push(item);
  saveStash(stash);

  console.log(`✓ Stashed: ${parsed.url}`);
  if (parsed.owner && parsed.repo) {
    printInstallCommand(item);
  } else {
    console.log(`\nNo GitHub repo detected. URL saved to .nebhron/stash.json`);
  }
}

function printInstallCommand(item) {
  if (item.owner && item.repo) {
    console.log(`\nInstall with:`);
    console.log(`  npx skills add ${item.owner}/${item.repo}`);
  }
}
