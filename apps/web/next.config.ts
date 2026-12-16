import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@nebhron/schema", "@nebhron/catalog"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "neerajbhargav.com",
        pathname: "/**",
      },
    ],
  },
  // Dynamic routes read repo-root files (data/catalog.json, bundles/,
  // data/setups/, data/ai-updates*.json, content/) at request time via
  // readFileSync. Vercel's output file tracing can't see those reads, so
  // include them explicitly for every route.
  outputFileTracingIncludes: {
    "/**": ["../../data/**", "../../bundles/**", "../../content/**"],
  },
};

export default nextConfig;
