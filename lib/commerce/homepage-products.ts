import { PRIMARY_BRACELET_SLUG } from "@/config/bracelets";
import { isFeaturedCategorySlug } from "@/config/featured-categories";
import {
  findPrimaryBracelet,
  getBraceletProducts,
  isBraceletProduct,
} from "@/lib/commerce/bracelets";
import type { Product } from "@/lib/woocommerce/types";

export { isBraceletProduct };

/** Prefer pain-point categories over gift/misc labels on cards. */
export function getDisplayCategory(product: Product) {
  const featured = product.categories.find((c) =>
    isFeaturedCategorySlug(c.slug),
  );
  if (featured) return featured;

  const notGift = product.categories.find(
    (c) => c.slug !== "darila" && !/daril/i.test(c.name),
  );
  return notGift ?? product.categories[0];
}

const HOMEPAGE_PAIN_SLUGS = [
  "splosno-pripomocki",
  "vrat-in-ramena",
  "hrbet",
  "glava",
] as const;

function productScore(product: Product) {
  return (
    product.ratingCount * 10 +
    product.averageRating * 5 +
    (product.onSale ? 2 : 0) +
    (product.inStock ? 5 : 0)
  );
}

function isGiftOnly(product: Product) {
  if (product.categories.length === 0) return false;
  return product.categories.every(
    (c) => c.slug === "darila" || /daril/i.test(c.name),
  );
}

function matchesCategory(product: Product, slug: string) {
  return product.categories.some(
    (c) =>
      c.slug === slug ||
      c.slug.includes(slug) ||
      (slug === "vrat-in-ramena" &&
        (c.slug.includes("vrat") || c.slug.includes("ramen"))),
  );
}

/** Featured hero product + companion strip in the product rail. */
export const HERO_FEATURED_SLUG = PRIMARY_BRACELET_SLUG;
export const GEL_CAP_SLUG = "gel-kapa-za-migreno";

/** The two products the homepage leads with. */
export function pickSignatureProducts(products: Product[]) {
  const bracelet = findPrimaryBracelet(products);
  const gelCap =
    products.find((p) => p.slug === GEL_CAP_SLUG) ??
    products.find((p) => /gel-kapa|migren/i.test(p.slug)) ??
    null;

  return { bracelet, gelCap };
}

function hasProductImage(product: Product) {
  return Boolean(product.images[0]?.src);
}

export function pickHeroShowcase(products: Product[]) {
  const featured = findPrimaryBracelet(products);

  const otherBracelets = getBraceletProducts(products).filter(
    (p) => !featured || p.id !== featured.id,
  );

  const gelCap =
    products.find((p) => p.slug.includes("gel-kapa") && p.inStock) ?? null;

  const showcaseCandidates = [
    ...(featured && hasProductImage(featured) ? [featured] : []),
    ...otherBracelets.filter(hasProductImage),
    ...(gelCap && hasProductImage(gelCap) ? [gelCap] : []),
  ];

  const showcase = showcaseCandidates
    .filter(
      (product, index, list) =>
        list.findIndex((candidate) => candidate.id === product.id) === index,
    )
    .slice(0, 5);

  return { featured, bracelets: otherBracelets, showcase };
}

/**
 * Spotlight: one best-seller per main pain category, then fill with
 * other in-stock products that aren't gift-only.
 */
export function pickHomepageSpotlightProducts(
  products: Product[],
  limit = 6,
): Product[] {
  const picked: Product[] = [];
  const used = new Set<number>();

  const primaryBracelet = findPrimaryBracelet(products);
  if (primaryBracelet?.inStock) {
    picked.push(primaryBracelet);
    used.add(primaryBracelet.id);
  }

  for (const slug of HOMEPAGE_PAIN_SLUGS) {
    const best = [...products]
      .filter((p) => p.inStock && matchesCategory(p, slug) && !used.has(p.id))
      .sort((a, b) => productScore(b) - productScore(a))[0];

    if (best) {
      picked.push(best);
      used.add(best.id);
    }
  }

  const fillers = [...products]
    .filter((p) => p.inStock && !used.has(p.id) && !isGiftOnly(p))
    .sort((a, b) => productScore(b) - productScore(a));

  for (const product of fillers) {
    if (picked.length >= limit) break;
    picked.push(product);
    used.add(product.id);
  }

  if (picked.length < limit) {
    for (const product of products) {
      if (picked.length >= limit) break;
      if (used.has(product.id)) continue;
      picked.push(product);
      used.add(product.id);
    }
  }

  return picked.slice(0, limit);
}
