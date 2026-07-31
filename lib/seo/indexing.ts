import type { Metadata } from "next";

/** Canonical production host — only this value allows indexing. */
export const PRODUCTION_SITE_URL = "https://magushop.si";

/**
 * True only when NEXT_PUBLIC_SITE_URL is exactly the live domain.
 * Preview / staging / unset → not production → noindex.
 */
export function isProductionSite(): boolean {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
  return raw === PRODUCTION_SITE_URL;
}

export function getRobotsMetadata(forceNoIndex = false): Metadata["robots"] {
  const allow = isProductionSite() && !forceNoIndex;
  return {
    index: allow,
    follow: allow,
    googleBot: {
      index: allow,
      follow: allow,
    },
  };
}
