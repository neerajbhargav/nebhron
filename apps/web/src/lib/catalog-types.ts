export type CatalogResource = {
  slug: string;
  name: string;
  type: string;
  description: string;
  publisher: string;
  version: string;
  tags: string[];
  category?: string;
  stars?: number;
  installs?: number;
  verified?: boolean;
  runtimes?: string[];
  install?: {
    command?: string;
    mcp?: string;
    hint?: string;
  };
};

export type BundleResource = {
  ref: string;
  type: string;
  optional: boolean;
  name: string;
  description: string;
  tags: string[];
  verified: boolean;
  install: {
    type: string;
    value: string;
    hint?: string;
  } | null;
};

export type Bundle = {
  slug: string;
  name: string;
  version: string;
  description: string;
  publisher: string;
  tags: string[];
  agents: string[];
  resources: BundleResource[];
  manifest: Record<string, unknown>;
  manifestPath: string;
};

export type Catalog = {
  categories: Array<{ id: string; name: string; count: number }>;
  resources: CatalogResource[];
};

export type Setup = {
  id: string;
  name: string;
  description: string;
  bundle: string;
  publisher: string;
  tags: string[];
  agents: string[];
  featured?: boolean;
  installCommand: string;
  mcpSnippet: Record<string, unknown>;
  resources: string[];
};
