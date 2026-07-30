import type { Cart, CartItem } from "@/lib/woocommerce/types";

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
    shippingTotal: 0,
    total: 0,
    currency: "EUR",
  };
}

export function recalculateCart(items: CartItem[]): Cart {
  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
  return {
    items,
    itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    subtotal,
    shippingTotal: 0,
    total: subtotal,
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

  return recalculateCart(items);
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

  return recalculateCart(items);
}

export function removeLocalCartItem(current: Cart, key: string): Cart {
  return recalculateCart(current.items.filter((i) => i.key !== key));
}
