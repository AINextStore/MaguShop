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

function roundMoney(value: number) {
  return Math.round(value * 100) / 100;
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
    ? current.items.map((i) =>
        i.id === product.id
          ? {
              ...i,
              quantity: i.quantity + quantity,
              lineTotal: i.price * (i.quantity + quantity),
            }
          : i,
      )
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
  quantity: number,
): Cart {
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
