# Bundle Authoring

Nebhron bundles are defined by a `nebhron.bundle.yaml` manifest at the bundle root.

## File location

```
my-bundle/
├── nebhron.bundle.yaml    # required
├── skills/               # optional local skills
│   └── my-skill/
│       └── SKILL.md
└── README.md
```

For seed bundles in this repo, see `bundles/fullstack-web-dev/nebhron.bundle.yaml`.

## Manifest format

```yaml
schema: nebhron.bundle/v1
name: my-bundle
version: 1.0.0
description: A short description of what this bundle provides.
publisher: your-github-org
tags:
  - web
  - testing
agents:
  - cursor
  - claude
resources:
  - ref: react-best-practices
    type: skill
  - ref: vercel-deploy
    type: mcp
    optional: true
postInstall:
  - echo "Bundle installed!"
```

## Fields

| Field | Required | Description |
|-------|----------|-------------|
| `schema` | yes | Must be `nebhron.bundle/v1` |
| `name` | yes | Kebab-case slug |
| `version` | yes | Semver |
| `description` | yes | 10–500 chars |
| `publisher` | no | Publisher slug (GitHub org recommended) |
| `tags` | no | Search tags |
| `agents` | no | Supported platforms |
| `resources` | yes | List of resources to install |
| `postInstall` | no | Shell commands after install |

## Resource types

| Type | Installed via | Default path (Cursor) |
|------|---------------|----------------------|
| `skill` | `npx skills add …` | `.agents/skills/` |
| `mcp` | MCP config entry | `.cursor/mcp.json` |
| `hook` | File copy | `.cursor/hooks/` |
| `subagent` | File copy | `.cursor/agents/` |
| `rule` | File copy | `.cursor/rules/` |

Paths vary by agent. See `packages/install-engine/index.js` for the full table.

## Single resources

Individual resources (not part of a bundle) use `nebhron.yaml`:

```yaml
schema: nebhron.resource/v1
name: my-skill
version: 1.0.0
type: skill
description: Task-specific knowledge for my workflow.
publisher: my-org
tags:
  - custom
install:
  npm: "skills add my-org/my-repo/my-skill"
agents:
  - cursor
  - claude
```

## Validation

Validate against the JSON Schema:

```bash
# (validation CLI coming soon)
node -e "
  const s = require('@nebhron/schema');
  console.log('Bundle schema version:', s.SCHEMA_VERSION);
"
```

Schema files: `packages/schema/nebhron.bundle.schema.json`, `packages/schema/nebhron.resource.schema.json`

## Publishing (future)

1. Push bundle to a public GitHub repo with `nebhron.bundle.yaml` at root
2. Register publisher via Nebhron web (GitHub OAuth)
3. Submit for indexing — ingestion scripts will crawl and embed

## Lock file

After install, Nebhron writes `.nebhron/lock.json` tracking installed versions and paths. Do not edit manually; use `nebhron stash` to inspect.
