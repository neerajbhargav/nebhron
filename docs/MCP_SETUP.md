# MCP Setup

Nebhron ships a marketplace MCP server so your agent can search, browse, and install bundles without leaving the editor.

The MVP reads catalog data from the local repo (`data/catalog.json` + `bundles/`) — no Supabase or API credentials required.

## Cursor

Add to `.cursor/mcp.json` (user or project level):

```json
{
  "mcpServers": {
    "nebhron": {
      "command": "npx",
      "args": ["-y", "@nebhron/mcp"]
    }
  }
}
```

For **local development** (before npm publish):

```json
{
  "mcpServers": {
    "nebhron": {
      "command": "node",
      "args": ["/absolute/path/to/nebhron/apps/mcp/dist/index.js"]
    }
  }
}
```

Build the MCP server first: `npm run build --workspace=@nebhron/mcp`

Or use tsx for hot reload during dev:

```json
{
  "mcpServers": {
    "nebhron": {
      "command": "npx",
      "args": ["tsx", "/absolute/path/to/nebhron/apps/mcp/src/index.ts"]
    }
  }
}
```

## Claude Desktop

Add to `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "nebhron": {
      "command": "npx",
      "args": ["-y", "@nebhron/mcp"]
    }
  }
}
```

## Available tools

| Tool | Description |
|------|-------------|
| `search` | Search marketplace by query and type (skill, bundle, mcp) |
| `get_resource` | Get a single resource by slug |
| `list_categories` | List categories with counts |
| `get_bundle` | Get bundle manifest + enriched resources by slug |
| `install_bundle` | Returns install plan with CLI commands |

## Example prompts

- "Search Nebhron for Next.js skills"
- "Get the fullstack-web-dev bundle manifest"
- "What's the install plan for fullstack-web-dev?"

## Transport

MVP uses **stdio** transport. SSE/HTTP transport is planned for hosted deployments.

## Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NEBHRON_MCP_TRANSPORT` | `stdio` | Transport mode |

Future: `NEBHRON_API_URL` when Supabase-backed API is live.
