"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/hooks/use-cart";
import type { CartProductSnapshot } from "@/lib/commerce/local-cart";
import type { Product } from "@/lib/woocommerce/types";

type CartActions = {
  addItem: (
    productId: number,
    quantity?: number,
    product?: CartProductSnapshot,
    options?: { openDrawer?: boolean },
  ) => Promise<unknown>;
  removeItem: (key: string) => Promise<unknown>;
  updateItem: (key: string, quantity: number) => Promise<unknown>;
  closeCart: () => void;
};

type CartLine = {
  id: number;
  key: string;
  quantity: number;
  slug?: string;
  name?: string;
};

let focusChain: Promise<void> = Promise.resolve();

function enqueue(task: () => Promise<void>) {
  const run = focusChain.then(task, task);
  focusChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export function shopPhoto(product: Product, fallback: string) {
  const src = product.images[0]?.src ?? "";
  if (/magushop\.si|wp-content\/uploads/i.test(src)) return src;
  return fallback;
}

export function toCartSnapshot(
  product: Product,
  name: string,
  image: string,
): CartProductSnapshot {
  return {
    id: product.id,
    name,
    slug: product.slug,
    price: product.price,
    regularPrice: product.regularPrice || product.price,
    image,
  };
}

function isOtherBracelet(item: CartLine, productId: number) {
  if (item.id === productId) return false;
  const hay = `${item.slug ?? ""} ${item.name ?? ""}`.toLowerCase();
  return (
    /zapestnic/.test(hay) &&
    /hematit|ametist|labradorit|bakren|baker|energij|terapevts/.test(hay)
  );
}

/**
 * Leaves one bracelet in the cart: removes the other bracelets, then adds
 * this one if it is missing. Unrelated products stay.
 */
export function focusCartProduct(
  product: Product,
  snapshot: CartProductSnapshot,
  actions: CartActions,
  options?: { siblingIds?: number[]; isCurrent?: () => boolean },
) {
  const isCurrent = options?.isCurrent ?? (() => true);

  return enqueue(async () => {
    if (!isCurrent()) return;

    let items: CartLine[] = [];
    try {
      const res = await fetch("/api/wc/cart/", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { items?: CartLine[] };
        items = data.items ?? [];
      }
    } catch {
      items = [];
    }

    if (!isCurrent()) return;

    const siblingIds = options?.siblingIds;
    for (const item of items) {
      const remove = siblingIds
        ? siblingIds.includes(item.id) && item.id !== product.id
        : isOtherBracelet(item, product.id);
      if (remove) {
        await actions.removeItem(item.key);
      }
    }

    if (!isCurrent()) return;

    const current = items.find((item) => item.id === product.id);
    if (!current) {
      await actions.addItem(product.id, 1, snapshot, { openDrawer: false });
    } else if (current.quantity !== 1) {
      await actions.updateItem(current.key, 1);
    }

    actions.closeCart();
  });
}

export function useFocusedProduct(
  product: Product,
  name: string,
  image: string,
) {
  const { addItem, removeItem, updateItem, closeCart, cart } = useCart();
  const [ready, setReady] = useState(false);
  const snapshot = toCartSnapshot(product, name, image);

  useEffect(() => {
    let active = true;
    void focusCartProduct(product, snapshot, {
      addItem,
      removeItem,
      updateItem,
      closeCart,
    }).finally(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
    // Cart actions are stable enough; re-running on identity would double-add.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id, name, image]);

  useEffect(() => {
    if (cart.items.some((item) => item.id === product.id)) {
      setReady(true);
    }
  }, [cart.items, product.id]);

  return { ready, cart };
}
