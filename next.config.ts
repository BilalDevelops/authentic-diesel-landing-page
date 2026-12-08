import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export: `bun run build` writes plain HTML/CSS/JS to `out/`,
  // which can be uploaded to any static host. No Node.js server is needed.
  // (Cache Components and Partial Prefetching are not supported with static
  // export, so they are off.)
  output: "export",
  // `/page` -> `/page/index.html`, which every static host serves correctly.
  trailingSlash: true,
  images: {
    // No image optimizer without a server. Images are pre-compressed to WebP
    // by `scripts/optimize-images.mjs`; the page points at those files directly.
    unoptimized: true,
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
