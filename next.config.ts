import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      { source: "/shop/p/:slug", destination: "/services#:slug", permanent: true },
      { source: "/shop/:path*", destination: "/services", permanent: true },
    ];
  },
};

export default nextConfig;
