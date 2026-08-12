"use client";

import Image from "next/image";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";
import type { CartProductSnapshot } from "@/lib/commerce/local-cart";
import {
  useEffect,
  useState,
  type RefObject,
} from "react";

interface StickyAddToCartProps {
  observeRef: RefObject<HTMLElement | null>;
  productName: string;
  price: number;
  image?: string;
  quantity: number;
  disabled?: boolean;
  product: CartProductSnapshot;
}

export function StickyAddToCart({
  observeRef,
  productName,
  price,
  image,
  quantity,
  disabled,
  product,
}: StickyAddToCartProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = observeRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShow(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "-12px 0px 0px 0px" },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [observeRef]);

  return (
    <>
      {/* Mobile — bottom bar */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-white/95 backdrop-blur-lg transition-transform duration-300 ease-out lg:hidden",
          "pb-[max(1rem,env(safe-area-inset-bottom))] pt-3",
          show ? "translate-y-0" : "pointer-events-none translate-y-full",
        )}
        aria-hidden={!show}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4">
          <div className="min-w-0 shrink-0">
            <p className="truncate text-xs text-[var(--color-text-secondary)]">
              {productName}
            </p>
            <p className="text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
              {formatPrice(price)}
            </p>
          </div>
          <AddToCartButton
            productId={product.id}
            productName={productName}
            quantity={quantity}
            disabled={disabled}
            size="md"
            className="flex-1"
            product={product}
          />
        </div>
      </div>

      {/* Desktop — top bar under site header */}
      <div
        className={cn(
          "fixed inset-x-0 top-[6.5rem] z-40 hidden border-b border-[var(--color-border)] bg-white/95 backdrop-blur-lg transition-all duration-300 ease-out lg:block",
          show
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0",
        )}
        aria-hidden={!show}
      >
        <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-4">
            {image ? (
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[var(--color-background-subtle)]">
                <Image
                  src={image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
            ) : null}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[var(--color-text-primary)]">
                {productName}
              </p>
              <p className="mt-0.5 text-sm font-bold text-[var(--color-accent)]">
                {formatPrice(price)}
              </p>
            </div>
          </div>

          <AddToCartButton
            productId={product.id}
            productName={productName}
            quantity={quantity}
            disabled={disabled}
            size="md"
            fullWidth={false}
            className="min-w-[200px] shrink-0"
            product={product}
          />
        </div>
      </div>
    </>
  );
}
