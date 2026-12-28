import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  // The saved build cache can keep an old globals.css and miss new Tailwind classes, so build fresh every time.
  experimental: { turbopackFileSystemCacheForBuild: false },
  turbopack: {
    root: fileURLToPath(new URL(".", import.meta.url)),
    rules: { "globals.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
