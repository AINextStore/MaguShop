"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { useEffect } from "react";
import { FREE_SHIPPING_THRESHOLD } from "@/config/shipping";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    justAdded,
    closeCart,
    updateItem,
    removeItem,
    isLoading,
  } = useCart();

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cart.subtotal);
  const hasFreeShipping = cart.subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingProgress = Math.min(
    100,
    (cart.subtotal / FREE_SHIPPING_THRESHOLD) * 100,
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeCart();
    }
    if (isCartOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isCartOpen, closeCart]);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-brand-900/40 backdrop-blur-sm transition-opacity duration-300",
          isCartOpen ? "opacity-100" : "pointer-events-none invisible opacity-0",
        )}
        onClick={closeCart}
        aria-hidden={!isCartOpen}
      />

      <aside
        className={cn(
          "fixed right-0 top-0 z-[70] flex h-full w-[min(100vw,420px)] flex-col bg-white/98 shadow-2xl backdrop-blur-xl transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isCartOpen ? "visible translate-x-0" : "invisible translate-x-full",
        )}
        aria-label="Košarica"
        role="dialog"
        aria-modal={isCartOpen}
        aria-hidden={!isCartOpen}
        inert={!isCartOpen ? true : undefined}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-brand-100 px-6 py-5">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-brand-900">
              Vaša košarica
            </h2>
            <p className="text-sm text-brand-500">
              {cart.itemCount}{" "}
              {cart.itemCount === 1 ? "izdelek" : "izdelkov"}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors hover:bg-brand-100"
            aria-label="Zapri košarico"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Free shipping bar */}
        {cart.items.length > 0 && (
          <div className="border-b border-brand-50 bg-brand-50/50 px-6 py-4">
            {justAdded && (
              <div className="mb-3 flex items-center gap-2 rounded-xl bg-brand-700 px-3 py-2 text-sm font-medium text-white animate-scale-in">
                <CheckIcon />
                Izdelek dodan v košarico
              </div>
            )}
            {hasFreeShipping ? (
              <p className="flex items-center gap-2 text-sm font-medium text-brand-700">
                <CheckIcon />
                Brezplačna dostava omogočena!
              </p>
            ) : (
              <>
                <p className="text-sm text-brand-600">
                  Še{" "}
                  <span className="font-semibold text-brand-800">
                    {formatPrice(remaining)}
                  </span>{" "}
                  do brezplačne dostave
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-[var(--radius-pill)] bg-[var(--color-background-subtle)]">
                  <div
                    className="h-full rounded-[var(--radius-pill)] bg-[var(--color-accent)] transition-all duration-500"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-50 text-3xl">
                🛒
              </div>
              <p className="mt-4 font-display text-lg font-semibold text-brand-900">
                Košarica je prazna
              </p>
              <p className="mt-2 text-sm text-brand-500">
                Dodajte izdelek in začnite z nakupovanjem
              </p>
              <Link href="/trgovina/" onClick={closeCart}>
                <Button className="mt-6" variant="secondary">
                  Razišči izdelke
                </Button>
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-4 rounded-2xl border border-brand-100/80 bg-brand-50/40 p-3 transition-colors hover:bg-brand-50/70"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-brand-300">
                        <Icon name="package" size={24} />
                      </div>
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link
                      href={`/product/${item.slug}/`}
                      onClick={closeCart}
                      className="truncate font-medium text-brand-900 hover:text-brand-600"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-0.5 text-sm font-semibold text-brand-700">
                      {formatPrice(item.price)}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-lg border border-brand-200 bg-white">
                        <button
                          type="button"
                          className="flex h-8 w-8 items-center justify-center text-brand-600 hover:bg-brand-50"
                          onClick={() =>
                            updateItem(
                              item.key,
                              Math.max(1, item.quantity - 1),
                            )
                          }
                          aria-label="Zmanjšaj"
                        >
                          −
                        </button>
                        <span className="min-w-[1.5rem] text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="flex h-8 w-8 items-center justify-center text-brand-600 hover:bg-brand-50"
                          onClick={() =>
                            updateItem(item.key, item.quantity + 1)
                          }
                          aria-label="Povečaj"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="text-xs font-medium text-brand-400 hover:text-red-500"
                        onClick={() => removeItem(item.key)}
                      >
                        Odstrani
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.items.length > 0 && (
          <div className="border-t border-brand-100 bg-white p-6">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-brand-500">
                <span>Vmesna vsota</span>
                <span>{formatPrice(cart.subtotal)}</span>
              </div>
              <div className="flex justify-between text-brand-500">
                <span>Dostava</span>
                <span>
                  {hasFreeShipping ? (
                    <span className="font-medium text-brand-600">Brezplačno</span>
                  ) : (
                    "Izračunano na blagajni"
                  )}
                </span>
              </div>
              <div className="flex justify-between border-t border-brand-100 pt-3 font-display text-lg font-bold text-brand-900">
                <span>Skupaj</span>
                <span>{formatPrice(cart.total)}</span>
              </div>
            </div>

            <Link href="/checkout/" onClick={closeCart} className="mt-5 block">
              <Button fullWidth size="lg" disabled={isLoading}>
                {isLoading ? "Posodabljam..." : "Na blagajno →"}
              </Button>
            </Link>
            <button
              type="button"
              onClick={closeCart}
              className="mt-3 w-full text-center text-sm font-medium text-brand-500 hover:text-brand-700"
            >
              Nadaljuj z nakupovanjem
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden>
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
