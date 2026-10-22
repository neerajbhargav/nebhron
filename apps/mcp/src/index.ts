import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import {
  search as catalogSearch,
  getBundle,
  getResource,
  loadCatalog,
} from "@nebhron/catalog";

const server = new McpServer({
  name: "nebhron",
  version: "0.1.0",
});

server.tool(
  "search",
  "Search the Nebhron marketplace for skills, bundles, and MCP servers",
  {
    query: z.string().describe("Search query"),
    type: z
      .enum(["all", "skill", "bundle", "mcp", "rule", "directory"])
      .optional()
      .describe("Resource type filter"),
    limit: z.number().optional().describe("Max results (default 10)"),
  },
  async ({ query, type = "all", limit = 10 }) => {
    const results = catalogSearch(query, { type, limit });

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify({ query, type, count: results.length, results }, null, 2),
        },
      ],
    };
  },
);

server.tool(
  "get_resource",
  "Get a single marketplace resource by slug",
  {
    slug: z.string().describe("Resource slug, e.g. react-best-practices"),
  },
  async ({ slug }) => {
    const resource = getResource(slug);
    if (!resource) {
      return {
        content: [{ type: "text" as const, text: `Resource not found: ${slug}` }],
        isError: true,
      };
    }
    return {
      content: [{ type: "text" as const, text: JSON.stringify(resource, null, 2) }],
    };
  },
);

server.tool(
  "list_categories",
  "List marketplace categories with resource counts",
  {},
  async () => {
    const { categories } = loadCatalog();
    return {
      content: [{ type: "text" as const, text: JSON.stringify(categories, null, 2) }],
    };
  },
);

server.tool(
  "get_bundle",
  "Get a bundle manifest by slug",
  {
    slug: z.string().describe("Bundle slug, e.g. fullstack-web-dev"),
  },
  async ({ slug }) => {
    const bundle = getBundle(slug);
    if (!bundle) {
      return {
        content: [{ type: "text" as const, text: `Bundle not found: ${slug}` }],
        isError: true,
      };
    }
    return {
      content: [{ type: "text" as const, text: JSON.stringify(bundle, null, 2) }],
    };
  },
);

server.tool(
  "install_bundle",
  "Plan a bundle installation — returns the steps and CLI command; does not write files.",
  {
    slug: z.string().describe("Bundle slug to install"),
    agents: z
      .array(z.enum(["cursor", "claude", "codex"]))
      .optional()
      .describe("Target agents (default: all detected)"),
  },
  async ({ slug, agents }) => {
    const bundle = getBundle(slug);
    if (!bundle) {
      return {
        content: [{ type: "text" as const, text: `Bundle not found: ${slug}` }],
        isError: true,
      };
    }
    const plan = {
      bundle: slug,
      version: bundle.version,
      agents: agents ?? ["cursor", "claude"],
      resources: bundle.resources.map((r: (typeof bundle.resources)[number]) => ({
        ref: r.ref,
        type: r.type,
        name: r.name,
        install: r.install,
      })),
      steps: [
        `Resolve install paths for ${agents?.join(", ") ?? "detected agents"}`,
        `Write .nebhron/lock.json`,
        ...bundle.resources.map(
          (r: (typeof bundle.resources)[number]) =>
            `Install ${r.type} "${r.ref}" — ${
              r.install?.type === "command"
                ? r.install.value
                : r.install?.hint ?? "manual MCP config"
            }`,
        ),
      ],
      cli: `npx nebhron install ${slug}`,
      cliApply: `npx nebhron install ${slug} --apply`,
    };
    return {
      content: [{ type: "text" as const, text: JSON.stringify(plan, null, 2) }],
    };
  },
);

server.tool(
  "check_updates",
  "Check if installed bundles have newer versions in the catalog",
  {},
  async () => {
    const { readFileSync, existsSync } = await import("node:fs");
    const { join } = await import("node:path");
    const lockPath = join(process.cwd(), ".nebhron/lock.json");

    if (!existsSync(lockPath)) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ status: "no_lock", message: "No .nebhron/lock.json found" }, null, 2),
          },
        ],
      };
    }

    const lock = JSON.parse(readFileSync(lockPath, "utf-8"));
    const updates = [];

    for (const [slug, info] of Object.entries(lock.bundles ?? {})) {
      const bundle = getBundle(slug);
      if (!bundle) {
        updates.push({ slug, status: "removed", installed: (info as { version: string }).version });
        continue;
      }
      const installed = (info as { version: string }).version;
      if (bundle.version !== installed) {
        updates.push({
          slug,
          status: "update_available",
          installed,
          latest: bundle.version,
        });
      } else {
        updates.push({ slug, status: "current", version: installed });
      }
    }

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify({ bundles: updates, checkedAt: new Date().toISOString() }, null, 2),
        },
      ],
    };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Nebhron MCP server running on stdio");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
