import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getRobotsMetadata } from "@/lib/seo/indexing";

/** Shown when a page is shared and has no picture of its own. */
const DEFAULT_SHARE_IMAGE = "/signature/gel-kapa.jpg";

interface PageMetadataOptions {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description = siteConfig.description,
  path = "",
  image,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const url = `${siteConfig.url}${path}`;
  const ogImage = image ?? `${siteConfig.url}${DEFAULT_SHARE_IMAGE}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    // Production-only indexing; forceNoIndex still wins (checkout, etc.)
    robots: getRobotsMetadata(noIndex),
  };
}

export function buildProductMetadata(
  name: string,
  description: string,
  slug: string,
  image?: string,
): Metadata {
  return buildPageMetadata({
    title: `${name} | ${siteConfig.name}`,
    description: description.replace(/<[^>]*>/g, "").slice(0, 160),
    path: `/product/${slug}/`,
    image,
  });
}
