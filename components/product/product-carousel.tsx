"use client";

import { useRef } from "react";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/lib/woocommerce/types";

interface ProductCarouselProps {
  products: Product[];
  size?: "compact" | "default";
}

export function ProductCarousel({
  products,
  size = "compact",
}: ProductCarouselProps) {
  const scrollerRef = useRef<HTMLUListElement>(null);

  function scrollByCards(direction: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-product-card]");
    const amount = card ? card.offsetWidth + 14 : el.clientWidth;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  if (products.length === 0) return null;

  return (
    <div>
      {products.length > 4 && (
        <div className="mb-4 hidden justify-end gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            aria-label="Prejšnji izdelki"
            className="flex h-10 w-10 items-center justify-center rounded-full border-[0.5px] border-[var(--color-border)] bg-white text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M15 6l-6 6 6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            aria-label="Naslednji izdelki"
            className="flex h-10 w-10 items-center justify-center rounded-full border-[0.5px] border-[var(--color-border)] bg-white text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M9 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}

      <ul
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-[14px] overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <li
            key={product.id}
            data-product-card
            className="w-[calc(50%-7px)] shrink-0 snap-start sm:w-[calc(33.333%-10px)] lg:w-[calc(25%-10.5px)]"
          >
            <ProductCard product={product} size={size} />
          </li>
        ))}
      </ul>
    </div>
  );
}
