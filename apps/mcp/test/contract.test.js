// Drives the built server (dist/index.js) over stdio with the MCP SDK client.
// Run `npm run build -w @nebhron/mcp` first; `npm test` does.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const SERVER = fileURLToPath(new URL("../dist/index.js", import.meta.url));
let client;

before(async () => {
  assert.ok(existsSync(SERVER), `${SERVER} missing: run npm run build -w @nebhron/mcp`);
  client = new Client({ name: "contract-test", version: "0.0.0" });
  // An empty cwd, so check_updates sees no lockfile.
  const cwd = mkdtempSync(`${tmpdir()}/nebhron-mcp-`);
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [SERVER], cwd, stderr: "ignore" }));
});

after(() => client?.close());

const text = (result) => JSON.parse(result.content[0].text);

test("initialize reports the server name and tool capability", () => {
  assert.equal(client.getServerVersion().name, "nebhron");
  assert.ok(client.getServerCapabilities().tools);
});

test("tools/list returns the 6 catalog tools with input schemas", async () => {
  const { tools } = await client.listTools();
  assert.deepEqual(
    tools.map((t) => t.name).sort(),
    ["check_updates", "get_bundle", "get_resource", "install_bundle", "list_categories", "search"],
  );
  const search = tools.find((t) => t.name === "search");
  assert.equal(search.inputSchema.type, "object");
  assert.deepEqual(search.inputSchema.required, ["query"]);
});

test("search returns matching catalog entries", async () => {
  const body = text(await client.callTool({ name: "search", arguments: { query: "supabase", limit: 5 } }));
  assert.equal(body.query, "supabase");
  assert.ok(body.count > 0 && body.count <= 5);
  assert.ok(body.results.every((r) => JSON.stringify(r).toLowerCase().includes("supabase")));
});

test("install_bundle returns a plan and get_bundle rejects unknown slugs", async () => {
  const plan = text(await client.callTool({ name: "install_bundle", arguments: { slug: "supabase-stack" } }));
  assert.equal(plan.bundle, "supabase-stack");
  assert.equal(plan.cliApply, "npx nebhron install supabase-stack --apply");
  const missing = await client.callTool({ name: "get_bundle", arguments: { slug: "no-such-bundle" } });
  assert.equal(missing.isError, true);
});

test("check_updates reports no lockfile in an empty directory", async () => {
  const body = text(await client.callTool({ name: "check_updates", arguments: {} }));
  assert.equal(body.status, "no_lock");
});
