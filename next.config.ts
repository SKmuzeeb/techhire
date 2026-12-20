import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A self-contained server for Catalyst AppSail. Images are already small webp files, so they are served as they are.
  output: "standalone",
  images: { unoptimized: true },
  cacheComponents: true,
  partialPrefetching: true,
  // The same build also answers on Catalyst's own addresses. Only the real domain may appear in search results.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:.*\\.)?catalystappsail\\.(?:in|com)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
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
