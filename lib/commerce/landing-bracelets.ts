import {
  BRACELET_LANDINGS,
  type BraceletLandingDef,
} from "@/config/landing/bracelets";
import { getMaguStory } from "@/config/magu-story";
import type { MaguProductStoryContent } from "@/config/magu-story/types";
import { getProductBySlug, getProducts } from "@/lib/woocommerce/products";
import type { Product } from "@/lib/woocommerce/types";

export type LoadedBraceletLanding = {
  landing: BraceletLandingDef;
  product: Product;
  story: MaguProductStoryContent;
};

export async function resolveLandingProduct(
  landing: BraceletLandingDef,
): Promise<Product> {
  for (const slug of landing.slugs) {
    try {
      const product = await getProductBySlug(slug);
      if (product) return product;
    } catch (error) {
      // A 503 during static generation must not fail the whole export.
      // The next slug, the catalog, or the landing fallback still renders.
      console.error(`[landing] ${slug} lookup failed:`, error);
    }
  }

  const all = await getProducts().catch(() => [] as Product[]);
  const fuzzy = all.find((product) =>
    landing.match(`${product.slug} ${product.name}`.toLowerCase()),
  );
  return fuzzy ?? landing.fallback;
}

export async function loadBraceletLanding(
  landing: BraceletLandingDef,
): Promise<LoadedBraceletLanding> {
  const product = await resolveLandingProduct(landing);
  const story = getMaguStory(product.slug) ?? landing.story;
  return { landing, product, story };
}

export async function loadAllBraceletLandings(): Promise<
  LoadedBraceletLanding[]
> {
  const loaded: LoadedBraceletLanding[] = [];
  for (const landing of BRACELET_LANDINGS) {
    loaded.push(await loadBraceletLanding(landing));
  }
  return loaded;
}
