import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Prisma-backed pages are rendered from the local database on demand. */
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
