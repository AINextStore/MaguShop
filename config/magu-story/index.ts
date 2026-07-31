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
import type { MaguProductStoryContent } from "./types";

/**
 * Resolve MAGU story content for a product slug.
 * Tries the slug as-is, then its canonical form, then its WC alias —
 * so both `/product/[canonical]` and legacy WC slugs resolve to the same story.
 */
export function getMaguStory(slug: string): MaguProductStoryContent | null {
  if (maguStories[slug]) return maguStories[slug];

  const canonical = productCanonicalSlugs[slug];
  if (canonical && maguStories[canonical]) return maguStories[canonical];

  const wcAlias = productSlugAliases[slug];
  if (wcAlias && maguStories[wcAlias]) return maguStories[wcAlias];

  return null;
}
