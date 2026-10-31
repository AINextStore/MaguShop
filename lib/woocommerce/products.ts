import { unstable_cache } from "next/cache";
import { cache } from "react";
import { cacheTags, revalidateTimes } from "@/lib/cache/tags";
import {
  applyCanonicalProductSlug,
  getAllProductPathSlugs,
  resolveProductFetchSlug,
} from "@/config/product-aliases";
import { featuredCategories } from "@/config/featured-categories";
import {
  fallbackCategories,
  fallbackProducts,
} from "@/lib/woocommerce/fallback";
import {
  isPublishedWCProduct,
  isWooCommerceConfigured,
  mapWCProduct,
} from "@/lib/woocommerce/client";
import type { Category, Product, WCProduct } from "@/lib/woocommerce/types";

type WCCategoryRow = {
  id: number;
  name: string;
  slug: string;
  description: string;
  count: number;
  image: Category["image"];
  parent: number;
};

/** Vercel build cold-starts against WordPress often need more than 20s. */
const WC_FETCH_TIMEOUT_MS = 45_000;
/** WordPress often answers 503 while the build hits it in parallel. */
const WC_RETRYABLE_STATUS = new Set([429, 502, 503, 504]);
const WC_MAX_ATTEMPTS = 3;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function wcFetch<T>(
  endpoint: string,
  options: RequestInit & { next?: NextFetchRequestConfig } = {},
): Promise<T> {
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const key = process.env.WC_CONSUMER_KEY!;
  const secret = process.env.WC_CONSUMER_SECRET!;
  const auth = Buffer.from(`${key}:${secret}`).toString("base64");

  const { next: nextConfig, signal: userSignal, ...rest } = options;
  let activeController: AbortController | null = null;

  if (userSignal) {
    if (userSignal.aborted) {
      throw new Error(`WooCommerce API aborted: ${endpoint}`);
    }
    userSignal.addEventListener("abort", () => activeController?.abort(), {
      once: true,
    });
  }

  let lastError: Error | undefined;

  for (let attempt = 1; attempt <= WC_MAX_ATTEMPTS; attempt++) {
    const controller = new AbortController();
    activeController = controller;
    const timeout = setTimeout(() => controller.abort(), WC_FETCH_TIMEOUT_MS);

    try {
      const res = await fetch(`${baseUrl}/wp-json/wc/v3/${endpoint}`, {
        ...rest,
        signal: controller.signal,
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
          ...rest.headers,
        },
        next: {
          revalidate: revalidateTimes.shop,
          ...nextConfig,
          tags: [
            ...(nextConfig?.tags ?? []),
            // Keep a shared products tag only when caller didn't set tags
            ...(!nextConfig?.tags?.length ? [cacheTags.products] : []),
          ],
        },
      });

      if (!res.ok) {
        const error = new Error(
          `WooCommerce API error: ${res.status} ${endpoint}`,
        );
        if (WC_RETRYABLE_STATUS.has(res.status) && attempt < WC_MAX_ATTEMPTS) {
          lastError = error;
          console.warn(
            `[woocommerce] ${res.status} ${endpoint} (attempt ${attempt}/${WC_MAX_ATTEMPTS})`,
          );
          await sleep(500 * attempt);
          continue;
        }
        throw error;
      }

      return (await res.json()) as T;
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        throw new Error(
          `WooCommerce API timeout after ${WC_FETCH_TIMEOUT_MS}ms: ${endpoint}`,
        );
      }
      if (
        error instanceof Error &&
        error.message.startsWith("WooCommerce API error:")
      ) {
        throw error;
      }
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < WC_MAX_ATTEMPTS) {
        console.warn(
          `[woocommerce] request failed ${endpoint} (attempt ${attempt}/${WC_MAX_ATTEMPTS})`,
        );
        await sleep(500 * attempt);
        continue;
      }
      throw lastError;
    } finally {
      clearTimeout(timeout);
    }
  }

  throw lastError ?? new Error(`WooCommerce API error: ${endpoint}`);
}

/** Fetch every published product (paginated — WC caps at 100/page). */
async function fetchAllPublishedProducts(): Promise<WCProduct[]> {
  const pageSize = 100;
  const all: WCProduct[] = [];
  let page = 1;

  while (page <= 20) {
    const batch = await wcFetch<WCProduct[]>(
      `products?status=publish&per_page=${pageSize}&page=${page}&orderby=date&order=desc`,
      {
        next: {
          revalidate: revalidateTimes.shop,
          tags: [cacheTags.products],
        },
      },
    );
    all.push(...batch);
    if (batch.length < pageSize) break;
    page += 1;
  }

  return all;
}

function mapPublishedProducts(data: WCProduct[]): Product[] {
  return data
    .filter(isPublishedWCProduct)
    .map(mapWCProduct)
    .map(applyCanonicalProductSlug);
}

const getCachedProducts = unstable_cache(
  async () => mapPublishedProducts(await fetchAllPublishedProducts()),
  ["wc-all-published-products"],
  { revalidate: revalidateTimes.shop, tags: [cacheTags.products] },
);

/** Deduped within a single render; cross-request via unstable_cache. */
export const getProducts = cache(async (): Promise<Product[]> => {
  if (!isWooCommerceConfigured()) {
    return fallbackProducts;
  }

  try {
    return await getCachedProducts();
  } catch (error) {
    console.error("[woocommerce] getProducts failed, using fallback:", error);
    return fallbackProducts;
  }
});

/**
 * Live catalog only — throws on timeout/error.
 * Use for build-time static params so a soft fallback list is not pre-rendered.
 */
export async function getLiveProductsOrThrow(): Promise<Product[]> {
  if (!isWooCommerceConfigured()) {
    return fallbackProducts;
  }
  return getCachedProducts();
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const fetchSlug = resolveProductFetchSlug(slug);

  if (!isWooCommerceConfigured()) {
    const fallback =
      fallbackProducts.find((p) => p.slug === slug) ??
      fallbackProducts.find((p) => p.slug === fetchSlug);
    return fallback ? applyCanonicalProductSlug(fallback) : null;
  }

  // A failed refresh must throw. Swallowing it and returning the one-photo
  // placeholder was cached as a successful page, so three gallery photos
  // disappeared after the next reload.
  const data = await wcFetch<WCProduct[]>(
    `products?slug=${encodeURIComponent(fetchSlug)}&status=publish`,
    {
      next: {
        revalidate: revalidateTimes.product,
        tags: [cacheTags.product(fetchSlug)],
      },
    },
  );
  const product = data.find(isPublishedWCProduct);
  return product ? applyCanonicalProductSlug(mapWCProduct(product)) : null;
}

export async function getProductSlugs(): Promise<string[]> {
  const products = await getProducts();
  return getAllProductPathSlugs(products.map((p) => p.slug));
}

function countProductsInCategory(products: Product[], slug: string) {
  return products.filter((p) => p.categories.some((c) => c.slug === slug))
    .length;
}

/**
 * Featured categories first, then any other category that has products.
 * Counts come from the loaded product list, so empty categories stay hidden
 * even when WooCommerce still reports a stale count.
 */
function buildShopCategories(
  fromApi: WCCategoryRow[],
  products: Product[],
): Category[] {
  const bySlug = new Map(fromApi.map((category) => [category.slug, category]));
  const seen = new Set<string>();
  const result: Category[] = [];

  for (const [index, featured] of featuredCategories.entries()) {
    const count = countProductsInCategory(products, featured.slug);
    seen.add(featured.slug);
    if (count === 0) continue;
    const match = bySlug.get(featured.slug);
    result.push({
      id: match?.id ?? index + 1,
      name: match?.name ?? featured.name,
      slug: featured.slug,
      description: match?.description || featured.description,
      count,
      image: match?.image ?? null,
    });
  }

  for (const cat of fromApi) {
    if (seen.has(cat.slug) || cat.slug === "uncategorized") continue;
    const count = countProductsInCategory(products, cat.slug);
    if (count === 0) continue;
    seen.add(cat.slug);
    result.push({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      count,
      image: cat.image,
    });
  }

  return result;
}

function resolveFeaturedCategories(
  fromApi: WCCategoryRow[],
  products: Product[] = [],
): Category[] {
  return buildShopCategories(fromApi, products);
}

const getCachedCategoryRows = unstable_cache(
  async () =>
    wcFetch<WCCategoryRow[]>(
      "products/categories?per_page=100&hide_empty=false",
      {
        next: {
          revalidate: revalidateTimes.category,
          tags: [cacheTags.categories],
        },
      },
    ),
  ["wc-category-rows"],
  { revalidate: revalidateTimes.category, tags: [cacheTags.categories] },
);

export const getCategories = cache(async (
  products?: Product[],
): Promise<Category[]> => {
  const productList = products ?? (await getProducts().catch(() => []));

  if (!isWooCommerceConfigured()) {
    return resolveFeaturedCategories(
      fallbackCategories.map((c) => ({ ...c, parent: 0 })),
      productList,
    );
  }

  try {
    const data = await getCachedCategoryRows();
    return resolveFeaturedCategories(data, productList);
  } catch {
    return resolveFeaturedCategories(
      fallbackCategories.map((c) => ({ ...c, parent: 0 })),
      productList,
    );
  }
});

export async function getCategoryBySlug(
  slug: string,
): Promise<Category | null> {
  const categories = await getCategories();
  return categories.find((c) => c.slug === slug) ?? null;
}

export async function getProductsByCategory(
  categorySlug: string,
): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((p) =>
    p.categories.some((c) => c.slug === categorySlug),
  );
}

const RELATED_LIMIT = 4;
const PACKAGE_PATTERN = /paket/i;

const JEWELRY_SLUGS = new Set(["zapestnice", "prstani"]);
const HEAD_SLUGS = new Set(["glava-in-migrena", "glava"]);
const NECK_SLUGS = new Set(["vrat-in-hrbet", "vrat-in-ramena", "hrbet"]);
const MASSAGE_SLUGS = new Set([
  "masaza-in-sprostitev",
  "sprostitev-in-napetost",
]);

type ProductGroup = "jewelry" | "head" | "neck" | "massage";

const GROUP_CHAIN: Record<ProductGroup, ProductGroup[]> = {
  jewelry: ["jewelry"],
  head: ["head", "massage", "neck"],
  neck: ["neck", "massage", "head"],
  massage: ["massage", "neck", "head"],
};

function categorySlugSet(product: Product) {
  return new Set(product.categories.map((category) => category.slug));
}

function matchesSlug(slugs: Set<string>, group: Set<string>) {
  for (const slug of group) {
    if (slugs.has(slug)) return true;
  }
  return false;
}

function productGroup(product: Product): ProductGroup | null {
  const slugs = categorySlugSet(product);
  const hay = `${product.name} ${product.slug}`.toLowerCase();
  if (matchesSlug(slugs, JEWELRY_SLUGS)) return "jewelry";
  if (matchesSlug(slugs, HEAD_SLUGS)) return "head";
  if (matchesSlug(slugs, NECK_SLUGS)) return "neck";
  if (matchesSlug(slugs, MASSAGE_SLUGS)) return "massage";
  if (hay.includes("zapestnic") || hay.includes("prstan")) return "jewelry";
  if (hay.includes("gel-kapa") || hay.includes("migren")) return "head";
  return null;
}

function isPackageProduct(product: Product) {
  return PACKAGE_PATTERN.test(product.name) || PACKAGE_PATTERN.test(product.slug);
}

function hasProductImage(product: Product) {
  return product.images.some((image) => image.src);
}

/**
 * Related products stay inside the shopper's category family.
 * Do not backfill from the rest of the catalog: that is what put neck tools
 * on a bracelet page when the same-category list was short.
 */
export function pickRelatedProducts(
  product: Product,
  products: Product[],
): Product[] {
  const eligible = products.filter(
    (item) =>
      item.id !== product.id &&
      item.slug !== product.slug &&
      !isPackageProduct(item) &&
      hasProductImage(item),
  );
  const picked: Product[] = [];
  const seen = new Set<number>();

  const take = (items: Product[]) => {
    for (const item of items) {
      if (picked.length >= RELATED_LIMIT) return;
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      picked.push(item);
    }
  };

  const group = productGroup(product);
  if (group) {
    for (const next of GROUP_CHAIN[group]) {
      take(eligible.filter((item) => productGroup(item) === next));
    }
    return picked;
  }

  const slugs = categorySlugSet(product);
  take(
    eligible.filter((item) =>
      item.categories.some((category) => slugs.has(category.slug)),
    ),
  );
  return picked;
}
