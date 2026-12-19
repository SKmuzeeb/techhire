import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A self-contained server for Catalyst AppSail. Images are already small webp files, so they are served as they are.
  output: "standalone",
  images: { unoptimized: true },
  cacheComponents: true,
  partialPrefetching: true,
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
