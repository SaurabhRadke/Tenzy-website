import type { NextConfig } from "next";

import { cloudEnabled } from "./src/lib/features";

// Basic hardening headers for every page. HSTS only matters on HTTPS (Vercel serves HTTPS).
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  poweredByHeader: false,
  // App links (tenzy.in/app/...) open the app when installed; on the web every such path shows the /app page.
  async rewrites() {
    return [{ source: "/app/:path+", destination: "/app" }];
  },
    // Cloud pages are closed while Cloud is off. Temporary redirects, so they can come back.
  async redirects() {
    if (cloudEnabled) return [];
    const toHome = ["/pricing", "/refund-policy", "/login", "/signup", "/forgot-password", "/account"];
    const toAdmin = ["/admin/cloud", "/admin/users", "/admin/users/:id"];
    return [
      ...toHome.map((source) => ({ source, destination: "/", permanent: false })),
      ...toAdmin.map((source) => ({ source, destination: "/admin", permanent: false })),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
