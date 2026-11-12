import type {
  Cart,
  CartItem,
  ShippingRateOption,
  StoreCart,
  StoreCheckoutResponse,
} from "./types";
import { isWooCommerceConfigured } from "./client";
import { getProducts } from "./products";
import {
  addToLocalCartFast,
  emptyCart as emptyLocalCart,
  recalculateCart,
  removeLocalCartItem,
  sanitizeCartCoupon,
  sanitizeCartItems,
  updateLocalCartItem,
  type CartProductSnapshot,
} from "@/lib/commerce/local-cart";

const CART_COOKIE = "magushop_cart";

export type { CartProductSnapshot };
export {
  addToLocalCartFast,
  removeLocalCartItem,
  updateLocalCartItem,
};

export interface StoreApiSession {
  cartToken?: string;
  nonce?: string;
}

export function parseLocalCart(raw: string | undefined): Cart {
  if (!raw) {
    return emptyCart();
  }
  try {
    const parsed = JSON.parse(raw) as { items?: unknown; coupon?: unknown } | null;
    if (!parsed || typeof parsed !== "object") return emptyCart();
    // The cookie is editable in the browser, so every field is rebuilt.
    return recalculateCart(
      sanitizeCartItems(parsed.items),
      sanitizeCartCoupon(parsed.coupon),
    );
  } catch {
    return emptyCart();
  }
}

export function emptyCart(): Cart {
  return emptyLocalCart();
}

function minorUnitDivisor(storeCart: StoreCart): number {
  const minor = storeCart.totals.currency_minor_unit;
  return 10 ** (typeof minor === "number" ? minor : 2);
}

export function mapStoreCartTotals(storeCart: StoreCart) {
  const div = minorUnitDivisor(storeCart);
  return {
    subtotal: parseInt(storeCart.totals.total_items || "0", 10) / div,
    shipping: parseInt(storeCart.totals.total_shipping || "0", 10) / div,
    fees: parseInt(storeCart.totals.total_fees || "0", 10) / div,
    total: parseInt(storeCart.totals.total_price || "0", 10) / div,
    currency: storeCart.totals.currency_code || "EUR",
  };
}

/**
 * Amount to charge, in minor units.
 * A free-shipping coupon does not remove WooCommerce's flat rate, so that
 * shipping and its tax are taken off the Store API total.
 */
export function payableMinorUnits(
  storeCart: StoreCart,
  waiveShipping = false,
): number {
  const total = parseInt(storeCart.totals.total_price || "0", 10);
  if (!Number.isFinite(total)) return 0;
  if (!waiveShipping) return Math.max(0, total);

  const shipping = parseInt(storeCart.totals.total_shipping || "0", 10);
  const shippingTax = parseInt(storeCart.totals.total_shipping_tax || "0", 10);
  const shippingMinor = Number.isFinite(shipping) ? shipping : 0;
  const shippingTaxMinor = Number.isFinite(shippingTax) ? shippingTax : 0;
  return Math.max(0, total - shippingMinor - shippingTaxMinor);
}

export function mapStoreCart(storeCart: StoreCart): Cart {
  const div = minorUnitDivisor(storeCart);
  const items: CartItem[] = storeCart.items.map((item) => ({
    key: item.key,
    id: item.id,
    quantity: item.quantity,
    name: item.name,
    slug: item.slug,
    price: parseInt(item.prices.price, 10) / div,
    regularPrice: parseInt(item.prices.regular_price, 10) / div,
    image: item.images[0]?.src ?? "",
    lineTotal: parseInt(item.totals.line_total, 10) / div,
  }));

  const totals = mapStoreCartTotals(storeCart);

  return {
    items,
    itemCount: storeCart.items_count,
    subtotal: totals.subtotal,
    shippingTotal: totals.shipping,
    total: totals.total,
    currency: totals.currency,
  };
}

function extractSession(res: Response, current: StoreApiSession = {}): StoreApiSession {
  const cartToken = res.headers.get("Cart-Token") ?? current.cartToken;
  const nonce =
    res.headers.get("Nonce") ??
    res.headers.get("X-WC-Store-API-Nonce") ??
    current.nonce;

  return {
    cartToken: cartToken ?? undefined,
    nonce: nonce ?? undefined,
  };
}

function sessionHeaders(session: StoreApiSession): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (session.cartToken) {
    headers["Cart-Token"] = session.cartToken;
  }
  if (session.nonce) {
    headers["Nonce"] = session.nonce;
    headers["X-WC-Store-API-Nonce"] = session.nonce;
  }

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

  const nextSession = extractSession(res, session);
  const errorBody = !res.ok ? await res.text().catch(() => "") : "";

  // PayPal (ppcp) often returns HTTP 400 with a created order + redirect payload.
  // Treat that as a usable checkout response so we can send the shopper to pay.
  if (!res.ok && endpoint.startsWith("checkout") && options.method === "POST") {
    try {
      const parsed = JSON.parse(errorBody) as {
        order_id?: number;
        order_key?: string;
        payment_result?: StoreCheckoutResponse["payment_result"];
      };
      if (parsed.order_id) {
        return {
          data: parsed as T,
          session: nextSession,
        };
      }
    } catch {
      // Fall through to normal error.
    }
    throw new StoreApiError(res.status, errorBody);
  }

  if (!res.ok) {
    throw new StoreApiError(res.status, errorBody);
  }

  const data = (await res.json()) as T;
  return { data, session: nextSession };
}

export class StoreApiError extends Error {
  status: number;
  code: string;
  rawBody: string;

  constructor(status: number, errorBody: string) {
    super(formatStoreApiError(status, errorBody));
    this.name = "StoreApiError";
    this.status = status;
    this.rawBody = errorBody;
    try {
      const parsed = JSON.parse(errorBody) as { code?: string };
      this.code = parsed.code ?? "";
    } catch {
      this.code = "";
    }
  }
}

/** Turn raw Store API error bodies into readable Slovenian messages. */
export function formatStoreApiError(status: number, errorBody: string): string {
  try {
    const parsed = JSON.parse(errorBody) as {
      code?: string;
      message?: string;
      data?: { params?: Record<string, string> };
    };

    const code = parsed.code ?? "";
    const message = (parsed.message ?? "").trim();

    if (code === "woocommerce_rest_cart_empty") {
      return "Košarica je prazna. Dodajte izdelek in poskusite znova.";
    }
    if (code === "woocommerce_rest_checkout_payment_method_disabled") {
      return "Izbrani način plačila ni na voljo za to dostavo. Izberite drug način plačila.";
    }
    if (code === "woocommerce_rest_invalid_address") {
      return "Naslov za dostavo ni veljaven. Preverite poštno številko in mesto.";
    }
    if (code.includes("shipping")) {
      return "Težava z dostavo. Posodobite način dostave in poskusite znova.";
    }
    if (message) {
      // WooCommerce messages can carry markup; the shopper gets plain text.
      const plain = message.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
      if (plain) return plain.slice(0, 300);
    }
  } catch {
    // Fall through.
  }

  // The raw body stays on the error object for server logs only.
  return "Trgovina trenutno ne odgovarja. Poskusite znova čez nekaj minut.";
}

export async function applyStoreCoupon(
  session: StoreApiSession,
  code: string,
): Promise<{ cart: StoreCart; session: StoreApiSession }> {
  try {
    const { data, session: nextSession } = await storeApiFetch<StoreCart>(
      "cart/apply-coupon",
      { method: "POST", body: JSON.stringify({ code }) },
      session,
    );
    return { cart: data, session: nextSession };
  } catch (error) {
    const already =
      error instanceof StoreApiError &&
      /already been applied|already applied|že uveljav|že uporab|coupon_already_applied/i.test(
        `${error.code} ${error.message} ${error.rawBody}`,
      );
    if (!already) throw error;
    const { data, session: nextSession } = await storeApiFetch<StoreCart>(
      "cart",
      {},
      session,
    );
    return { cart: data, session: nextSession };
  }
}

export async function bootstrapStoreSession(): Promise<StoreApiSession> {
  const { session } = await storeApiFetch<StoreCart>("cart");
  return session;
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
  let currentSession =
    session.cartToken ? session : await bootstrapStoreSession();

  if (items.length === 0) {
    const { data, session: nextSession } = await storeApiFetch<StoreCart>(
      "cart",
      {},
      currentSession,
    );
    return { cart: data, session: nextSession };
  }

  try {
    const { session: clearedSession } = await storeApiFetch<StoreCart>(
      "cart/items",
      { method: "DELETE" },
      currentSession,
    );
    currentSession = clearedSession;
  } catch {
    // Cart may already be empty on a fresh session.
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

type CustomerAddress = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  postcode: string;
  city: string;
};

function toWcAddress(address: CustomerAddress) {
  return {
    first_name: address.firstName,
    last_name: address.lastName,
    company: "",
    address_1: address.address,
    address_2: "",
    city: address.city,
    state: "",
    postcode: address.postcode,
    country: "SI",
    email: address.email,
    phone: address.phone,
  };
}

export async function updateStoreCustomer(
  session: StoreApiSession,
  address: CustomerAddress,
): Promise<{ cart: StoreCart; session: StoreApiSession }> {
  const wcAddress = toWcAddress(address);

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

/**
 * Resolve available payment gateway IDs for the current Store API session.
 * Prefer cart.payment_methods; avoid extra round-trips when already known.
 * Empty array from WC after shipping is treated as "unknown" for headless —
 * callers should fall back to REST enabled gateways.
 */
export async function resolvePaymentMethodIds(
  session: StoreApiSession,
  cart?: StoreCart,
  previousIds: string[] = [],
): Promise<{
  paymentMethodIds: string[];
  session: StoreApiSession;
  cart: StoreCart | null;
}> {
  if (cart?.payment_methods && cart.payment_methods.length > 0) {
    return {
      paymentMethodIds: cart.payment_methods,
      session,
      cart,
    };
  }

  if (previousIds.length > 0) {
    return {
      paymentMethodIds: previousIds,
      session,
      cart: cart ?? null,
    };
  }

  // One cheap cart refresh — skip checkout GET (often slow / empty headless).
  try {
    const { data, session: nextSession } = await storeApiFetch<StoreCart>(
      "cart",
      {},
      session,
    );
    if (data.payment_methods && data.payment_methods.length > 0) {
      return {
        paymentMethodIds: data.payment_methods,
        session: nextSession,
        cart: data,
      };
    }
    return {
      paymentMethodIds: [],
      session: nextSession,
      cart: data,
    };
  } catch {
    return {
      paymentMethodIds: [],
      session,
      cart: cart ?? null,
    };
  }
}

export function extractShippingRates(storeCart: StoreCart): ShippingRateOption[] {
  const rates: ShippingRateOption[] = [];
  const div = minorUnitDivisor(storeCart);

  for (const pkg of storeCart.shipping_rates ?? []) {
    for (const rate of pkg.shipping_rates ?? []) {
      rates.push({
        rateId: rate.rate_id,
        packageId: pkg.package_id,
        name: rate.name,
        description: rate.description || rate.delivery_time || "",
        price: parseInt(rate.price, 10) / div,
        currency: rate.currency_code,
      });
    }
  }

  return rates;
}

export const WC_SESSION_COOKIE = "magushop_wc_session";

export function readWcSession(raw: string | undefined): StoreApiSession {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as StoreApiSession;
    return {
      cartToken: parsed.cartToken || undefined,
      nonce: parsed.nonce || undefined,
    };
  } catch {
    return {};
  }
}

export function serializeWcSession(session: StoreApiSession): string {
  return JSON.stringify({
    cartToken: session.cartToken ?? "",
    nonce: session.nonce ?? "",
  });
}

function sameLineItems(
  cart: StoreCart,
  items: Array<{ id: number; quantity: number }>,
): boolean {
  if (cart.items.length !== items.length) return false;
  const counts = new Map<number, number>();
  for (const item of cart.items) {
    counts.set(item.id, (counts.get(item.id) ?? 0) + item.quantity);
  }
  for (const item of items) {
    if (counts.get(item.id) !== item.quantity) return false;
    counts.delete(item.id);
  }
  return counts.size === 0;
}

function addressMatches(cart: StoreCart, address: CustomerAddress): boolean {
  const shipping = cart.shipping_address;
  if (!shipping?.postcode || !shipping.city || !shipping.address_1) return false;
  const norm = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");
  return (
    shipping.postcode.replace(/\s/g, "") === address.postcode.replace(/\s/g, "") &&
    norm(shipping.city) === norm(address.city) &&
    norm(shipping.address_1) === norm(address.address)
  );
}

function selectedRateId(cart: StoreCart): string | undefined {
  for (const pkg of cart.shipping_rates ?? []) {
    const selected = pkg.shipping_rates?.find((rate) => rate.selected);
    if (selected) return selected.rate_id;
  }
  return undefined;
}

function isStaleSession(error: unknown): boolean {
  if (!(error instanceof StoreApiError)) return false;
  return (
    error.status === 401 ||
    error.status === 403 ||
    /nonce|cart.token|expired/i.test(error.message)
  );
}

type BatchOp = {
  path: string;
  method: "POST" | "DELETE";
  body?: unknown;
};

/** One WordPress boot for several cart mutations. Subrequests share Cart-Token. */
async function storeApiBatch(
  operations: BatchOp[],
  session: StoreApiSession,
): Promise<{ cart: StoreCart; session: StoreApiSession }> {
  const subHeaders: Record<string, string> = {};
  if (session.cartToken) subHeaders["Cart-Token"] = session.cartToken;
  if (session.nonce) subHeaders.Nonce = session.nonce;

  const { data, session: nextSession } = await storeApiFetch<{
    responses?: Array<{ status: number; body: StoreCart }>;
  }>(
    "batch",
    {
      method: "POST",
      body: JSON.stringify({
        requests: operations.map((operation) => ({
          path: `/wc/store/v1/${operation.path}`,
          method: operation.method,
          body: operation.body ?? {},
          headers: subHeaders,
        })),
      }),
    },
    session,
  );

  const responses = data.responses ?? [];
  if (responses.length === 0) {
    throw new StoreApiError(502, "Empty Store API batch response");
  }

  let cart: StoreCart | null = null;
  for (const response of responses) {
    if (response.status >= 400) {
      throw new StoreApiError(response.status, JSON.stringify(response.body));
    }
    cart = response.body;
  }

  if (!cart) {
    throw new StoreApiError(502, "Store API batch did not return a cart");
  }

  return { cart, session: nextSession.cartToken ? nextSession : session };
}

async function loadStoreCart(session: StoreApiSession): Promise<{
  cart: StoreCart;
  session: StoreApiSession;
}> {
  const current = session.cartToken ? session : await bootstrapStoreSession();
  const { data, session: nextSession } = await storeApiFetch<StoreCart>(
    "cart",
    {},
    current,
  );
  return { cart: data, session: nextSession };
}

async function alignStoreCart(
  items: Array<{ id: number; quantity: number }>,
  address: CustomerAddress,
  session: StoreApiSession,
  preferredRateId?: string,
): Promise<{
  cart: StoreCart;
  rates: ShippingRateOption[];
  paymentMethodIds: string[];
  session: StoreApiSession;
}> {
  let { cart, session: current } = await loadStoreCart(session);
  const rebuilt = !sameLineItems(cart, items);
  const needsCustomer = rebuilt || !addressMatches(cart, address);

  if (rebuilt || needsCustomer) {
    const operations: BatchOp[] = [];
    if (rebuilt && cart.items.length > 0) {
      operations.push({ path: "cart/items", method: "DELETE" });
    }
    if (rebuilt) {
      for (const item of items) {
        operations.push({
          path: "cart/add-item",
          method: "POST",
          body: { id: item.id, quantity: item.quantity },
        });
      }
    }
    if (needsCustomer) {
      const wcAddress = toWcAddress(address);
      operations.push({
        path: "cart/update-customer",
        method: "POST",
        body: {
          billing_address: wcAddress,
          shipping_address: wcAddress,
        },
      });
    }

    if (operations.length > 0) {
      try {
        const batched = await storeApiBatch(operations, current);
        cart = batched.cart;
        current = batched.session;
      } catch {
        if (rebuilt) {
          const synced = await syncCartToStore(items, current);
          cart = synced.cart;
          current = synced.session;
        }
        if (needsCustomer) {
          const updated = await updateStoreCustomer(current, address);
          cart = updated.cart;
          current = updated.session;
        }
      }
    }
  }

  if (preferredRateId && selectedRateId(cart) !== preferredRateId) {
    const picked = pickShippingRate(cart, undefined, preferredRateId);
    if (picked) {
      const selected = await selectStoreShippingRate(
        current,
        picked.packageId,
        picked.rateId,
      );
      cart = selected.cart;
      current = selected.session;
    }
  }

  return {
    cart,
    rates: extractShippingRates(cart),
    paymentMethodIds: cart.payment_methods ?? [],
    session: current,
  };
}

const alignInflight = new Map<
  string,
  Promise<{
    cart: StoreCart;
    rates: ShippingRateOption[];
    paymentMethodIds: string[];
    session: StoreApiSession;
  }>
>();

export async function fetchStoreShippingRates(
  items: Array<{ id: number; quantity: number }>,
  address: CustomerAddress,
  session: StoreApiSession = {},
  preferredRateId?: string,
): Promise<{
  cart: StoreCart;
  rates: ShippingRateOption[];
  paymentMethodIds: string[];
  session: StoreApiSession;
}> {
  const key = JSON.stringify({
    items,
    postcode: address.postcode,
    city: address.city,
    address: address.address,
    preferredRateId: preferredRateId ?? "",
    cartToken: session.cartToken ?? "",
  });
  const pending = alignInflight.get(key);
  if (pending) return pending;

  const promise = (async () => {
    try {
      return await alignStoreCart(items, address, session, preferredRateId);
    } catch (error) {
      if (!session.cartToken || !isStaleSession(error)) throw error;
      return alignStoreCart(items, address, {}, preferredRateId);
    }
  })().finally(() => {
    alignInflight.delete(key);
  });

  alignInflight.set(key, promise);
  return promise;
}

/**
 * Shipping-method change only. Skips rebuilding the cart when the token is known.
 */
export async function selectCheckoutRate(
  session: StoreApiSession,
  packageId: number,
  rateId: string,
): Promise<{
  cart: StoreCart;
  rates: ShippingRateOption[];
  paymentMethodIds: string[];
  session: StoreApiSession;
}> {
  const selected = await selectStoreShippingRate(session, packageId, rateId);
  return {
    cart: selected.cart,
    rates: extractShippingRates(selected.cart),
    paymentMethodIds: selected.cart.payment_methods ?? [],
    session: selected.session,
  };
}

export function pickShippingRate(
  storeCart: StoreCart,
  shippingMethod?: string,
  shippingRateId?: string,
): { packageId: number; rateId: string } | null {
  if (shippingRateId && !shippingRateId.startsWith("local-") && !shippingRateId.startsWith("preview-")) {
    for (const pkg of storeCart.shipping_rates ?? []) {
      const rate = pkg.shipping_rates?.find((r) => r.rate_id === shippingRateId);
      if (rate) {
        return { packageId: pkg.package_id, rateId: rate.rate_id };
      }
    }
  }

  for (const pkg of storeCart.shipping_rates ?? []) {
    const selected = pkg.shipping_rates?.find((rate) => rate.selected);
    if (selected) {
      return { packageId: pkg.package_id, rateId: selected.rate_id };
    }
  }

  const packages = storeCart.shipping_rates ?? [];
  if (packages.length === 0) return null;

  const pkg = packages[0];
  const rates = pkg.shipping_rates ?? [];
  if (rates.length === 0) return null;

  const normalized = (shippingMethod ?? "").toLowerCase();
  const aliases: Record<string, string[]> = {
    posta: ["pošta", "posta", "post", "slovenije"],
    gls: ["gls"],
  };
  const terms = aliases[normalized] ?? [normalized];

  const match =
    rates.find((rate) =>
      terms.some(
        (term) =>
          rate.name.toLowerCase().includes(term) ||
          rate.method_id.toLowerCase().includes(term),
      ),
    ) ??
    rates.find((rate) => rate.selected) ??
    rates[0];

  return { packageId: pkg.package_id, rateId: match.rate_id };
}

export async function processStoreCheckout(
  session: StoreApiSession,
  address: CustomerAddress,
  paymentMethod: string,
  paymentData: Array<{ key: string; value: string }> = [],
): Promise<{ data: StoreCheckoutResponse; session: StoreApiSession }> {
  const wcAddress = toWcAddress(address);

  const baseBody = {
    billing_address: wcAddress,
    shipping_address: wcAddress,
    payment_method: paymentMethod,
    ...(paymentData.length > 0 ? { payment_data: paymentData } : {}),
    customer_note: "",
    create_account: false,
  };

  // MailPoet / other plugins disagree on extensions shape — try several payloads.
  const attempts: Array<Record<string, unknown>> = [
    { ...baseBody, extensions: { mailpoet: { optin: false } } },
    { ...baseBody, extensions: {} },
    baseBody,
    { ...baseBody, extensions: { mailpoet: { optin: true } } },
  ];

  let lastError: unknown;

  for (const body of attempts) {
    try {
      const { data, session: nextSession } =
        await storeApiFetch<StoreCheckoutResponse>(
          "checkout",
          {
            method: "POST",
            body: JSON.stringify(body),
          },
          session,
        );
      return { data, session: nextSession };
    } catch (error) {
      lastError = error;
      const raw =
        error instanceof StoreApiError
          ? error.rawBody
          : error instanceof Error
            ? error.message
            : "";
      // Only continue retries for extension / MailPoet validation issues.
      if (!/mailpoet|extensions|rest_invalid_param/i.test(raw)) {
        throw error;
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("Checkout failed");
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

  return recalculateCart(cartItems);
}

export async function addToLocalCart(
  current: Cart,
  productId: number,
  quantity: number,
  snapshot?: CartProductSnapshot,
): Promise<Cart> {
  if (snapshot && snapshot.id === productId) {
    return addToLocalCartFast(current, snapshot, quantity);
  }

  const existing = current.items.find((i) => i.id === productId);
  if (existing) {
    return updateLocalCartItem(
      current,
      existing.key,
      existing.quantity + quantity,
    );
  }

  const items = [
    ...current.items.map((i) => ({ id: i.id, quantity: i.quantity })),
    { id: productId, quantity },
  ];

  const built = await buildLocalCart(items);
  return recalculateCart(built.items, current.coupon ?? null);
}

export { CART_COOKIE };
