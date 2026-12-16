# Ingestion scripts (placeholder)

Publisher ingestion will live here. Planned scripts:

- `ingest-github.ts` — crawl GitHub repos with `nebhron.yaml` manifests
- `ingest-npm.ts` — index npm packages tagged with agent skills
- `embed.ts` — generate pgvector embeddings for search

Run via:

```bash
npm run ingest --workspace=@nebhron/ingest   # (not yet wired)
```

For MVP, bundles are seeded manually in `bundles/` and mock data in `apps/mcp/src/mock-data.ts`.
