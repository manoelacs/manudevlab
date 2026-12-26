import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The personal pages were removed; keep old links working.
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: false },
      { source: "/offices", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
