import type { NextConfig } from "next";

// Static export: the site builds to plain HTML in /out and can be hosted anywhere.
// cacheComponents / partialPrefetching are not supported with output: "export".
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
