import type { NextConfig } from "next";
import { seoRedirects } from "./config/redirects";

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
};

export default nextConfig;
