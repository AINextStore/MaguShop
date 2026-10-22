"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { BraceletPurposeBadge } from "@/components/product/bracelet-purpose-badge";
import { PriceDisplay } from "@/components/product/price-display";

const STORAGE_KEY = "magushop_recently_viewed";
const MAX_ITEMS = 8;

interface ViewedProduct {
  id: number;
  name: string;
  slug: string;
  price: number;
  regularPrice?: number;
  image: string;
}

const RECENT_EVENT = "magu-recent-viewed";

function subscribeRecent(onStoreChange: () => void) {
  window.addEventListener(RECENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(RECENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function readRecentRaw() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function parseRecent(raw: string): ViewedProduct[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as ViewedProduct[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function withoutCurrent(items: ViewedProduct[], current: ViewedProduct) {
  return items.filter(
    (item) =>
      String(item.id) !== String(current.id) && item.slug !== current.slug,
  );
}

function priceFor(
  item: ViewedProduct,
  catalog: Array<Pick<ViewedProduct, "slug" | "price" | "regularPrice">>,
) {
  const live = catalog.find((product) => product.slug === item.slug);
  const price = live?.price ?? item.price;
  const regularPrice = live?.regularPrice ?? item.regularPrice ?? price;
  return { price, regularPrice };
}

interface RecentlyViewedProps {
  /** Current product – gets recorded and excluded from the list. */
  current: ViewedProduct;
  /** Live prices, so older saved visits still show a discount. */
  catalog?: Array<Pick<ViewedProduct, "slug" | "price" | "regularPrice">>;
}

export function RecentlyViewed({ current, catalog = [] }: RecentlyViewedProps) {
  const raw = useSyncExternalStore(subscribeRecent, readRecentRaw, () => "");
  const items = withoutCurrent(parseRecent(raw), current).slice(0, 4);

  useEffect(() => {
    try {
      const stored = parseRecent(localStorage.getItem(STORAGE_KEY) ?? "");
      const others = withoutCurrent(stored, current);
      const next = JSON.stringify([current, ...others].slice(0, MAX_ITEMS));
      if ((localStorage.getItem(STORAGE_KEY) ?? "") === next) return;
      localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event(RECENT_EVENT));
    } catch {
      // Storage unavailable (private mode) – skip silently.
    }
  }, [
    current,
  ]);

  if (items.length === 0) return null;

  return (
    <section className="mt-10 md:mt-16">
      <h2 className="text-2xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
        Nazadnje ogledano
      </h2>
      <div className="mt-8 grid grid-cols-2 gap-[14px] lg:grid-cols-4">
        {items.map((item) => {
          const prices = priceFor(item, catalog);
          return (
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
              <PriceDisplay
                price={prices.price}
                regularPrice={prices.regularPrice}
                size="sm"
                className="mt-1"
              />
            </div>
          </Link>
          );
        })}
      </div>
    </section>
  );
}
