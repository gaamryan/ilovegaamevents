import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Old Lovable-site addresses that the wall doesn't have. /events/<slug> kept the same slugs.
  async redirects() {
    return [
      { source: "/categories", destination: "/", permanent: true },
      { source: "/categories/:slug", destination: "/", permanent: true },
      { source: "/admin", destination: "/", permanent: false },
      { source: "/admin/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
