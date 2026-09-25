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
    const product = await getProductBySlug(slug);
    if (product) return product;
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

export async function loadAllBraceletLandings(): Promise<LoadedBraceletLanding[]> {
  return Promise.all(BRACELET_LANDINGS.map((landing) => loadBraceletLanding(landing)));
}
