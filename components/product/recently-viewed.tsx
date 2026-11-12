"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { BraceletPurposeBadge } from "@/components/product/bracelet-purpose-badge";
import { PriceDisplay } from "@/components/product/price-display";
import { PRIMARY_BRACELET_SLUG } from "@/config/bracelets";
import { CONSENT_EVENT, hasOptionalConsent } from "@/lib/consent";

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

type CatalogProduct = Pick<
  ViewedProduct,
  "id" | "name" | "slug" | "price" | "regularPrice" | "image"
>;

/** Variants that should count as one product in recently viewed. */
const SLUG_ALIASES: Record<string, string> = {
  "terapevtska-zapestnica-magu": PRIMARY_BRACELET_SLUG,
  "terapevtska-zapestnica": PRIMARY_BRACELET_SLUG,
  "terapevtska-zapestnica-z-energijo": PRIMARY_BRACELET_SLUG,
};

const RECENT_EVENT = "magu-recent-viewed";

function canonicalSlug(slug: string) {
  return SLUG_ALIASES[slug] ?? slug;
}

function subscribeRecent(onStoreChange: () => void) {
  window.addEventListener(RECENT_EVENT, onStoreChange);
  window.addEventListener(CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(RECENT_EVENT, onStoreChange);
    window.removeEventListener(CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

/** The list is optional storage: it is kept only after "Sprejmi vse". */
function readRecentRaw() {
  if (!hasOptionalConsent()) return "";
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

function sameProduct(a: ViewedProduct, b: ViewedProduct) {
  return (
    String(a.id) === String(b.id) ||
    a.slug === b.slug ||
    canonicalSlug(a.slug) === canonicalSlug(b.slug)
  );
}

function withoutCurrent(items: ViewedProduct[], current: ViewedProduct) {
  return items.filter((item) => !sameProduct(item, current));
}

function catalogMatch(item: ViewedProduct, catalog: CatalogProduct[]) {
  const wanted = canonicalSlug(item.slug);
  return (
    catalog.find((product) => product.slug === item.slug) ??
    catalog.find((product) => canonicalSlug(product.slug) === wanted) ??
    catalog.find((product) => String(product.id) === String(item.id))
  );
}

/** Prefer live catalog fields so old localStorage snapshots stay accurate. */
function resolveItem(item: ViewedProduct, catalog: CatalogProduct[]): ViewedProduct {
  const live = catalogMatch(item, catalog);
  if (!live) return item;
  return {
    id: live.id || item.id,
    slug: live.slug || item.slug,
    name: live.name || item.name,
    image: live.image || item.image,
    price: live.price ?? item.price,
    regularPrice: live.regularPrice ?? item.regularPrice ?? live.price ?? item.price,
  };
}

function dedupeByCanonical(items: ViewedProduct[]) {
  const seen = new Set<string>();
  const result: ViewedProduct[] = [];
  for (const item of items) {
    const key = `${canonicalSlug(item.slug)}:${item.id}`;
    const softKey = canonicalSlug(item.slug);
    if (seen.has(softKey) || seen.has(key)) continue;
    seen.add(softKey);
    seen.add(key);
    result.push(item);
  }
  return result;
}

interface RecentlyViewedProps {
  /** Current product – gets recorded and excluded from the list. */
  current: ViewedProduct;
  /** Live catalog row so older visits still show current name, image, and price. */
  catalog?: CatalogProduct[];
}

export function RecentlyViewed({ current, catalog = [] }: RecentlyViewedProps) {
  const raw = useSyncExternalStore(subscribeRecent, readRecentRaw, () => "");
  const items = dedupeByCanonical(
    withoutCurrent(parseRecent(raw), current).map((item) =>
      resolveItem(item, catalog),
    ),
  )
    .filter((item) => item.image)
    .slice(0, 4);

  useEffect(() => {
    const record = () => {
      if (!hasOptionalConsent()) return;
      try {
        const stored = parseRecent(localStorage.getItem(STORAGE_KEY) ?? "");
        const others = withoutCurrent(stored, current);
        const next = JSON.stringify(
          dedupeByCanonical([current, ...others]).slice(0, MAX_ITEMS),
        );
        if ((localStorage.getItem(STORAGE_KEY) ?? "") === next) return;
        localStorage.setItem(STORAGE_KEY, next);
        window.dispatchEvent(new Event(RECENT_EVENT));
      } catch {
        // Storage unavailable (private mode) – skip silently.
      }
    };

    record();
    // Consent given while this product is open: record it then.
    window.addEventListener(CONSENT_EVENT, record);
    return () => window.removeEventListener(CONSENT_EVENT, record);
  }, [current]);

  if (items.length === 0) return null;

  return (
    <section className="mt-10 md:mt-16">
      <h2 className="text-2xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
        Nazadnje ogledano
      </h2>
      <div className="mt-8 grid grid-cols-2 gap-[14px] lg:grid-cols-4">
        {items.map((item) => (
          <Link
            key={`${item.slug}-${item.id}`}
            href={`/product/${item.slug}/`}
            className="product-card group block overflow-hidden"
          >
            <div className="relative aspect-square overflow-hidden bg-[var(--color-background-subtle)]">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              {`${item.slug} ${item.name}`.toLowerCase().includes("zapestnic") && (
                <BraceletPurposeBadge slug={item.slug} name={item.name} />
              )}
            </div>
            <div className="p-4">
              <h3 className="truncate text-sm font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
                {item.name}
              </h3>
              <PriceDisplay
                price={item.price}
                regularPrice={item.regularPrice ?? item.price}
                size="sm"
                className="mt-1"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
