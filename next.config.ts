import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;
