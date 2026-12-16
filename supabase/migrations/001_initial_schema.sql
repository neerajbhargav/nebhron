-- Nebhron initial schema
-- Publishers, resources (skills/MCP/hooks), bundles with pgvector embeddings

CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Publishers (GitHub orgs, individuals, companies)
CREATE TABLE publishers (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug        TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  github_org  TEXT,
  avatar_url  TEXT,
  verified    BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Individual marketplace resources (skills, MCP servers, hooks, etc.)
CREATE TABLE resources (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug          TEXT NOT NULL UNIQUE,
  name          TEXT NOT NULL,
  type          TEXT NOT NULL CHECK (type IN ('skill', 'mcp', 'hook', 'subagent', 'rule')),
  description   TEXT NOT NULL,
  publisher_id  UUID NOT NULL REFERENCES publishers(id) ON DELETE CASCADE,
  version       TEXT NOT NULL DEFAULT '1.0.0',
  tags          TEXT[] NOT NULL DEFAULT '{}',
  install_spec  JSONB NOT NULL DEFAULT '{}',
  manifest      JSONB NOT NULL DEFAULT '{}',
  embedding     vector(1536),
  downloads     INTEGER NOT NULL DEFAULT 0,
  published     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX resources_type_idx ON resources(type);
CREATE INDEX resources_tags_idx ON resources USING GIN(tags);
CREATE INDEX resources_embedding_idx ON resources USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

-- Bundles (curated collections of resources)
CREATE TABLE bundles (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug          TEXT NOT NULL UNIQUE,
  name          TEXT NOT NULL,
  description   TEXT NOT NULL,
  publisher_id  UUID NOT NULL REFERENCES publishers(id) ON DELETE CASCADE,
  version       TEXT NOT NULL DEFAULT '1.0.0',
  tags          TEXT[] NOT NULL DEFAULT '{}',
  manifest      JSONB NOT NULL DEFAULT '{}',
  embedding     vector(1536),
  downloads     INTEGER NOT NULL DEFAULT 0,
  published     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX bundles_tags_idx ON bundles USING GIN(tags);
CREATE INDEX bundles_embedding_idx ON bundles USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

-- Bundle ↔ resource join table
CREATE TABLE bundle_resources (
  bundle_id     UUID NOT NULL REFERENCES bundles(id) ON DELETE CASCADE,
  resource_id   UUID NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  sort_order    INTEGER NOT NULL DEFAULT 0,
  optional      BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (bundle_id, resource_id)
);

-- Install events (analytics)
CREATE TABLE install_events (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  resource_id   UUID REFERENCES resources(id) ON DELETE SET NULL,
  bundle_id     UUID REFERENCES bundles(id) ON DELETE SET NULL,
  agent         TEXT,
  installed_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed publisher
INSERT INTO publishers (slug, name, verified)
VALUES ('nebhron', 'Nebhron', TRUE);
