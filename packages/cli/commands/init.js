import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { recommendBundles } from "../lib/stack-detect.js";
import { installBundle } from "./install.js";

export async function initProject(options = {}) {
  const cwd = process.cwd();
  const yes =
    options.yes ?? (process.argv.includes("-y") || process.argv.includes("--yes"));

  console.log("nebhron init - scanning project for stack signals\n");

  const { signals, recommendations } = recommendBundles(cwd);

  if (signals.length === 0) {
    console.log("No stack signals detected in current directory.");
  } else {
    console.log(`Detected signals: ${signals.join(", ")}\n`);
  }

  if (recommendations.length === 0) {
    console.log("No bundle recommendations available. Run `nebhron search` to explore.");
    return;
  }

  console.log("Recommended bundles:\n");
  recommendations.forEach((rec, i) => {
    console.log(`  ${i + 1}. ${rec.name} (${rec.slug})`);
    console.log(`     ${rec.reason}`);
    console.log(`     ${rec.resourceCount} resources - ${rec.description}\n`);
  });

  let chosen = recommendations[0];

  if (!yes && recommendations.length > 1) {
    const rl = readline.createInterface({ input, output });
    try {
      const answer = await rl.question(
        `Install bundle [1-${recommendations.length}] or Enter for #1 (n to skip): `,
      );
      if (answer.toLowerCase() === "n" || answer.toLowerCase() === "no") {
        console.log("\nSkipped install. Run when ready:");
        console.log(`  npx nebhron install ${chosen.slug} --apply`);
        return;
      }
      const idx = parseInt(answer, 10);
      if (!isNaN(idx) && idx >= 1 && idx <= recommendations.length) {
        chosen = recommendations[idx - 1];
      }
    } finally {
      rl.close();
    }
  }

  console.log(`\nInstalling "${chosen.slug}"...\n`);
  return installBundle(chosen.slug, {
    apply: options.apply ?? process.argv.includes("--apply"),
  });
}
