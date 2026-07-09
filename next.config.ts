import type { NextConfig } from "next";
import { seoRedirects } from "./config/redirects";

const nextConfig: NextConfig = {
  trailingSlash: true,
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
