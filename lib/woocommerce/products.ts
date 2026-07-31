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

async function wcFetch<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const key = process.env.WC_CONSUMER_KEY!;
  const secret = process.env.WC_CONSUMER_SECRET!;
  const auth = Buffer.from(`${key}:${secret}`).toString("base64");

  const res = await fetch(`${baseUrl}/wp-json/wc/v3/${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
    next: { tags: [cacheTags.products] },
  });

  if (!res.ok) {
    throw new Error(`WooCommerce API error: ${res.status} ${endpoint}`);
  }

  return res.json() as Promise<T>;
}

/** Fetch every published product (paginated — WC caps at 100/page). */
async function fetchAllPublishedProducts(): Promise<WCProduct[]> {
  const pageSize = 100;
  const all: WCProduct[] = [];
  let page = 1;

  while (page <= 20) {
    const batch = await wcFetch<WCProduct[]>(
      `products?status=publish&per_page=${pageSize}&page=${page}&orderby=date&order=desc`,
      { next: { revalidate: revalidateTimes.shop, tags: [cacheTags.products] } },
    );
    all.push(...batch);
    if (batch.length < pageSize) break;
    page += 1;
  }

  return all;
}

export async function getProducts(): Promise<Product[]> {
  if (!isWooCommerceConfigured()) {
    return fallbackProducts;
  }

  try {
    const data = await fetchAllPublishedProducts();
    return data
      .filter(isPublishedWCProduct)
      .map(mapWCProduct)
      .map(applyCanonicalProductSlug);
  } catch {
    return fallbackProducts;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const fetchSlug = resolveProductFetchSlug(slug);

  if (!isWooCommerceConfigured()) {
    const fallback =
      fallbackProducts.find((p) => p.slug === slug) ??
      fallbackProducts.find((p) => p.slug === fetchSlug);
    return fallback ? applyCanonicalProductSlug(fallback) : null;
  }

  try {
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
    return product
      ? applyCanonicalProductSlug(mapWCProduct(product))
      : null;
  } catch {
    const fallback =
      fallbackProducts.find((p) => p.slug === slug) ??
      fallbackProducts.find((p) => p.slug === fetchSlug);
    return fallback ? applyCanonicalProductSlug(fallback) : null;
  }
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
 * Featured categories first, then any other WC category that has products
 * (e.g. Darila). Counts are taken from the loaded product list so the shop
 * sidebar stays accurate even when WC category counts lag.
 */
function buildShopCategories(
  fromApi: WCCategoryRow[],
  products: Product[],
): Category[] {
  const bySlug = new Map(fromApi.map((category) => [category.slug, category]));
  const seen = new Set<string>();
  const result: Category[] = [];

  for (const [index, featured] of featuredCategories.entries()) {
    const match = bySlug.get(featured.slug);
    const count = countProductsInCategory(products, featured.slug);
    seen.add(featured.slug);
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
    if (count === 0 && cat.count === 0) continue;
    seen.add(cat.slug);
    result.push({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      count: count || cat.count,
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

export async function getCategories(
  products?: Product[],
): Promise<Category[]> {
  const productList = products ?? (await getProducts().catch(() => []));

  if (!isWooCommerceConfigured()) {
    return resolveFeaturedCategories(
      fallbackCategories.map((c) => ({ ...c, parent: 0 })),
      productList,
    );
  }

  try {
    const data = await wcFetch<WCCategoryRow[]>(
      "products/categories?per_page=100&hide_empty=false",
      {
        next: {
          revalidate: revalidateTimes.category,
          tags: [cacheTags.categories],
        },
      },
    );

    return resolveFeaturedCategories(data, productList);
  } catch {
    return resolveFeaturedCategories(
      fallbackCategories.map((c) => ({ ...c, parent: 0 })),
      productList,
    );
  }
}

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
