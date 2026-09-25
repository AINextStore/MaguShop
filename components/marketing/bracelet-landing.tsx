"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MaguLogo } from "@/components/brand/magu-logo";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import {
  shopPhoto,
  useFocusedProduct,
} from "@/components/marketing/focus-cart-product";
import { InlineIcon } from "@/components/ui/inline-icons";
import type { BraceletLandingView } from "@/config/landing/types";
import type { MaguProductStoryContent } from "@/config/magu-story/types";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";
import type { Product } from "@/lib/woocommerce/types";

export function BraceletLanding({
  product,
  story,
  view,
}: {
  product: Product;
  story: MaguProductStoryContent;
  view: BraceletLandingView;
}) {
  const photo = shopPhoto(product, view.images.detail);
  const { ready, cart } = useFocusedProduct(product, story.displayName, photo);
  const inCart = cart.items.some((item) => item.id === product.id);
  const checkoutRef = useRef<HTMLElement>(null);
  const [barHidden, setBarHidden] = useState(false);
  const centered = view.align === "center";

  function scrollToCheckout() {
    checkoutRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  useEffect(() => {
    const node = checkoutRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setBarHidden(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ready]);

  return (
    <div
      className="min-h-screen pb-20 text-[var(--lp-ink)] md:pb-0"
      style={themeStyle(view)}
    >
      {view.layout === "editorial" ? (
        <EditorialHero
          view={view}
          product={product}
          onBuy={scrollToCheckout}
        />
      ) : (
        <CinematicHero
          view={view}
          product={product}
          centered={centered}
          onBuy={scrollToCheckout}
        />
      )}

      <section className="border-y border-[var(--lp-line)] bg-[var(--lp-surface)]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
          {view.pillars.map((pillar, index) => (
            <div key={pillar.title}>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--lp-accent)]">
                0{index + 1}
              </p>
              <h2 className="mt-2 text-lg font-semibold">{pillar.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--lp-muted)]">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div className="relative aspect-square overflow-hidden rounded-[28px] bg-[var(--lp-elevated)]">
          <Image
            src={photo}
            alt={story.displayName}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--lp-accent)]">
            {view.purpose}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            {story.displayName}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--lp-muted)]">
            {story.subtitle}
          </p>
          <ul className="mt-8 space-y-4">
            {story.benefits.slice(0, 4).map((benefit) => (
              <li key={benefit.title} className="flex gap-3">
                <span className="mt-0.5 text-[var(--lp-accent)]">
                  <InlineIcon name="check" size={16} />
                </span>
                <span>
                  <span className="block text-sm font-semibold">
                    {benefit.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-[var(--lp-muted)]">
                    {benefit.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <p className="text-2xl font-semibold">{formatPrice(product.price)}</p>
            <BuyButton onClick={scrollToCheckout}>Kupi zdaj</BuyButton>
          </div>
        </div>
      </section>

      <section className="bg-[var(--lp-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-[-0.03em]">
            {view.everydayTitle}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--lp-muted)]">
            {view.everydayLead}
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {view.everyday.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-elevated)] p-5"
              >
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--lp-muted)]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-3 px-4 py-6 sm:grid-cols-3 sm:px-6">
        {[view.images.lifestyle, view.images.wrist, view.images.texture].map(
          (src) => (
            <div
              key={src}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </div>
          ),
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-semibold tracking-[-0.03em]">
          Kako jo nosite
        </h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {story.howTo.slice(0, 3).map((step, index) => (
            <li key={step.title}>
              <p className="text-sm font-semibold text-[var(--lp-accent)]">
                {index + 1}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--lp-muted)]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-[var(--lp-line)] bg-[var(--lp-surface)]">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2 className="text-center text-3xl font-semibold tracking-[-0.03em]">
            Zakaj ta
          </h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--lp-line)]">
            <div className="grid grid-cols-[1.2fr_1fr_1fr] bg-[var(--lp-elevated)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--lp-muted)]">
              <span />
              <span>{story.comparison.maguLabel}</span>
              <span>{story.comparison.ordinaryLabel}</span>
            </div>
            {story.comparison.rows.slice(0, 4).map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[1.2fr_1fr_1fr] border-t border-[var(--lp-line)] px-4 py-3 text-sm"
              >
                <span>{row.label}</span>
                <span className="font-medium text-[var(--lp-accent)]">
                  {formatCell(row.magu)}
                </span>
                <span className="text-[var(--lp-muted)]">
                  {formatCell(row.ordinary)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-[-0.03em]">
            Kaj pravijo
          </h2>
          <p className="text-xs text-[var(--lp-muted)]">{story.socialProofLabel}</p>
        </div>
        <ReviewsSlider reviews={story.reviews.slice(0, 6)} />
      </section>

      <section className="bg-[var(--lp-surface)]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:grid-cols-3 sm:px-6">
          {[
            {
              icon: "return" as const,
              title: `${story.guarantee.returnDays} dni za premislek`,
              text: story.guarantee.note,
            },
            {
              icon: "truck" as const,
              title: "Dostava po Sloveniji",
              text: story.guarantee.delivery,
            },
            {
              icon: "shield" as const,
              title: "Varno plačilo",
              text: "Kartica, PayPal ali plačilo ob prevzemu.",
            },
          ].map((item) => (
            <div key={item.title}>
              <InlineIcon name={item.icon} size={20} className="text-[var(--lp-accent)]" />
              <h3 className="mt-3 text-sm font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--lp-muted)]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
        <div className="flex justify-center pb-14">
          <BuyButton onClick={scrollToCheckout}>Kupi zdaj</BuyButton>
        </div>
      </section>

      <LandingCheckout
        sectionRef={checkoutRef}
        ready={ready && inCart}
        productName={story.displayName}
        price={product.price}
      />

      <footer className="flex flex-col items-center gap-3 border-t border-[var(--lp-line)] py-8 text-center">
        <Link
          href="/landing/zapestnice/"
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--lp-accent)]"
        >
          Vse zapestnice
        </Link>
        <Link
          href="/"
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--lp-muted)]"
        >
          Nazaj v Magu Shop
        </Link>
      </footer>

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-[var(--lp-accent)] px-4 py-3 text-[var(--lp-button-ink)] transition-transform md:hidden",
          barHidden && "translate-y-full",
        )}
      >
        <button
          type="button"
          onClick={scrollToCheckout}
          className="flex w-full items-center justify-between text-sm font-semibold"
        >
          <span>Kupi zdaj</span>
          <span>{formatPrice(product.price)}</span>
        </button>
      </div>
    </div>
  );
}

function CinematicHero({
  view,
  product,
  centered,
  onBuy,
}: {
  view: BraceletLandingView;
  product: Product;
  centered: boolean;
  onBuy: () => void;
}) {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <Image
        src={view.images.hero}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--lp-bg)] via-black/55 to-black/35" />
      <div className="absolute inset-x-0 top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <MaguLogo variant="on-dark" className="text-[#f6efe8]" />
          <p className="text-[11px] font-medium text-white/75">
            14-dnevno vračilo
          </p>
        </div>
      </div>
      <div
        className={cn(
          "relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6",
          centered && "items-center text-center",
        )}
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--lp-accent)]">
          {view.purpose}
        </p>
        <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-[-0.04em] text-[#f6efe8] sm:text-6xl">
          {view.heroTitle[0]}
          <span className="mt-1 block">{view.heroTitle[1]}</span>
        </h1>
        <p
          className={cn(
            "mt-5 max-w-lg text-base leading-relaxed text-white/80",
            centered && "mx-auto",
          )}
        >
          {view.heroLead}
        </p>
        <ul
          className={cn(
            "mt-6 flex flex-col gap-2 text-sm text-white/85",
            centered && "items-center",
          )}
        >
          {view.heroPoints.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <InlineIcon name="check" size={14} className="text-[var(--lp-accent)]" />
              {point}
            </li>
          ))}
        </ul>
        <div
          className={cn(
            "mt-8 flex flex-wrap items-center gap-4",
            centered && "justify-center",
          )}
        >
          <BuyButton onClick={onBuy}>Kupi zdaj</BuyButton>
          <p className="text-lg font-semibold text-[#f6efe8]">
            {formatPrice(product.price)}
          </p>
        </div>
        <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-white/55">
          {view.heroKicker}
        </p>
      </div>
    </section>
  );
}

function EditorialHero({
  view,
  product,
  onBuy,
}: {
  view: BraceletLandingView;
  product: Product;
  onBuy: () => void;
}) {
  return (
    <div>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <MaguLogo variant="full" />
        <p className="text-[11px] font-medium text-[var(--lp-muted)]">
          14-dnevno vračilo · Slovenija
        </p>
      </header>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-2 lg:pb-20">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--lp-accent)]">
            {view.purpose}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
            {view.heroTitle[0]}
            <span className="mt-1 block">{view.heroTitle[1]}</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--lp-muted)]">
            {view.heroLead}
          </p>
          <ul className="mt-6 space-y-2 text-sm">
            {view.heroPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <InlineIcon name="check" size={14} className="text-[var(--lp-accent)]" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <BuyButton onClick={onBuy}>Kupi zdaj</BuyButton>
            <p className="text-lg font-semibold">{formatPrice(product.price)}</p>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[var(--lp-elevated)]">
          <Image
            src={view.images.hero}
            alt={view.heroKicker}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </section>
    </div>
  );
}

export function LandingCheckout({
  sectionRef,
  ready,
  productName,
  price,
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
  ready: boolean;
  productName: string;
  price: number;
}) {
  return (
    <section
      ref={sectionRef}
      id="narocilo"
      className="scroll-mt-4 border-t border-black/10 bg-[#f3efe6] text-[#111]"
      style={{ colorScheme: "light" }}
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8a7350]">
            Naročilo
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">
            Dokončajte nakup
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5c584f]">
            {ready
              ? `${productName} je že v košarici. Vnesite podatke in zaključite naročilo.`
              : "Pripravljamo košarico…"}
          </p>
          <p className="mt-4 text-2xl font-semibold">{formatPrice(price)}</p>
        </div>
        <div className="mt-10">
          {ready ? (
            <CheckoutForm />
          ) : (
            <div className="rounded-[18px] border border-[#e5e5e5] bg-white p-10 text-center text-sm text-[#6b6963]">
              Pripravljamo blagajno…
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function BuyButton({
  onClick,
  children,
  className,
}: {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full bg-[var(--lp-accent)] px-7 text-sm font-semibold text-[var(--lp-button-ink)] transition-opacity hover:opacity-90",
        className,
      )}
    >
      {children}
    </button>
  );
}

function ReviewsSlider({
  reviews,
}: {
  reviews: MaguProductStoryContent["reviews"];
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollByCards(direction: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-review-card]");
    const amount = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  if (reviews.length === 0) return null;

  return (
    <div className="mt-8">
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollByCards(-1)}
          aria-label="Prejšnja mnenja"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--lp-line)]"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => scrollByCards(1)}
          aria-label="Naslednja mnenja"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--lp-line)]"
        >
          ›
        </button>
      </div>
      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review) => (
          <blockquote
            key={review.name}
            data-review-card
            className="flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-elevated)] sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]"
          >
            {review.images?.[0] ? (
              <div className="relative aspect-[4/3]">
                <Image
                  src={review.images[0]}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 85vw, 33vw"
                />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col p-5">
            <div className="flex gap-0.5 text-[var(--lp-accent)]" aria-hidden>
              {Array.from({ length: review.rating }).map((_, index) => (
                <InlineIcon key={index} name="star" size={12} filled />
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--lp-muted)]">
              “{review.text}”
            </p>
            <footer className="mt-4 text-xs font-semibold">
              {review.name}
              {review.meta ? (
                <span className="font-normal text-[var(--lp-muted)]">
                  {" "}
                  · {review.meta}
                </span>
              ) : null}
            </footer>
            </div>
          </blockquote>
        ))}
      </div>
    </div>
  );
}

function formatCell(value: boolean | string) {
  if (value === true) return "Da";
  if (value === false) return "Ne";
  return value;
}

function themeStyle(view: BraceletLandingView): React.CSSProperties {
  const { theme } = view;
  return {
    "--lp-bg": theme.bg,
    "--lp-surface": theme.surface,
    "--lp-elevated": theme.elevated,
    "--lp-ink": theme.ink,
    "--lp-muted": theme.muted,
    "--lp-accent": theme.accent,
    "--lp-accent-soft": theme.accentSoft,
    "--lp-line": theme.line,
    "--lp-button-ink": theme.buttonInk,
    background: theme.bg,
    color: theme.ink,
  } as React.CSSProperties;
}
