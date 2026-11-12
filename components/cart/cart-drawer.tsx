"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { FREE_SHIPPING_THRESHOLD } from "@/config/shipping";
import { Button } from "@/components/ui/button";
import { InlineIcon } from "@/components/ui/inline-icons";
import { CouponField } from "@/components/cart/coupon-field";
import { PaymentMethodsBar } from "@/components/trust/payment-methods-bar";
import { PriceDisplay } from "@/components/product/price-display";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";
import { countLabel, ITEM_FORMS } from "@/lib/utils/plural";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    justAdded,
    closeCart,
    updateItem,
    removeItem,
  } = useCart();

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cart.subtotal);
  const hasFreeShipping =
    cart.subtotal >= FREE_SHIPPING_THRESHOLD || cart.coupon?.freeShipping === true;
  const discount = cart.discount ?? 0;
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
          "fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300",
          isCartOpen ? "opacity-100" : "pointer-events-none invisible opacity-0",
        )}
        onClick={closeCart}
        aria-hidden={!isCartOpen}
      />

      <aside
        className={cn(
          "fixed right-0 top-0 z-[70] flex h-full w-[min(100vw,420px)] flex-col bg-white shadow-2xl transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isCartOpen ? "visible translate-x-0" : "invisible translate-x-full",
        )}
        aria-label="Košarica"
        role="dialog"
        aria-modal={isCartOpen}
        aria-hidden={!isCartOpen}
        inert={!isCartOpen ? true : undefined}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-6 py-5">
          <div>
            <h2 className="text-xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
              Vaša košarica
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              {countLabel(cart.itemCount, ITEM_FORMS)}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-background-subtle)] text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-border)]"
            aria-label="Zapri košarico"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Free shipping progress */}
        {cart.items.length > 0 && (
          <div className="border-b border-[var(--color-border)] bg-[var(--color-background-subtle)] px-6 py-4">
            {justAdded && (
              <div className="mb-3 flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-3 py-2 text-sm font-medium text-white animate-scale-in">
                <InlineIcon name="check" size={16} strokeWidth={2.5} />
                Izdelek dodan v košarico
              </div>
            )}
            {hasFreeShipping ? (
              <p className="flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)]">
                <InlineIcon name="check" size={16} strokeWidth={2.5} />
                Brezplačna dostava omogočena!
              </p>
            ) : (
              <>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Še{" "}
                  <span className="font-bold text-[var(--color-text-primary)]">
                    {formatPrice(remaining)}
                  </span>{" "}
                  do brezplačne dostave
                </p>
                <div className="mt-2 h-2 overflow-hidden rounded-[20px] bg-[var(--color-border)]">
                  <div
                    className="h-full rounded-[20px] bg-[var(--color-accent)] transition-all duration-500"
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
              <div className="flex h-20 w-20 items-center justify-center rounded-[18px] bg-[var(--color-background-subtle)] text-[var(--color-text-secondary)]">
                <InlineIcon name="package" size={32} />
              </div>
              <p className="mt-4 text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                Košarica je prazna
              </p>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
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
                  className="flex gap-4 rounded-[16px] border-[0.5px] border-[var(--color-border)] bg-white p-3 transition-colors hover:bg-[var(--color-background-subtle)]"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--color-background-subtle)]">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[var(--color-text-secondary)]">
                        <InlineIcon name="package" size={24} />
                      </div>
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link
                      href={`/product/${item.slug}/`}
                      onClick={closeCart}
                      className="truncate text-sm font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-accent)]"
                    >
                      {item.name}
                    </Link>
                    <PriceDisplay
                      price={item.price}
                      regularPrice={item.regularPrice}
                      size="sm"
                      className="mt-0.5"
                    />
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-lg border border-[var(--color-border)] bg-white">
                        <button
                          type="button"
                          className="flex h-8 w-8 items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-background-subtle)]"
                          onClick={() =>
                            updateItem(item.key, Math.max(1, item.quantity - 1))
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
                          className="flex h-8 w-8 items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-background-subtle)]"
                          onClick={() => updateItem(item.key, item.quantity + 1)}
                          aria-label="Povečaj"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-warning)]"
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
          <div className="border-t border-[var(--color-border)] bg-white p-6">
            <CouponField />
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-[var(--color-text-secondary)]">
                <span>Vmesna vsota</span>
                <span>{formatPrice(cart.subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[var(--color-accent)]">
                  <span>Popust</span>
                  <span>−{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--color-text-secondary)]">
                <span>Dostava</span>
                <span>
                  {hasFreeShipping ? (
                    <span className="font-semibold text-[var(--color-accent)]">
                      Brezplačno
                    </span>
                  ) : (
                    "Izračunano na blagajni"
                  )}
                </span>
              </div>
              <div className="flex justify-between border-t border-[var(--color-border)] pt-3 text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                <span>Skupaj</span>
                <span>{formatPrice(cart.total)}</span>
              </div>
            </div>

            <Link href="/checkout/" onClick={closeCart} className="mt-5 block">
              <Button fullWidth size="lg">
                Na blagajno →
              </Button>
            </Link>
            <button
              type="button"
              onClick={closeCart}
              className="mt-3 w-full text-center text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            >
              Nadaljuj z nakupovanjem
            </button>

            <div className="mt-4 space-y-3 border-t border-[var(--color-border)] pt-4">
              <PaymentMethodsBar showLabel align="center" />
              <div className="flex items-center justify-center gap-5 text-[11px] font-medium text-[var(--color-text-secondary)]">
                <span className="flex items-center gap-1.5">
                  <InlineIcon name="lock" size={13} />
                  Varno plačilo
                </span>
                <span className="flex items-center gap-1.5">
                  <InlineIcon name="return" size={13} />
                  14-dnevno vračilo
                </span>
                <span className="flex items-center gap-1.5">
                  <InlineIcon name="truck" size={13} />
                  1–2 dni
                </span>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
