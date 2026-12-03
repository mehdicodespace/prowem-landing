import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents: true,
  // partialPrefetching: true,
  // ^ these gave errors so I turned them off

  reactStrictMode: false,
  compress: false,
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
