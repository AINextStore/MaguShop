"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { MaguProductStory } from "@/components/product/magu-product-story";
import { InlineIcon } from "@/components/ui/inline-icons";
import { useCart } from "@/hooks/use-cart";
import type { MaguProductStoryContent } from "@/config/magu-story";
import type { CartProductSnapshot } from "@/lib/commerce/local-cart";
import { formatPrice } from "@/lib/utils/format-price";
import type { Product } from "@/lib/woocommerce/types";

interface HematiteLandingProps {
  product: Product;
  story: MaguProductStoryContent;
}

export function HematiteLanding({ product, story }: HematiteLandingProps) {
  const { cart, addItem, closeCart } = useCart();
  const [cartReady, setCartReady] = useState(false);
  const ensuring = useRef(false);

  const title = story.displayName;
  const image = product.images[0]?.src ?? "";
  const snapshot: CartProductSnapshot = {
    id: product.id,
    name: title,
    slug: product.slug,
    price: product.price,
    regularPrice: product.regularPrice,
    image,
  };

  useEffect(() => {
    if (ensuring.current) return;
    ensuring.current = true;

    let cancelled = false;

    async function ensureProductInCart() {
      try {
        const res = await fetch("/api/wc/cart/", { cache: "no-store" });
        const data = res.ok
          ? ((await res.json()) as { items?: { id: number }[] })
          : { items: [] };
        const has = data.items?.some((item) => item.id === product.id);
        if (!has && !cancelled) {
          await addItem(product.id, 1, snapshot, { openDrawer: false });
          closeCart();
        }
        // Give optimistic cart a tick to update before showing checkout
        await new Promise((r) => window.setTimeout(r, 50));
      } catch {
        if (!cancelled) {
          await addItem(product.id, 1, snapshot, { openDrawer: false });
          closeCart();
        }
      } finally {
        if (!cancelled) setCartReady(true);
      }
    }

    void ensureProductInCart();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  useEffect(() => {
    if (cart.items.some((item) => item.id === product.id)) {
      setCartReady(true);
    }
  }, [cart.items, product.id]);

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <div className="border-b border-[var(--color-border)] bg-[var(--color-background-subtle)]">
        <div className="mx-auto grid max-w-7xl gap-0 lg:grid-cols-2">
          <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-[520px]">
            {image ? (
              <Image
                src={image}
                alt={title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : (
              <div className="flex h-full min-h-[280px] items-center justify-center bg-[var(--color-background-subtle)] text-[var(--color-text-secondary)]">
                Hematit zapestnica
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:px-12 lg:py-16">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
              {story.socialProofLabel}
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)] md:text-4xl">
              {title}
            </h1>
            <p className="mt-4 max-w-md text-base leading-[1.7] text-[var(--color-text-secondary)]">
              {story.subtitle}
            </p>
            <p className="mt-6 text-2xl font-bold text-[var(--color-accent)]">
              {formatPrice(product.price)}
              {product.onSale && product.regularPrice > product.price ? (
                <span className="ml-3 text-base font-medium text-[var(--color-text-secondary)] line-through">
                  {formatPrice(product.regularPrice)}
                </span>
              ) : null}
            </p>

            <ul className="mt-6 space-y-2.5">
              {story.benefits.slice(0, 3).map((b) => (
                <li
                  key={b.title}
                  className="flex items-start gap-2.5 text-sm text-[var(--color-text-primary)]"
                >
                  <InlineIcon
                    name="check"
                    size={15}
                    className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                  />
                  <span>
                    <strong className="font-semibold">{b.title}.</strong>{" "}
                    <span className="text-[var(--color-text-secondary)]">
                      {b.text}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[var(--color-text-secondary)]">
              <span className="flex items-center gap-1.5">
                <InlineIcon name="truck" size={14} className="text-[var(--color-accent)]" />
                Dostava 1–2 dni
              </span>
              <span className="flex items-center gap-1.5">
                <InlineIcon name="return" size={14} className="text-[var(--color-accent)]" />
                14-dnevno vračilo
              </span>
              <span className="flex items-center gap-1.5">
                <InlineIcon name="lock" size={14} className="text-[var(--color-accent)]" />
                Varno plačilo
              </span>
            </p>

            <p className="mt-4 text-sm text-[var(--color-accent)]">
              {cartReady
                ? "Zapestnica je že v košarici — izpolnite podatke spodaj."
                : "Pripravljamo košarico…"}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,420px)] lg:gap-14 xl:grid-cols-[1.1fr_minmax(0,460px)]">
          <div className="min-w-0 lg:order-1">
            <section className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 md:p-8">
              <h2 className="text-xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                Zakaj hematit – in ne kar katera koli zapestnica
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-[1.7] text-[var(--color-text-secondary)] md:text-base">
                <p>
                  Hematit ima gostoto in temen sijaj, ki ga poceni »magnetni«
                  nakit redko doseže. Ta model je zasnovan za vsakdan: tipkanje,
                  vožnja, manšeta – ne za vitrino.
                </p>
                <p>
                  Ni zdravilo in ne obljublja čudežev. Je diskreten kos z
                  magnetno podporo, ki ga lahko preizkusite 14 dni. Če ne sede –
                  vrnete.
                </p>
              </div>

              <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                {story.howTo.map((step, i) => (
                  <li
                    key={step.title}
                    className="rounded-[14px] bg-[var(--color-background-subtle)] p-4"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                      Korak {i + 1}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-[var(--color-text-primary)]">
                      {step.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <MaguProductStory
              story={story}
              productPrice={product.price}
              omit={["benefits", "howTo", "timeline"]}
            />
          </div>

          <aside className="lg:order-2">
            <div className="lg:sticky lg:top-28">
              <div className="mb-4 rounded-[16px] border-[0.5px] border-[var(--color-accent)]/25 bg-[var(--color-accent)]/5 px-4 py-3 text-sm text-[var(--color-text-primary)]">
                <strong className="font-semibold">Hitri nakup.</strong> Izdelek
                je samodejno v košarici – vnesite dostavo in plačilo.
              </div>
              {cartReady ? (
                <CheckoutForm />
              ) : (
                <div className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-8 text-center text-sm text-[var(--color-text-secondary)]">
                  Pripravljamo blagajno…
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
