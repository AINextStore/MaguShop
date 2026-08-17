import {
  PRIMARY_BRACELET_SLUG,
  braceletSortIndex,
} from "@/config/bracelets";
import type { Product } from "@/lib/woocommerce/types";

export { PRIMARY_BRACELET_SLUG };

export function isBraceletProduct(product: Product) {
  const hay = `${product.slug} ${product.name}`.toLowerCase();
  return hay.includes("zapestnic");
}

function productScore(product: Product) {
  return (
    product.ratingCount * 10 +
    product.averageRating * 5 +
    (product.onSale ? 2 : 0) +
    (product.inStock ? 5 : 0)
  );
}

export function sortBraceletProducts(products: Product[]): Product[] {
  return [...products].sort((a, b) => {
    const order = braceletSortIndex(a.slug) - braceletSortIndex(b.slug);
    if (order !== 0) return order;
    return productScore(b) - productScore(a);
  });
}

export function getBraceletProducts(products: Product[]): Product[] {
  return sortBraceletProducts(
    products.filter((p) => p.inStock && isBraceletProduct(p)),
  );
}

export function getOtherBracelets(
  products: Product[],
  currentSlug: string,
): Product[] {
  return getBraceletProducts(products).filter((p) => p.slug !== currentSlug);
}

export function findPrimaryBracelet(products: Product[]): Product | null {
  return (
    products.find((p) => p.slug === PRIMARY_BRACELET_SLUG) ??
    getBraceletProducts(products)[0] ??
    null
  );
}
