import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/CodeBlock";
import { getSetup, loadSetups } from "@/lib/catalog";
import styles from "./setup.module.css";

export function generateStaticParams() {
  return loadSetups().map((s) => ({ id: s.id }));
}

export default async function SetupPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const setup = getSetup(id);

  if (!setup) {
    notFound();
  }

  const mcpJson = JSON.stringify({ mcpServers: setup.mcpSnippet }, null, 2);

  return (
    <main className={styles.setup}>
      <Link href="/browse" className={styles.back}>
        ← Catalog
      </Link>

      <p className={styles.eyebrow}>Shareable setup</p>
      <h1>{setup.name}</h1>
      <p className={styles.description}>{setup.description}</p>

      <div className={styles.meta}>
        <span>@{setup.publisher}</span>
        <span>Bundle: {setup.bundle}</span>
        <span>{setup.resources.length} resources</span>
      </div>

      <section className={styles.section}>
        <h2>One-click install</h2>
        <CodeBlock code={setup.installCommand} label="Terminal" />
        <Link href={`/bundles/${setup.bundle}`} className={styles.link}>
          View bundle details →
        </Link>
      </section>

      <section className={styles.section}>
        <h2>MCP config</h2>
        <CodeBlock code={mcpJson} label=".cursor/mcp.json" />
      </section>

      <section className={styles.section}>
        <h2>Included resources</h2>
        <ul className={styles.resourceList}>
          {setup.resources.map((ref) => (
            <li key={ref}>{ref}</li>
          ))}
        </ul>
      </section>

      <section className={styles.share}>
        <h2>Share this setup</h2>
        <CodeBlock code={`https://nebhron.dev/setup/${setup.id}`} label="URL" />
      </section>
    </main>
  );
}
