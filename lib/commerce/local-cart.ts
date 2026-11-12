import type { Cart, CartCoupon, CartItem } from "@/lib/woocommerce/types";

export type CartProductSnapshot = {
  id: number;
  name: string;
  slug: string;
  price: number;
  regularPrice: number;
  image: string;
};

export function emptyCart(): Cart {
  return {
    items: [],
    itemCount: 0,
    subtotal: 0,
    discount: 0,
    coupon: null,
    shippingTotal: 0,
    total: 0,
    currency: "EUR",
  };
}

/** Upper bounds for anything a browser can put into the cart. */
export const MAX_LINE_QUANTITY = 99;
export const MAX_CART_LINES = 40;

function roundMoney(value: number) {
  return Math.round(value * 100) / 100;
}

/** Whole number between 0 and the per-line maximum; anything else becomes 0. */
export function clampQuantity(value: unknown): number {
  const quantity = Math.floor(Number(value));
  if (!Number.isFinite(quantity) || quantity < 0) return 0;
  return Math.min(quantity, MAX_LINE_QUANTITY);
}

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.slice(0, max) : "";
}

function amount(value: unknown): number | null {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

function idList(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((entry) => Number(entry))
    .filter((entry) => Number.isInteger(entry) && entry > 0)
    .slice(0, 200);
}

/** Cart lines from an untrusted source (the cart cookie), rebuilt field by field. */
export function sanitizeCartItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const items: CartItem[] = [];

  for (const entry of raw) {
    if (items.length >= MAX_CART_LINES) break;
    if (!entry || typeof entry !== "object") continue;
    const row = entry as Record<string, unknown>;

    const id = Number(row.id);
    const quantity = clampQuantity(row.quantity);
    const price = amount(row.price);
    if (!Number.isInteger(id) || id <= 0 || quantity < 1 || price === null) {
      continue;
    }

    items.push({
      key: text(row.key, 80) || `local-${id}`,
      id,
      quantity,
      name: text(row.name, 200),
      slug: text(row.slug, 200),
      price,
      regularPrice: amount(row.regularPrice) ?? price,
      image: text(row.image, 600),
      lineTotal: roundMoney(price * quantity),
    });
  }

  return items;
}

/** Coupon from an untrusted source. Used for display; checkout looks it up again. */
export function sanitizeCartCoupon(raw: unknown): CartCoupon | null {
  if (!raw || typeof raw !== "object") return null;
  const row = raw as Record<string, unknown>;
  const code = text(row.code, 64).trim();
  if (!code) return null;

  const discountType =
    row.discountType === "fixed_cart" || row.discountType === "fixed_product"
      ? row.discountType
      : "percent";

  return {
    code,
    discountType,
    amount: amount(row.amount) ?? 0,
    productIds: idList(row.productIds),
    excludedProductIds: idList(row.excludedProductIds),
    excludeSaleItems: row.excludeSaleItems === true,
    minimumAmount: amount(row.minimumAmount) ?? 0,
    maximumAmount: amount(row.maximumAmount) ?? 0,
    freeShipping: row.freeShipping === true,
  };
}

function eligibleLines(items: CartItem[], coupon: CartCoupon) {
  return items.filter((item) => {
    if (coupon.productIds.length > 0 && !coupon.productIds.includes(item.id)) {
      return false;
    }
    if (coupon.excludedProductIds.includes(item.id)) return false;
    if (coupon.excludeSaleItems && item.regularPrice > item.price) return false;
    return true;
  });
}

/** Discount for a coupon already accepted by the shop. */
export function couponDiscount(items: CartItem[], coupon: CartCoupon): number {
  const lines = eligibleLines(items, coupon);
  const subtotal = lines.reduce((sum, item) => sum + item.lineTotal, 0);
  if (subtotal <= 0 || coupon.amount <= 0) return 0;

  if (coupon.discountType === "percent") {
    return roundMoney(Math.min(subtotal, (subtotal * coupon.amount) / 100));
  }
  if (coupon.discountType === "fixed_product") {
    const quantity = lines.reduce((sum, item) => sum + item.quantity, 0);
    return roundMoney(Math.min(subtotal, coupon.amount * quantity));
  }
  return roundMoney(Math.min(subtotal, coupon.amount));
}

export function recalculateCart(
  items: CartItem[],
  coupon: CartCoupon | null = null,
): Cart {
  const subtotal = roundMoney(items.reduce((sum, item) => sum + item.lineTotal, 0));
  let active = coupon;
  if (
    active &&
    ((active.minimumAmount > 0 && subtotal < active.minimumAmount) ||
      (active.maximumAmount > 0 && subtotal > active.maximumAmount))
  ) {
    active = null;
  }
  const discount = active ? couponDiscount(items, active) : 0;
  if (active && discount <= 0 && !active.freeShipping) active = null;

  return {
    items,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
    discount: active ? discount : 0,
    coupon: active,
    shippingTotal: 0,
    total: roundMoney(Math.max(0, subtotal - (active ? discount : 0))),
    currency: "EUR",
  };
}

/** Instant cart add using product snapshot — no catalog fetch. */
export function addToLocalCartFast(
  current: Cart,
  product: CartProductSnapshot,
  quantity: number,
): Cart {
  const existing = current.items.find((i) => i.id === product.id);
  const items = existing
    ? current.items.map((i) => {
        if (i.id !== product.id) return i;
        const next = Math.min(i.quantity + quantity, MAX_LINE_QUANTITY);
        return { ...i, quantity: next, lineTotal: i.price * next };
      })
    : [
        ...current.items,
        {
          key: `local-${product.id}`,
          id: product.id,
          quantity,
          name: product.name,
          slug: product.slug,
          price: product.price,
          regularPrice: product.regularPrice,
          image: product.image,
          lineTotal: product.price * quantity,
        },
      ];

  return recalculateCart(items, current.coupon ?? null);
}

export function updateLocalCartItem(
  current: Cart,
  key: string,
  requested: number,
): Cart {
  const quantity = clampQuantity(requested);
  const items = current.items
    .map((i) =>
      i.key === key
        ? { ...i, quantity, lineTotal: i.price * quantity }
        : i,
    )
    .filter((i) => i.quantity > 0);

  return recalculateCart(items, current.coupon ?? null);
}

export function removeLocalCartItem(current: Cart, key: string): Cart {
  return recalculateCart(
    current.items.filter((i) => i.key !== key),
    current.coupon ?? null,
  );
}
