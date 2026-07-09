import type { Product } from "@/lib/woocommerce/types";

export type ProductSort =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "name";

export interface ProductFilters {
  sort: ProductSort;
  saleOnly: boolean;
  inStockOnly: boolean;
  priceRange: "all" | "under-20" | "20-40" | "over-40";
}

export const defaultProductFilters: ProductFilters = {
  sort: "featured",
  saleOnly: false,
  inStockOnly: false,
  priceRange: "all",
};

export function filterAndSortProducts(
  products: Product[],
  filters: ProductFilters,
): Product[] {
  let result = [...products];

  if (filters.saleOnly) {
    result = result.filter((p) => p.onSale);
  }

  if (filters.inStockOnly) {
    result = result.filter((p) => p.inStock);
  }

  if (filters.priceRange === "under-20") {
    result = result.filter((p) => p.price < 20);
  } else if (filters.priceRange === "20-40") {
    result = result.filter((p) => p.price >= 20 && p.price <= 40);
  } else if (filters.priceRange === "over-40") {
    result = result.filter((p) => p.price > 40);
  }

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result.sort((a, b) => b.averageRating - a.averageRating);
      break;
    case "name":
      result.sort((a, b) => a.name.localeCompare(b.name, "sl"));
      break;
    default:
      result.sort((a, b) => {
        if (a.onSale !== b.onSale) return a.onSale ? -1 : 1;
        return b.ratingCount - a.ratingCount;
      });
  }

  return result;
}

export function countActiveFilters(filters: ProductFilters): number {
  let count = 0;
  if (filters.saleOnly) count++;
  if (filters.inStockOnly) count++;
  if (filters.priceRange !== "all") count++;
  if (filters.sort !== "featured") count++;
  return count;
}
