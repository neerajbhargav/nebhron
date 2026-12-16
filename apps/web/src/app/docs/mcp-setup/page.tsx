import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import styles from "../docs.module.css";

const MCP_SNIPPET = `{
  "mcpServers": {
    "nebhron": {
      "command": "npx",
      "args": ["-y", "@nebhron/mcp"]
    }
  }
}`;

export default function McpSetupPage() {
  return (
    <main className={styles.docs}>
      <h1>MCP Setup</h1>
      <p className={styles.lead}>
        Add the Nebhron MCP server to search and install bundles from inside Cursor,
        Claude Desktop, or any MCP-compatible agent.
      </p>

      <section>
        <h2>Cursor</h2>
        <p>
          Add to <code>.cursor/mcp.json</code> in your project root (or global Cursor
          config):
        </p>
        <CodeBlock code={MCP_SNIPPET} label=".cursor/mcp.json" />
      </section>

      <section>
        <h2>Available tools</h2>
        <ul>
          <li>
            <code>search</code> · search skills, MCPs, and bundles
          </li>
          <li>
            <code>get_resource</code> · fetch a single resource by slug
          </li>
          <li>
            <code>get_bundle</code> · fetch a bundle manifest
          </li>
          <li>
            <code>list_categories</code> · list marketplace categories
          </li>
          <li>
            <code>install_bundle</code> · get install plan for a bundle
          </li>
          <li>
            <code>check_updates</code> · compare lock file vs catalog versions
          </li>
        </ul>
      </section>

      <section>
        <h2>Local development</h2>
        <CodeBlock
          code={`{
  "mcpServers": {
    "nebhron": {
      "command": "npx",
      "args": ["tsx", "/absolute/path/to/nebhron/apps/mcp/src/index.ts"],
      "env": { "NEBHRON_ROOT": "/absolute/path/to/nebhron" }
    }
  }
}`}
          label="Local dev config"
        />
      </section>

      <Link href="/" className={styles.back}>
        ← Back to homepage
      </Link>
    </main>
  );
}
