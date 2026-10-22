declare module "@nebhron/catalog" {
  export function getRepoRoot(): string;
  export function loadCatalog(): {
    categories: Array<{ id: string; name: string; count: number }>;
    resources: Array<{
      slug: string;
      name: string;
      type: string;
      description: string;
      publisher: string;
      version: string;
      tags: string[];
      category?: string;
      install?: {
        command?: string;
        mcp?: string;
        hint?: string;
      };
    }>;
  };
  export function getResource(slug: string): ReturnType<typeof loadCatalog>["resources"][number] | null;
  export function getInstallInfo(ref: string): {
    type: string;
    value: string;
    hint?: string;
  } | null;
  export function loadBundles(): Array<{
    slug: string;
    name: string;
    version: string;
    description: string;
    publisher: string;
    tags: string[];
    agents: string[];
    resources: Array<{
      ref: string;
      type: string;
      optional: boolean;
      name: string;
      description: string;
      tags: string[];
      verified: boolean;
      install: ReturnType<typeof getInstallInfo>;
    }>;
    manifest: Record<string, unknown>;
    manifestPath: string;
  }>;
  export function getBundle(slug: string): ReturnType<typeof loadBundles>[number] | null;
  export function search(
    query: string,
    options?: { type?: string; limit?: number },
  ): Array<Record<string, unknown>>;
}
