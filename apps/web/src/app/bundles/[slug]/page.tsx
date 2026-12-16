import Link from "next/link";
import { notFound } from "next/navigation";
import { InstallPanel } from "@/components/InstallPanel";
import { PageWithBackground } from "@/components/PageBackground";
import { getBundle, loadBundles } from "@/lib/catalog";
import { githubZipUrl } from "@/lib/github";
import styles from "./bundle.module.css";

export function generateStaticParams() {
  return loadBundles().map((b) => ({ slug: b.slug }));
}

function bundleSummary(resources: { type: string; name: string }[]) {
  const skills = resources.filter((r) => r.type === "skill");
  const mcps = resources.filter((r) => r.type === "mcp");
  const rules = resources.filter((r) => r.type === "rule");
  const parts: string[] = [];
  if (skills.length) parts.push(`${skills.length} skill${skills.length !== 1 ? "s" : ""}`);
  if (mcps.length) parts.push(`${mcps.length} MCP server${mcps.length !== 1 ? "s" : ""}`);
  if (rules.length) parts.push(`${rules.length} rule${rules.length !== 1 ? "s" : ""}`);
  return parts.join(", ");
}

export default async function BundlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bundle = getBundle(slug);

  if (!bundle) {
    notFound();
  }

  const skillCount = bundle.resources.filter((r) => r.type === "skill").length;
  const mcpCount = bundle.resources.filter((r) => r.type === "mcp").length;
  const ruleCount = bundle.resources.filter((r) => r.type === "rule").length;
  const summary = bundleSummary(bundle.resources);
  const nebhronZip = githubZipUrl("neerajbhargav", "nebhron");

  const bundlePrompt = `Install the Nebhron harness "${bundle.name}" in this project.\nRun: npx nebhron install ${bundle.slug} --apply\nThen verify with: npx nebhron doctor`;

  return (
    <main className={styles.bundle}>
      <PageWithBackground page="bundle">
      <Link href="/browse?type=bundle" className={styles.back}>
        ← All bundles
      </Link>

      <div className={styles.layout}>
        <div className={styles.content}>
          <div className={styles.heroBlock} />
          <h1 className={styles.title}>{bundle.name}</h1>
          <p className={styles.description}>{bundle.description}</p>

          <div className={styles.metaRow}>
            <span>v{bundle.version}</span>
            <span>@{bundle.publisher}</span>
            <span>Verified</span>
            <span>{bundle.resources.length} resources</span>
          </div>

          <div className={styles.tags}>
            {bundle.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>

          <section className={styles.section}>
            <h2>What you&apos;ll get</h2>
            <p className={styles.plainSummary}>
              This harness adds {summary || "curated agent tooling"} to your project,
              installed and locked via Nebhron. No hunting GitHub links one by one.
            </p>
            <ul className={styles.getList}>
              {bundle.resources.map((r) => (
                <li key={r.ref}>
                  <strong>{r.name}</strong> · {r.description}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Files modified</h2>
            <div className={styles.diff}>
              {skillCount > 0 && (
                <p>
                  <span className={styles.plus}>+</span> .agents/skills/ · {skillCount} skill
                  {skillCount !== 1 ? "s" : ""}
                </p>
              )}
              {mcpCount > 0 && (
                <p>
                  <span className={styles.plus}>+</span> .cursor/mcp.json · {mcpCount} server
                  {mcpCount !== 1 ? "s" : ""} (merge)
                </p>
              )}
              {ruleCount > 0 && (
                <p>
                  <span className={styles.plus}>+</span> .cursor/rules/ · {ruleCount} rule
                  {ruleCount !== 1 ? "s" : ""}
                </p>
              )}
              <p>
                <span className={styles.plus}>+</span> .nebhron/lock.json · created
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2>Manifest spec</h2>
            <table className={styles.specTable}>
              <thead>
                <tr>
                  <th>Component</th>
                  <th>Type</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {bundle.resources.map((r) => (
                  <tr key={r.ref}>
                    <td>
                      <Link href={`/resource/${r.ref}`}>{r.name}</Link>
                    </td>
                    <td>
                      <span className={styles.typeBadge}>{r.type}</span>
                    </td>
                    <td className={styles.mono}>
                      {r.install?.type === "command"
                        ? r.install.value
                        : r.install?.hint ?? r.ref}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className={styles.section}>
            <h2>Resources</h2>
            <ul className={styles.resourceList}>
              {bundle.resources.map((r) => (
                <li key={r.ref} className={styles.resource}>
                  <div className={styles.resourceHeader}>
                    <Link href={`/resource/${r.ref}`} className={styles.resourceName}>
                      {r.name}
                    </Link>
                    <span className={styles.resourceType}>{r.type}</span>
                  </div>
                  <p className={styles.resourceDesc}>{r.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <Link href={`/setup/${bundle.slug}`} className={styles.setupLink}>
            Shareable setup page →
          </Link>
        </div>

        <InstallPanel
          slug={bundle.slug}
          name={bundle.name}
          agents={bundle.agents}
          resources={bundle.resources}
          mode="bundle"
          githubZip={nebhronZip}
          skillCopyText={bundlePrompt}
        />
      </div>
      </PageWithBackground>
    </main>
  );
}
