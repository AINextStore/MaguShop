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
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-white/95 backdrop-blur-lg transition-transform duration-300 ease-out",
        "pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3",
        show ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
      aria-hidden={!show}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
        {image ? (
          <div className="relative hidden h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[var(--color-background-subtle)] sm:block">
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
        ) : null}
        <div className="min-w-0 flex-1 sm:flex-none">
          <p className="truncate text-xs font-medium text-[var(--color-text-secondary)] sm:text-sm sm:font-semibold sm:text-[var(--color-text-primary)]">
            {productName}
          </p>
          <p className="text-base font-bold tracking-[-0.01em] text-[var(--color-text-primary)] sm:text-lg">
            {formatPrice(price)}
          </p>
        </div>
        <AddToCartButton
          productId={product.id}
          productName={productName}
          quantity={quantity}
          disabled={disabled}
          size="md"
          fullWidth={false}
          className="min-w-[9.5rem] shrink-0 sm:min-w-[200px]"
          product={product}
        />
      </div>
    </div>
  );
}
