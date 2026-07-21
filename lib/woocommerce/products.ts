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

export async function getProductById(id: number): Promise<Product | null> {
  if (!isWooCommerceConfigured()) {
    return fallbackProducts.find((p) => p.id === id) ?? null;
  }

  try {
    const data = await wcFetch<WCProduct>(`products/${id}`, {
      next: {
        revalidate: revalidateTimes.product,
        tags: [cacheTags.products, `product-id:${id}`],
      },
    });
    if (!isPublishedWCProduct(data)) return null;
    return applyCanonicalProductSlug(mapWCProduct(data));
  } catch {
    return fallbackProducts.find((p) => p.id === id) ?? null;
  }
}

export async function getProductsByIds(ids: number[]): Promise<Product[]> {
  const uniqueIds = [...new Set(ids)];
  if (uniqueIds.length === 0) return [];

  if (!isWooCommerceConfigured()) {
    return fallbackProducts.filter((p) => uniqueIds.includes(p.id));
  }

  try {
    const data = await wcFetch<WCProduct[]>(
      `products?include=${uniqueIds.join(",")}&status=publish&per_page=${uniqueIds.length}`,
      {
        next: {
          revalidate: revalidateTimes.shop,
          tags: [cacheTags.products],
        },
      },
    );
    return data
      .filter(isPublishedWCProduct)
      .map(mapWCProduct)
      .map(applyCanonicalProductSlug);
  } catch {
    return fallbackProducts.filter((p) => uniqueIds.includes(p.id));
  }
}

export async function getProducts(): Promise<Product[]> {
  if (!isWooCommerceConfigured()) {
    return fallbackProducts;
  }

  try {
    const data = await wcFetch<WCProduct[]>(
      "products?status=publish&per_page=100",
      { next: { revalidate: revalidateTimes.shop, tags: [cacheTags.products] } },
    );
    return data.filter(isPublishedWCProduct).map(mapWCProduct).map(applyCanonicalProductSlug);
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

function resolveFeaturedCategories(
  fromApi: Array<{
    id: number;
    name: string;
    slug: string;
    description: string;
    count: number;
    image: Category["image"];
  }>,
): Category[] {
  const bySlug = new Map(fromApi.map((category) => [category.slug, category]));

  return featuredCategories.map((featured, index) => {
    const match = bySlug.get(featured.slug);

    if (match) {
      return {
        id: match.id,
        name: match.name,
        slug: match.slug,
        description: match.description || featured.description,
        count: match.count,
        image: match.image,
      };
    }

    return {
      id: index + 1,
      name: featured.name,
      slug: featured.slug,
      description: featured.description,
      count: 0,
      image: null,
    };
  });
}

export async function getCategories(): Promise<Category[]> {
  if (!isWooCommerceConfigured()) {
    return fallbackCategories;
  }

  try {
    const data = await wcFetch<
      Array<{
        id: number;
        name: string;
        slug: string;
        description: string;
        count: number;
        image: Category["image"];
        parent: number;
      }>
    >("products/categories?per_page=100", {
      next: {
        revalidate: revalidateTimes.category,
        tags: [cacheTags.categories],
      },
    });

    return resolveFeaturedCategories(data);
  } catch {
    return fallbackCategories;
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
