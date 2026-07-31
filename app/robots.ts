import type { MetadataRoute } from "next";
import {
  isProductionSite,
  PRODUCTION_SITE_URL,
} from "@/lib/seo/indexing";

export default function robots(): MetadataRoute.Robots {
  const isProduction = isProductionSite();

  if (!isProduction) {
    return {
      rules: {
        userAgent: "*",
        disallow: ["/"],
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/checkout/", "/kosarica/"],
    },
    sitemap: `${PRODUCTION_SITE_URL}/sitemap.xml`,
  };
}
