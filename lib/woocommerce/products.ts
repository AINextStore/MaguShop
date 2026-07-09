import { cacheTags, revalidateTimes } from "@/lib/cache/tags";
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

export async function getProducts(): Promise<Product[]> {
  if (!isWooCommerceConfigured()) {
    return fallbackProducts;
  }

  try {
    const data = await wcFetch<WCProduct[]>(
      "products?status=publish&per_page=100",
      { next: { revalidate: revalidateTimes.shop, tags: [cacheTags.products] } },
    );
    return data.filter(isPublishedWCProduct).map(mapWCProduct);
  } catch {
    return fallbackProducts;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isWooCommerceConfigured()) {
    return fallbackProducts.find((p) => p.slug === slug) ?? null;
  }

  try {
    const data = await wcFetch<WCProduct[]>(
      `products?slug=${encodeURIComponent(slug)}&status=publish`,
      {
        next: {
          revalidate: revalidateTimes.product,
          tags: [cacheTags.product(slug)],
        },
      },
    );
    const product = data.find(isPublishedWCProduct);
    return product ? mapWCProduct(product) : null;
  } catch {
    return fallbackProducts.find((p) => p.slug === slug) ?? null;
  }
}

export async function getProductSlugs(): Promise<string[]> {
  const products = await getProducts();
  return products.map((p) => p.slug);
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
    >("products/categories?per_page=100&hide_empty=true", {
      next: {
        revalidate: revalidateTimes.category,
        tags: [cacheTags.categories],
      },
    });

    return data.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description,
      count: c.count,
      image: c.image,
    }));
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
