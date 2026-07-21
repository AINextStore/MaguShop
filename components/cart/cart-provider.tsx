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
import type { Cart, CartProductSnapshot } from "@/lib/woocommerce/types";
import { emptyCart, optimisticAddToCart } from "@/lib/woocommerce/store-api";

interface CartContextValue {
  cart: Cart;
  isLoading: boolean;
  addingProductId: number | null;
  isCartOpen: boolean;
  justAdded: boolean;
  openCart: () => void;
  closeCart: () => void;
  refreshCart: () => Promise<void>;
  addItem: (
    productId: number,
    quantity?: number,
    snapshot?: CartProductSnapshot,
  ) => Promise<void>;
  updateItem: (key: string, quantity: number) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>(emptyCart());
  const [isLoading, setIsLoading] = useState(false);
  const [addingProductId, setAddingProductId] = useState<number | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const cartRef = useRef(cart);

  useEffect(() => {
    cartRef.current = cart;
  }, [cart]);

  const refreshCart = useCallback(async () => {
    try {
      const res = await fetch("/api/wc/cart", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as Cart;
        setCart(data);
      }
    } catch {
      setCart(emptyCart());
    }
  }, []);

  useEffect(() => {
    void refreshCart();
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

  const mutateCart = useCallback(
    async (method: string, body?: object, options?: { silent?: boolean }) => {
      if (!options?.silent) {
        setIsLoading(true);
      }

      try {
        const res = await fetch("/api/wc/cart", {
          method,
          headers: { "Content-Type": "application/json" },
          body: body ? JSON.stringify(body) : undefined,
        });
        if (res.ok) {
          const data = (await res.json()) as Cart;
          setCart(data);
          return data;
        }
      } finally {
        if (!options?.silent) {
          setIsLoading(false);
        }
      }
      return null;
    },
    [],
  );

  const addItem = useCallback(
    async (
      productId: number,
      quantity = 1,
      snapshot?: CartProductSnapshot,
    ) => {
      const previousCart = cartRef.current;
      setAddingProductId(productId);
      setJustAdded(true);
      setIsCartOpen(true);

      if (snapshot) {
        setCart(optimisticAddToCart(previousCart, snapshot, quantity));
      }

      try {
        const data = await mutateCart(
          "POST",
          { productId, quantity },
          { silent: true },
        );
        if (data) {
          setCart(data);
        } else if (snapshot) {
          setCart(previousCart);
        }
      } catch {
        setCart(previousCart);
      } finally {
        setAddingProductId(null);
        setTimeout(() => setJustAdded(false), 2000);
      }
    },
    [mutateCart],
  );

  const updateItem = useCallback(
    async (key: string, quantity: number) => {
      await mutateCart("PATCH", { key, quantity });
    },
    [mutateCart],
  );

  const removeItem = useCallback(
    async (key: string) => {
      await mutateCart("DELETE", { key });
    },
    [mutateCart],
  );

  const value = useMemo(
    () => ({
      cart,
      isLoading,
      addingProductId,
      isCartOpen,
      justAdded,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      refreshCart,
      addItem,
      updateItem,
      removeItem,
    }),
    [
      cart,
      isLoading,
      addingProductId,
      isCartOpen,
      justAdded,
      refreshCart,
      addItem,
      updateItem,
      removeItem,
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
