"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Cart } from "@/lib/woocommerce/types";
import {
  addToLocalCartFast,
  emptyCart,
  removeLocalCartItem,
  updateLocalCartItem,
  type CartProductSnapshot,
} from "@/lib/commerce/local-cart";

interface CartContextValue {
  cart: Cart;
  isLoading: boolean;
  isCartOpen: boolean;
  justAdded: boolean;
  openCart: () => void;
  closeCart: () => void;
  refreshCart: () => Promise<void>;
  addItem: (
    productId: number,
    quantity?: number,
    product?: CartProductSnapshot,
    options?: { openDrawer?: boolean },
  ) => Promise<void>;
  updateItem: (key: string, quantity: number) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
  applyCoupon: (code: string) => Promise<string | null>;
  removeCoupon: () => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>(emptyCart());
  const [isLoading, setIsLoading] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const cartRef = useRef(cart);
  const syncQueue = useRef(Promise.resolve());

  useEffect(() => {
    cartRef.current = cart;
  }, [cart]);

  const refreshCart = useCallback(async () => {
    try {
      const res = await fetch("/api/wc/cart/", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as Cart;
        setCart(data);
      }
    } catch {
      setCart(emptyCart());
    }
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      void refreshCart();
    }, 0);
    return () => window.clearTimeout(id);
  }, [refreshCart]);

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  /** Queue background syncs so rapid clicks stay ordered. */
  const enqueueSync = useCallback((task: () => Promise<void>) => {
    syncQueue.current = syncQueue.current
      .then(task)
      .catch(() => {
        // Ignore — UI already optimistic; next successful sync corrects.
      });
    return syncQueue.current;
  }, []);

  const syncMutation = useCallback(
    (method: string, body?: object) =>
      enqueueSync(async () => {
        setIsLoading(true);
        try {
          const res = await fetch("/api/wc/cart/", {
            method,
            headers: { "Content-Type": "application/json" },
            body: body ? JSON.stringify(body) : undefined,
          });
          if (res.ok) {
            const data = (await res.json()) as Cart;
            cartRef.current = data;
            setCart(data);
          } else {
            await refreshCart();
          }
        } catch {
          await refreshCart();
        } finally {
          setIsLoading(false);
        }
      }),
    [enqueueSync, refreshCart],
  );

  const addItem = useCallback(
    async (
      productId: number,
      quantity = 1,
      product?: CartProductSnapshot,
      options?: { openDrawer?: boolean },
    ) => {
      const openDrawer = options?.openDrawer !== false;

      if (openDrawer) {
        setJustAdded(true);
        setIsCartOpen(true);
        window.setTimeout(() => setJustAdded(false), 1800);
      }

      const snapshot =
        product ??
        (() => {
          const existing = cartRef.current.items.find((i) => i.id === productId);
          if (!existing) return undefined;
          return {
            id: existing.id,
            name: existing.name,
            slug: existing.slug,
            price: existing.price,
            regularPrice: existing.regularPrice,
            image: existing.image,
          } satisfies CartProductSnapshot;
        })();

      if (snapshot) {
        const next = addToLocalCartFast(cartRef.current, snapshot, quantity);
        cartRef.current = next;
        setCart(next);
      }

      return syncMutation("POST", {
        productId,
        quantity,
        product: snapshot,
      });
    },
    [syncMutation],
  );

  const updateItem = useCallback(
    async (key: string, quantity: number) => {
      const next = updateLocalCartItem(cartRef.current, key, quantity);
      cartRef.current = next;
      setCart(next);
      return syncMutation("PATCH", { key, quantity });
    },
    [syncMutation],
  );

  const removeItem = useCallback(
    async (key: string) => {
      const next = removeLocalCartItem(cartRef.current, key);
      cartRef.current = next;
      setCart(next);
      return syncMutation("DELETE", { key });
    },
    [syncMutation],
  );

  const applyCoupon = useCallback(async (code: string) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/wc/coupon/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = (await res.json()) as Cart & { error?: string };
      if (!res.ok) return data.error ?? "Kode ni mogoče uporabiti.";
      cartRef.current = data;
      setCart(data);
      return null;
    } catch {
      return "Kode ni mogoče uporabiti.";
    } finally {
      setIsLoading(false);
    }
  }, []);

  const removeCoupon = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/wc/coupon/", { method: "DELETE" });
      if (res.ok) {
        const data = (await res.json()) as Cart;
        cartRef.current = data;
        setCart(data);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      cart,
      isLoading,
      isCartOpen,
      justAdded,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      refreshCart,
      addItem,
      updateItem,
      removeItem,
      applyCoupon,
      removeCoupon,
    }),
    [
      cart,
      isLoading,
      isCartOpen,
      justAdded,
      refreshCart,
      addItem,
      updateItem,
      removeItem,
      applyCoupon,
      removeCoupon,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
