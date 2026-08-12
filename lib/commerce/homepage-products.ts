import { isFeaturedCategorySlug } from "@/config/featured-categories";
import type { Product } from "@/lib/woocommerce/types";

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

const HOMEPAGE_PAIN_SLUGS = ["glava", "vrat-in-ramena", "hrbet"] as const;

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

/** Featured hero product + bracelet strip (grows as you add more). */
export const HERO_FEATURED_SLUG = "gel-kapa-za-migreno";

export function isBraceletProduct(product: Product) {
  const hay = `${product.slug} ${product.name}`.toLowerCase();
  return hay.includes("zapestnic");
}

function hasProductImage(product: Product) {
  return Boolean(product.images[0]?.src);
}

export function pickHeroShowcase(products: Product[]) {
  const featured =
    products.find((p) => p.slug === HERO_FEATURED_SLUG) ??
    products.find((p) => p.slug.includes("gel-kapa")) ??
    null;

  const bracelets = [...products]
    .filter(
      (p) =>
        isBraceletProduct(p) &&
        p.inStock &&
        hasProductImage(p) &&
        (!featured || p.id !== featured.id),
    )
    .sort((a, b) => productScore(b) - productScore(a))
    .slice(0, 5);

  /** Featured + bracelets for the hero product rail (skip missing images). */
  const showcase = [
    ...(featured && hasProductImage(featured) ? [featured] : []),
    ...bracelets,
  ].slice(0, 5);

  return { featured, bracelets, showcase };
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
