import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  compress: true,
  experimental: {
    // A page visited earlier in the session must not keep its old document title
    // after the dashboard saves new copy.
    staleTimes: { dynamic: 0 },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;
