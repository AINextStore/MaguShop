"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { InlineIcon } from "@/components/ui/inline-icons";
import { useCart } from "@/hooks/use-cart";
import type { MaguProductStoryContent } from "@/config/magu-story";
import type { CartProductSnapshot } from "@/lib/commerce/local-cart";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";
import type { Product } from "@/lib/woocommerce/types";

/** Curated lifestyle imagery — hematite / dark jewelry mood (not shop catalog). */
const LP_IMAGES = {
  hero: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1600&q=85",
  detail: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1000&q=85",
  wrist: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1000&q=85",
  lifestyle: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1000&q=85",
  texture: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1000&q=85",
} as const;

interface HematiteLandingProps {
  product: Product;
  story: MaguProductStoryContent;
}

export function HematiteLanding({ product, story }: HematiteLandingProps) {
  const { cart, addItem, closeCart } = useCart();
  const [cartReady, setCartReady] = useState(false);
  const ensuring = useRef(false);
  const checkoutRef = useRef<HTMLElement>(null);

  const title = story.displayName;
  const productImage = product.images[0]?.src || LP_IMAGES.detail;
  const snapshot: CartProductSnapshot = {
    id: product.id,
    name: title,
    slug: product.slug,
    price: product.price,
    regularPrice: product.regularPrice,
    image: productImage,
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

  function scrollToCheckout() {
    checkoutRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const photoReviews = story.reviews.filter((r) => (r.images?.length ?? 0) > 0);

  return (
    <div
      className="hematite-lp min-h-screen text-[var(--lp-ink)]"
      style={
        {
          "--lp-bg": "#0a0a0a",
          "--lp-surface": "#141414",
          "--lp-elevated": "#1c1c1c",
          "--lp-ink": "#f3efe6",
          "--lp-muted": "#9c968a",
          "--lp-accent": "#c9a66b",
          "--lp-accent-soft": "rgba(201, 166, 107, 0.14)",
          "--lp-line": "rgba(243, 239, 230, 0.12)",
          background: "var(--lp-bg)",
        } as React.CSSProperties
      }
    >
      {/* Minimal brand bar — not shop header */}
      <div className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <Link
            href="/"
            className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[var(--lp-ink)]/90"
          >
            Magu Shop
          </Link>
          <p className="text-[11px] font-medium text-[var(--lp-muted)]">
            14-dnevno vračilo · Slovensko podjetje
          </p>
        </div>
      </div>

      {/* ── Hero ── */}
      <section className="relative min-h-[100svh] overflow-hidden">
        <Image
          src={LP_IMAGES.hero}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.72) 42%, rgba(10,10,10,0.35) 70%, rgba(10,10,10,0.55) 100%)",
          }}
          aria-hidden
        />

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:justify-center lg:pb-24 lg:pt-20">
          <div className="max-w-xl">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[var(--lp-accent)]">
              {story.socialProofLabel}
            </p>
            <h1 className="mt-5 text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] text-[var(--lp-ink)] sm:text-5xl lg:text-[3.5rem]">
              Hematit.
              <br />
              <span className="text-[var(--lp-accent)]">Teža, ki ostane.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-[1.7] text-[var(--lp-muted)] md:text-lg">
              {story.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-end gap-5">
              <div>
                <p className="text-3xl font-bold tracking-[-0.02em] text-[var(--lp-ink)]">
                  {formatPrice(product.price)}
                </p>
                {product.onSale && product.regularPrice > product.price ? (
                  <p className="mt-1 text-sm text-[var(--lp-muted)] line-through">
                    {formatPrice(product.regularPrice)}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={scrollToCheckout}
                className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--lp-accent)] px-7 text-sm font-semibold text-[#0a0a0a] transition-opacity hover:opacity-90"
              >
                Naroči zdaj
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[var(--lp-muted)]">
              <span className="flex items-center gap-1.5">
                <InlineIcon name="truck" size={14} className="text-[var(--lp-accent)]" />
                Pošiljanje 1–2 dni
              </span>
              <span className="flex items-center gap-1.5">
                <InlineIcon name="return" size={14} className="text-[var(--lp-accent)]" />
                14 dni za premislek
              </span>
              <span className="flex items-center gap-1.5">
                <InlineIcon name="lock" size={14} className="text-[var(--lp-accent)]" />
                Varno plačilo
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Product stage ── */}
      <section className="border-t border-[var(--lp-line)] bg-[var(--lp-surface)]">
        <div className="mx-auto grid max-w-6xl gap-0 lg:grid-cols-2">
          <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[560px]">
            <Image
              src={productImage}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center px-4 py-12 sm:px-10 lg:px-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--lp-accent)]">
              Izdelek
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[var(--lp-ink)]">
              {title}
            </h2>
            <ul className="mt-8 space-y-5">
              {story.benefits.slice(0, 4).map((b) => (
                <li key={b.title} className="border-b border-[var(--lp-line)] pb-5 last:border-0">
                  <p className="text-sm font-semibold text-[var(--lp-ink)]">{b.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--lp-muted)]">
                    {b.text}
                  </p>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={scrollToCheckout}
              className="mt-10 inline-flex h-12 w-full items-center justify-center rounded-xl border border-[var(--lp-accent)] bg-transparent text-sm font-semibold text-[var(--lp-accent)] transition-colors hover:bg-[var(--lp-accent-soft)] sm:w-auto sm:px-8"
            >
              Pojdi na naročilo
            </button>
          </div>
        </div>
      </section>

      {/* ── Visual story ── */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--lp-accent)]">
            Zakaj hematit
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[var(--lp-ink)] md:text-4xl">
            Pri čem ljudje pravijo, da jim pomaga
          </h2>
          <p className="mt-5 text-base leading-[1.7] text-[var(--lp-muted)]">
            Ni zdravilo. Je temen kamen z magnetno podporo, ki ga kupci
            najpogosteje nosijo pri tipkanju, miški, vožnji in večerni utrujenosti
            zapestja – za občutek opore in lažje sproščanje, ne za »zdravljenje«.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Tipkanje & miška",
              text: "Občutek lokalne opore, ko je zapestje ure dolgo v isti drži.",
            },
            {
              title: "Telefon & baza palca",
              text: "Diskretna teža kot opomnik, da ne stiskate pretirano.",
            },
            {
              title: "Vožnja",
              text: "Mnogi jo nosijo na strani volana – za sproščen prijem.",
            },
            {
              title: "Pisarna / stres",
              text: "Elegantna, temna – brez videza »medicinskega« pripomočka.",
            },
          ].map((item) => (
            <li
              key={item.title}
              className="border border-[var(--lp-line)] bg-[var(--lp-elevated)] p-5"
            >
              <p className="text-sm font-semibold text-[var(--lp-accent)]">
                {item.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--lp-muted)]">
                {item.text}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-3 sm:grid-cols-3">
          {[
            { src: LP_IMAGES.detail, label: "Brušen detajl" },
            { src: LP_IMAGES.wrist, label: "Na zapestju" },
            { src: LP_IMAGES.lifestyle, label: "Vsakodnevno" },
          ].map((item) => (
            <figure key={item.label} className="group relative aspect-[3/4] overflow-hidden">
              <Image
                src={item.src}
                alt={item.label}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-12 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--lp-ink)]/90">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── How to ── */}
      <section className="border-y border-[var(--lp-line)] bg-[var(--lp-surface)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={LP_IMAGES.texture}
              alt="Tekstura hematita"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--lp-accent)]">
              Uporaba
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[var(--lp-ink)]">
              Štirje koraki. Brez ceremonije.
            </h2>
            <ol className="mt-10 space-y-6">
              {story.howTo.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--lp-line)] text-xs font-bold text-[var(--lp-accent)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-semibold text-[var(--lp-ink)]">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--lp-muted)]">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Comparison ── */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--lp-accent)]">
          Primerjava
        </p>
        <h2 className="mt-3 max-w-lg text-3xl font-bold tracking-[-0.02em] text-[var(--lp-ink)]">
          Hematit MAGU proti poceni »magnetni« zapestnici
        </h2>
        <div className="mt-10 overflow-hidden rounded-sm border border-[var(--lp-line)]">
          <div className="grid grid-cols-[1.2fr_1fr_1fr] border-b border-[var(--lp-line)] bg-[var(--lp-elevated)] text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--lp-muted)]">
            <div className="px-4 py-3 sm:px-5">Lastnost</div>
            <div className="px-3 py-3 text-[var(--lp-accent)] sm:px-4">
              {story.comparison.maguLabel}
            </div>
            <div className="px-3 py-3 sm:px-4">{story.comparison.ordinaryLabel}</div>
          </div>
          {story.comparison.rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[1.2fr_1fr_1fr] border-b border-[var(--lp-line)] last:border-0"
            >
              <div className="px-4 py-3.5 text-sm text-[var(--lp-ink)] sm:px-5">
                {row.label}
              </div>
              <div className="px-3 py-3.5 text-sm text-[var(--lp-accent)] sm:px-4">
                {formatCell(row.magu)}
              </div>
              <div className="px-3 py-3.5 text-sm text-[var(--lp-muted)] sm:px-4">
                {formatCell(row.ordinary)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="border-t border-[var(--lp-line)] bg-[var(--lp-surface)] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--lp-accent)]">
            Mnenja
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[var(--lp-ink)]">
            Kaj pravijo kupci
          </h2>

          {photoReviews.length > 0 && (
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {photoReviews.map((r) => (
                <blockquote
                  key={r.name}
                  className="overflow-hidden border border-[var(--lp-line)] bg-[var(--lp-elevated)]"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={r.images![0]}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <Stars rating={r.rating} />
                    <p className="mt-3 text-sm leading-relaxed text-[var(--lp-muted)]">
                      &ldquo;{r.text}&rdquo;
                    </p>
                    <footer className="mt-4 text-xs font-semibold text-[var(--lp-ink)]">
                      {r.name}
                      {r.meta ? (
                        <span className="font-normal text-[var(--lp-muted)]">
                          {" "}
                          · {r.meta}
                        </span>
                      ) : null}
                    </footer>
                  </div>
                </blockquote>
              ))}
            </div>
          )}

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {story.reviews
              .filter((r) => !r.images?.length)
              .map((r) => (
                <blockquote
                  key={r.name}
                  className="border border-[var(--lp-line)] bg-[var(--lp-bg)] p-6"
                >
                  <Stars rating={r.rating} />
                  <p className="mt-4 text-sm leading-relaxed text-[var(--lp-muted)]">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <footer className="mt-5 text-xs font-semibold text-[var(--lp-ink)]">
                    {r.name}
                    {r.meta ? (
                      <span className="font-normal text-[var(--lp-muted)]">
                        {" "}
                        · {r.meta}
                      </span>
                    ) : null}
                  </footer>
                </blockquote>
              ))}
          </div>
        </div>
      </section>

      {/* ── Guarantee strip ── */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 border border-[var(--lp-line)] bg-[var(--lp-elevated)] p-6 sm:grid-cols-3 sm:p-8">
          {[
            {
              icon: "shield" as const,
              title: `${story.guarantee.returnDays}-dnevno vračilo`,
              text: story.guarantee.note,
            },
            {
              icon: "truck" as const,
              title: "Hitra dostava",
              text: story.guarantee.delivery,
            },
            {
              icon: "lock" as const,
              title: "Varno naročilo",
              text: "Kartica, PayPal ali plačilo ob prevzemu – po vaši izbiri.",
            },
          ].map((item) => (
            <div key={item.title}>
              <InlineIcon
                name={item.icon}
                size={20}
                className="text-[var(--lp-accent)]"
              />
              <p className="mt-3 text-sm font-semibold text-[var(--lp-ink)]">
                {item.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--lp-muted)]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Checkout (bottom) ── */}
      <section
        ref={checkoutRef}
        id="narocilo"
        className="border-t border-[var(--lp-line)] bg-[#f3efe6] text-[#111]"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8a7350]">
              Naročilo
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[#111]">
              Dokončajte nakup
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6b6963]">
              {cartReady
                ? `${title} je že v košarici. Vnesite podatke za dostavo in plačilo.`
                : "Pripravljamo košarico…"}
            </p>
            <p className="mt-4 text-2xl font-bold text-[#111]">
              {formatPrice(product.price)}
            </p>
          </div>

          <div className="mt-10">
            {cartReady ? (
              <CheckoutForm />
            ) : (
              <div className="rounded-[18px] border border-[#e5e5e5] bg-white p-10 text-center text-sm text-[#6b6963]">
                Pripravljamo blagajno…
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--lp-line)] bg-[var(--lp-bg)] py-8 text-center">
        <Link
          href="/"
          className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--lp-muted)] transition-colors hover:text-[var(--lp-ink)]"
        >
          ← Nazaj v Magu Shop
        </Link>
      </footer>
    </div>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-[var(--lp-accent)]" aria-hidden>
      {[...Array(rating)].map((_, i) => (
        <InlineIcon key={i} name="star" size={12} filled />
      ))}
    </div>
  );
}

function formatCell(value: boolean | string) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-1">
        <InlineIcon name="check" size={14} /> Da
      </span>
    );
  }
  if (value === false) {
    return <span className={cn("opacity-50")}>Ne</span>;
  }
  return value;
}
