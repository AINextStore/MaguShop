export type {
  MaguBenefit,
  MaguComparisonRow,
  MaguFaqItem,
  MaguHowToStep,
  MaguMaterial,
  MaguProductStoryContent,
  MaguReview,
  MaguTimelineStep,
} from "./types";
export { guaranteeFor, notMedicineFaq, sharedShippingFaq } from "./types";

export { maguStories } from "./catalog";

import { maguStories } from "./catalog";
import { productCanonicalSlugs, productSlugAliases } from "../product-aliases";
import { stoneBraceletStories } from "./stone-bracelets";
import type { MaguProductStoryContent } from "./types";

/**
 * Resolve MAGU story content for a product slug.
 * Tries the slug as-is, then its canonical form, then its WC alias —
 * so both `/product/[canonical]` and legacy WC slugs resolve to the same story.
 */
function lookupStory(slug: string): MaguProductStoryContent | undefined {
  return maguStories[slug] ?? stoneBraceletStories[slug];
}

export function getMaguStory(slug: string): MaguProductStoryContent | null {
  const direct = lookupStory(slug);
  if (direct) return direct;

  const canonical = productCanonicalSlugs[slug];
  if (canonical) {
    const story = lookupStory(canonical);
    if (story) return story;
  }

  const wcAlias = productSlugAliases[slug];
  if (wcAlias) {
    const story = lookupStory(wcAlias);
    if (story) return story;
  }

  return null;
}
