import type { NextConfig } from "next";
import { seoRedirects } from "./config/redirects";

/**
 * Sent with every response. The policy deliberately leaves script and frame
 * sources open: Stripe and PayPal load their own scripts and frames on the
 * checkout, and Next.js injects inline scripts. It still blocks embedding the
 * shop in another site, plugin content, and a rewritten <base>.
 */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
  },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  // WC API can be slow under parallel SSG — avoid 60s worker kills
  staticPageGenerationTimeout: 180,
  experimental: {
    staticGenerationMaxConcurrency: 2,
    staticGenerationRetryCount: 1,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cms.magushop.si",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "magushop.si",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  redirects: async () => seoRedirects,
  headers: async () => [
    {
      source: "/:path*",
      headers: securityHeaders,
    },
  ],
};

export default nextConfig;
