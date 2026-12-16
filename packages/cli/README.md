# nebhron

Find, install and bundle agent tooling (skills, MCP servers, rules) for Claude Code, Cursor and Codex from one command.

```bash
npx nebhron init                  # scan the project, recommend a bundle, install it
npx nebhron search nextjs         # search skills, MCP servers, rules and bundles
npx nebhron install fullstack-web-dev          # dry run: shows what would change
npx nebhron install fullstack-web-dev --apply  # install skills and merge MCP config
npx nebhron add https://github.com/supabase/agent-skills   # stash a repo for later
npx nebhron doctor                # check your agent setup
```

Installs are dry runs unless you pass `--apply`. MCP servers are merged into your existing config, never replaced.

Requires Node 20+. Source and the web catalog: https://github.com/neerajbhargav/nebhron

MIT © Neeraj Bhargav Rondla
