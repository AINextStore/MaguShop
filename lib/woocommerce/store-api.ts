import type {
  Cart,
  CartItem,
  StoreCart,
  StoreCheckoutResponse,
} from "./types";
import { isWooCommerceConfigured } from "./client";
import { getProducts } from "./products";

const CART_COOKIE = "magushop_cart";

export interface StoreApiSession {
  cartToken?: string;
  nonce?: string;
  setCookie?: string;
}

export function parseLocalCart(raw: string | undefined): Cart {
  if (!raw) {
    return emptyCart();
  }
  try {
    const parsed = JSON.parse(raw) as Cart;
    return parsed.items ? normalizeCart(parsed) : emptyCart();
  } catch {
    return emptyCart();
  }
}

function normalizeCart(cart: Cart): Cart {
  return {
    ...cart,
    shippingTotal: cart.shippingTotal ?? 0,
  };
}

export function emptyCart(): Cart {
  return {
    items: [],
    itemCount: 0,
    subtotal: 0,
    shippingTotal: 0,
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

  const subtotal = parseInt(storeCart.totals.total_items, 10) / 100;
  const shippingTotal = storeCart.totals.total_shipping
    ? parseInt(storeCart.totals.total_shipping, 10) / 100
    : 0;

  return {
    items,
    itemCount: storeCart.items_count,
    subtotal,
    shippingTotal,
    total: parseInt(storeCart.totals.total_price, 10) / 100,
    currency: storeCart.totals.currency_code,
  };
}

function extractSession(res: Response): StoreApiSession {
  const session: StoreApiSession = {};
  const cartToken = res.headers.get("Cart-Token");
  const nonce = res.headers.get("Nonce") ?? res.headers.get("X-WC-Store-API-Nonce");
  const setCookie = res.headers.get("set-cookie") ?? undefined;

  if (cartToken) session.cartToken = cartToken;
  if (nonce) session.nonce = nonce;
  if (setCookie) session.setCookie = setCookie;

  return session;
}

function sessionHeaders(session: StoreApiSession): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (session.cartToken) headers["Cart-Token"] = session.cartToken;
  if (session.nonce) headers["Nonce"] = session.nonce;

  return headers;
}

async function storeApiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
  session: StoreApiSession = {},
): Promise<{ data: T; session: StoreApiSession }> {
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const res = await fetch(`${baseUrl}/wp-json/wc/store/v1/${endpoint}`, {
    ...options,
    headers: {
      ...sessionHeaders(session),
      ...options.headers,
    },
    cache: "no-store",
  });

  const nextSession = {
    ...session,
    ...extractSession(res),
  };

  if (!res.ok) {
    const errorBody = await res.text().catch(() => "");
    throw new Error(`Store API error: ${res.status} ${errorBody}`);
  }

  const data = (await res.json()) as T;
  return { data, session: nextSession };
}

export async function getStoreCart(session: StoreApiSession = {}): Promise<{
  cart: Cart;
  session: StoreApiSession;
}> {
  if (!isWooCommerceConfigured()) {
    return { cart: emptyCart(), session };
  }

  const { data, session: nextSession } = await storeApiFetch<StoreCart>(
    "cart",
    {},
    session,
  );
  return { cart: mapStoreCart(data), session: nextSession };
}

export async function syncCartToStore(
  items: Array<{ id: number; quantity: number }>,
  session: StoreApiSession = {},
): Promise<{ cart: StoreCart; session: StoreApiSession }> {
  let currentSession = session;

  try {
    const { session: clearedSession } = await storeApiFetch<StoreCart>(
      "cart/items",
      { method: "DELETE" },
      currentSession,
    );
    currentSession = clearedSession;
  } catch {
    // Fresh session or already empty cart — continue.
  }

  if (items.length === 0) {
    const { data, session: nextSession } = await storeApiFetch<StoreCart>(
      "cart",
      {},
      currentSession,
    );
    return { cart: data, session: nextSession };
  }

  let latestCart: StoreCart | null = null;

  for (const item of items) {
    const { data, session: nextSession } = await storeApiFetch<StoreCart>(
      "cart/add-item",
      {
        method: "POST",
        body: JSON.stringify({ id: item.id, quantity: item.quantity }),
      },
      currentSession,
    );
    latestCart = data;
    currentSession = nextSession;
  }

  return { cart: latestCart!, session: currentSession };
}

export async function updateStoreCustomer(
  session: StoreApiSession,
  address: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    postcode: string;
    city: string;
  },
): Promise<{ cart: StoreCart; session: StoreApiSession }> {
  const wcAddress = {
    first_name: address.firstName,
    last_name: address.lastName,
    email: address.email,
    phone: address.phone,
    address_1: address.address,
    postcode: address.postcode,
    city: address.city,
    country: "SI",
  };

  const { data, session: nextSession } = await storeApiFetch<StoreCart>(
    "cart/update-customer",
    {
      method: "POST",
      body: JSON.stringify({
        billing_address: wcAddress,
        shipping_address: wcAddress,
      }),
    },
    session,
  );

  return { cart: data, session: nextSession };
}

export async function selectStoreShippingRate(
  session: StoreApiSession,
  packageId: number,
  rateId: string,
): Promise<{ cart: StoreCart; session: StoreApiSession }> {
  const { data, session: nextSession } = await storeApiFetch<StoreCart>(
    "cart/select-shipping-rate",
    {
      method: "POST",
      body: JSON.stringify({ package_id: packageId, rate_id: rateId }),
    },
    session,
  );

  return { cart: data, session: nextSession };
}

export function pickShippingRate(
  storeCart: StoreCart,
  shippingMethod: string,
): { packageId: number; rateId: string } | null {
  const packages = storeCart.shipping_rates ?? [];
  if (packages.length === 0) return null;

  const pkg = packages[0];
  const rates = pkg.shipping_rates ?? [];
  if (rates.length === 0) return null;

  const normalized = shippingMethod.toLowerCase();
  const match =
    rates.find((rate) => rate.name.toLowerCase().includes(normalized)) ??
    rates.find((rate) => rate.method_id.toLowerCase().includes(normalized)) ??
    rates.find((rate) => rate.selected) ??
    rates[0];

  return { packageId: pkg.package_id, rateId: match.rate_id };
}

export async function processStoreCheckout(
  session: StoreApiSession,
  address: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    postcode: string;
    city: string;
  },
  paymentMethod: string,
): Promise<{ data: StoreCheckoutResponse; session: StoreApiSession }> {
  const wcAddress = {
    first_name: address.firstName,
    last_name: address.lastName,
    email: address.email,
    phone: address.phone,
    address_1: address.address,
    postcode: address.postcode,
    city: address.city,
    country: "SI",
  };

  const { data, session: nextSession } =
    await storeApiFetch<StoreCheckoutResponse>(
      "checkout",
      {
        method: "POST",
        body: JSON.stringify({
          billing_address: wcAddress,
          shipping_address: wcAddress,
          payment_method: paymentMethod,
          payment_data: [],
        }),
      },
      session,
    );

  return { data, session: nextSession };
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
    shippingTotal: 0,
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
    : [
        ...current.items.map((i) => ({ id: i.id, quantity: i.quantity })),
        { id: productId, quantity },
      ];

  return buildLocalCart(items);
}

export { CART_COOKIE };
