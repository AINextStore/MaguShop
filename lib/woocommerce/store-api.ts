import type { Cart, CartItem, StoreCart } from "./types";
import { isWooCommerceConfigured } from "./client";
import { getProductBySlug, getProducts } from "./products";

const CART_COOKIE = "magushop_cart";

export function parseLocalCart(raw: string | undefined): Cart {
  if (!raw) {
    return emptyCart();
  }
  try {
    const parsed = JSON.parse(raw) as Cart;
    return parsed.items ? parsed : emptyCart();
  } catch {
    return emptyCart();
  }
}

export function emptyCart(): Cart {
  return {
    items: [],
    itemCount: 0,
    subtotal: 0,
    total: 0,
    currency: "EUR",
  };
}

export function mapStoreCart(storeCart: StoreCart): Cart {
  const items: CartItem[] = storeCart.items.map((item) => ({
    key: item.key,
    id: item.id,
    quantity: item.quantity,
    name: item.name,
    slug: item.slug,
    price: parseInt(item.prices.price, 10) / 100,
    regularPrice: parseInt(item.prices.regular_price, 10) / 100,
    image: item.images[0]?.src ?? "",
    lineTotal: parseInt(item.totals.line_total, 10) / 100,
  }));

  return {
    items,
    itemCount: storeCart.items_count,
    subtotal: parseInt(storeCart.totals.total_items, 10) / 100,
    total: parseInt(storeCart.totals.total_price, 10) / 100,
    currency: storeCart.totals.currency_code,
  };
}

async function storeApiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
  cookieHeader?: string,
): Promise<T> {
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const res = await fetch(`${baseUrl}/wp-json/wc/store/v1/${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(cookieHeader ? { Cookie: cookieHeader } : {}),
      ...options.headers,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Store API error: ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export async function getStoreCart(cookieHeader?: string): Promise<Cart> {
  if (!isWooCommerceConfigured()) {
    return emptyCart();
  }
  try {
    const data = await storeApiFetch<StoreCart>("cart", {}, cookieHeader);
    return mapStoreCart(data);
  } catch {
    return emptyCart();
  }
}

export async function buildLocalCart(
  items: Array<{ id: number; quantity: number }>,
): Promise<Cart> {
  const products = await getProducts();
  const cartItems: CartItem[] = [];

  for (const item of items) {
    const product = products.find((p) => p.id === item.id);
    if (!product) continue;

    cartItems.push({
      key: `local-${product.id}`,
      id: product.id,
      quantity: item.quantity,
      name: product.name,
      slug: product.slug,
      price: product.price,
      regularPrice: product.regularPrice,
      image: product.images[0]?.src ?? "",
      lineTotal: product.price * item.quantity,
    });
  }

  const subtotal = cartItems.reduce((sum, i) => sum + i.lineTotal, 0);

  return {
    items: cartItems,
    itemCount: cartItems.reduce((sum, i) => sum + i.quantity, 0),
    subtotal,
    total: subtotal,
    currency: "EUR",
  };
}

export async function addToLocalCart(
  current: Cart,
  productId: number,
  quantity: number,
): Promise<Cart> {
  const existing = current.items.find((i) => i.id === productId);
  const items = existing
    ? current.items.map((i) =>
        i.id === productId
          ? { id: i.id, quantity: i.quantity + quantity }
          : { id: i.id, quantity: i.quantity },
      )
    : [...current.items.map((i) => ({ id: i.id, quantity: i.quantity })), { id: productId, quantity }];

  return buildLocalCart(items);
}

export { CART_COOKIE };
