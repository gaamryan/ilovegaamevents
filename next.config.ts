import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Old Lovable-site addresses that the wall doesn't have. /events/<slug> kept the same slugs.
  async redirects() {
    return [
      { source: "/categories", destination: "/", permanent: true },
      { source: "/categories/:slug", destination: "/", permanent: true },
      { source: "/admin/:path+", destination: "/admin", permanent: false },
    ];
  },
  // The retiring service worker must never be cached, or old phones keep the old app longer.
  async headers() {
    return [{ source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }, { key: "Service-Worker-Allowed", value: "/" }] }];
  },
};

export default nextConfig;
