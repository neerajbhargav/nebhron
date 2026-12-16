import Link from "next/link";
import { notFound } from "next/navigation";
import { InstallPanel } from "@/components/InstallPanel";
import { loadCatalog, getResource } from "@/lib/catalog";
import { fetchReadmeForSource } from "@/lib/readme-fetch";
import { githubZipUrl, parseGitHubRepo } from "@/lib/github";
import styles from "./resource.module.css";

export function generateStaticParams() {
  const { resources } = loadCatalog();
  return resources.map((r) => ({ slug: r.slug }));
}

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResource(slug);

  if (!resource) {
    notFound();
  }

  const githubLink = (resource as { links?: { github?: string } }).links?.github;
  const installCmd = resource.install?.command ?? resource.install?.hint;
  const readme = await fetchReadmeForSource(githubLink, installCmd);

  const repo = parseGitHubRepo(githubLink) ?? parseGitHubRepo(installCmd);
  const zipUrl = repo ? githubZipUrl(repo.owner, repo.repo) : undefined;

  const panelResource = {
    ref: resource.slug,
    type: resource.type,
    name: resource.name,
    install: resource.install?.command
      ? { type: "command", value: resource.install.command }
      : resource.install?.mcp
        ? { type: "mcp", value: resource.install.mcp, hint: resource.install.hint }
        : null,
  };

  const skillCopy = installCmd
    ? `Add "${resource.name}" to my project. ${installCmd}\nThen run: npx nebhron doctor`
    : `Add the Nebhron resource "${resource.name}" (${resource.type}) to this project.\nVerify with: npx nebhron doctor`;

  return (
    <main className={styles.resource}>
      <Link href="/browse" className={styles.back}>
        ← Browse
      </Link>

      <div className={styles.layout}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            {resource.type} · @{resource.publisher}
          </p>
          <h1>{resource.name}</h1>
          <p className={styles.description}>{resource.description}</p>

          <div className={styles.metaRow}>
            <span>v{resource.version}</span>
            {resource.verified && <span>Verified</span>}
            {resource.stars != null && resource.stars > 0 && (
              <span>★ {resource.stars.toLocaleString()} GitHub stars</span>
            )}
            {resource.runtimes?.map((r) => (
              <span key={r} className={styles.tag}>
                {r}
              </span>
            ))}
          </div>

          {readme.excerpt && (
            <section className={styles.section}>
              <h2>About this resource</h2>
              <p className={styles.readme}>{readme.excerpt}</p>
              {githubLink && (
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.sourceLink}
                >
                  View on GitHub →
                </a>
              )}
            </section>
          )}

          <section className={styles.section}>
            <h2>Tags</h2>
            <div className={styles.tags}>
              {resource.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

        <InstallPanel
          slug={resource.slug}
          name={resource.name}
          agents={resource.runtimes ?? ["cursor", "claude", "codex"]}
          resources={[panelResource]}
          mode="resource"
          readme={readme}
          githubZip={zipUrl}
          skillCopyText={skillCopy}
        />
      </div>
    </main>
  );
}
