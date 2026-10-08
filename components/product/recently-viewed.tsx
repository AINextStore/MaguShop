"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BraceletPurposeBadge } from "@/components/product/bracelet-purpose-badge";
import { formatPrice } from "@/lib/utils/format-price";

const STORAGE_KEY = "magushop_recently_viewed";
const MAX_ITEMS = 8;

interface ViewedProduct {
  id: number;
  name: string;
  slug: string;
  price: number;
  image: string;
}

function readStorage(): ViewedProduct[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ViewedProduct[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface RecentlyViewedProps {
  /** Current product – gets recorded and excluded from the list. */
  current: ViewedProduct;
}

export function RecentlyViewed({ current }: RecentlyViewedProps) {
  const [items, setItems] = useState<ViewedProduct[]>([]);

  useEffect(() => {
    const stored = readStorage();
    const others = stored.filter((p) => p.id !== current.id);
    setItems(others.slice(0, 4));

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([current, ...others].slice(0, MAX_ITEMS)),
      );
    } catch {
      // Storage unavailable (private mode) – skip silently.
    }
  }, [current]);

  if (items.length === 0) return null;

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
        Nazadnje ogledano
      </h2>
      <div className="mt-8 grid grid-cols-2 gap-[14px] lg:grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/product/${item.slug}/`}
            className="product-card group block overflow-hidden"
          >
            <div className="relative aspect-square overflow-hidden bg-[var(--color-background-subtle)]">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              ) : null}
              {`${item.slug} ${item.name}`.toLowerCase().includes("zapestnic") && (
                <BraceletPurposeBadge slug={item.slug} name={item.name} />
              )}
            </div>
            <div className="p-4">
              <h3 className="truncate text-sm font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
                {item.name}
              </h3>
              <p className="mt-1 text-sm font-bold text-[var(--color-accent)]">
                {formatPrice(item.price)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
