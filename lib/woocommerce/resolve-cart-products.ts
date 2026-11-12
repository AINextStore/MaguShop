import { recalculateCart } from "@/lib/commerce/local-cart";
import { CustomerError } from "@/lib/security/customer-error";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import type { Cart, CartItem } from "@/lib/woocommerce/types";

type WcProductRef = {
  id: number;
  slug?: string;
  status?: string;
};

/**
 * Landing pages can put a local placeholder id in the cart. Store API then
 * answers "Tega izdelka ni mogoče dodati v košarico." Replace those ids with
 * the published WooCommerce product that matches the slug.
 */
export async function resolveCartToStoreProducts(cart: Cart): Promise<Cart> {
  if (!isWooCommerceConfigured() || cart.items.length === 0) return cart;

  const items: CartItem[] = [];
  for (const item of cart.items) {
    const id = await resolveStoreProductId(item);
    items.push({ ...item, id, key: `local-${id}` });
  }

  return recalculateCart(items, cart.coupon ?? null);
}

async function resolveStoreProductId(item: CartItem): Promise<number> {
  const slugs = slugCandidates(item.slug);
  for (const slug of slugs) {
    const match = await fetchPublishedBySlug(slug);
    if (match) return match.id;
  }

  const byId = await fetchPublishedById(item.id);
  if (byId) return byId.id;

  throw new CustomerError(
    `Izdelka »${item.name}« ni v trgovini, zato ga ni mogoče dodati v naročilo. Osvežite stran in poskusite znova.`,
  );
}

function slugCandidates(slug: string): string[] {
  const trimmed = slug.trim();
  if (!trimmed) return [];
  const candidates = [trimmed];
  if (trimmed.endsWith("-magu")) {
    candidates.push(trimmed.slice(0, -"-magu".length));
  } else {
    candidates.push(`${trimmed}-magu`);
  }
  return [...new Set(candidates)];
}

async function wcGet<T>(path: string): Promise<T | null> {
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const key = process.env.WC_CONSUMER_KEY;
  const secret = process.env.WC_CONSUMER_SECRET;
  if (!baseUrl || !key || !secret) return null;

  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const res = await fetch(`${baseUrl}/wp-json/wc/v3/${path}`, {
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (res.status === 404) return null;
  if (!res.ok) return null;
  return (await res.json()) as T;
}

function isPublished(product: WcProductRef | null): product is WcProductRef {
  return Boolean(product && product.id && product.status !== "draft" && product.status !== "private" && product.status !== "trash");
}

async function fetchPublishedById(id: number): Promise<WcProductRef | null> {
  if (!Number.isFinite(id) || id <= 0) return null;
  const product = await wcGet<WcProductRef>(`products/${id}`);
  return isPublished(product) ? product : null;
}

async function fetchPublishedBySlug(slug: string): Promise<WcProductRef | null> {
  const products = await wcGet<WcProductRef[]>(
    `products?slug=${encodeURIComponent(slug)}&status=publish&per_page=1`,
  );
  const product = products?.[0];
  return product?.id ? product : null;
}
