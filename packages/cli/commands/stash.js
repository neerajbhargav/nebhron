import { loadStash, saveStash } from "../lib/stash-store.js";

export async function stashCommand(args = []) {
  const [sub, ...rest] = args;
  const stash = loadStash();

  if (!sub || sub === "list") {
    if (stash.items.length === 0) {
      console.log("Stash is empty. Add resources with:");
      console.log("  nebhron add https://github.com/owner/repo");
      return;
    }
    console.log(`Stash (${stash.items.length} item(s)):\n`);
    stash.items.forEach((item, i) => {
      const label = item.owner && item.repo ? `${item.owner}/${item.repo}` : item.url;
      console.log(`  ${i + 1}. ${label}`);
      console.log(`     ${item.url}`);
      if (item.addedAt) console.log(`     added ${item.addedAt.slice(0, 10)}`);
      if (item.owner && item.repo) {
        console.log(`     install: npx skills add ${item.owner}/${item.repo}`);
      }
      console.log();
    });
    return;
  }

  if (sub === "add") {
    const url = rest.join(" ");
    if (!url) throw new Error("URL required. Example: nebhron stash add owner/repo");
    const { addResource } = await import("./add.js");
    await addResource(url);
    return;
  }

  if (sub === "remove" || sub === "rm") {
    const target = rest.join(" ");
    if (!target) throw new Error("Index or URL required. Example: nebhron stash remove 1");

    const idx = parseInt(target, 10);
    if (!isNaN(idx) && idx >= 1 && idx <= stash.items.length) {
      const removed = stash.items.splice(idx - 1, 1)[0];
      saveStash(stash);
      console.log(`✓ Removed: ${removed.url}`);
      return;
    }

    const before = stash.items.length;
    stash.items = stash.items.filter(
      (item) =>
        !item.url.includes(target) &&
        !(item.owner && item.repo && `${item.owner}/${item.repo}`.includes(target)),
    );
    if (stash.items.length < before) {
      saveStash(stash);
      console.log(`✓ Removed matching: ${target}`);
    } else {
      console.log(`No stash item matching: ${target}`);
    }
    return;
  }

  throw new Error(`Unknown stash subcommand: ${sub}. Use: list, add, remove`);
}
