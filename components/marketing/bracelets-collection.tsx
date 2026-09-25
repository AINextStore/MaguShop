"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MaguLogo } from "@/components/brand/magu-logo";
import {
  BuyButton,
  LandingCheckout,
} from "@/components/marketing/bracelet-landing";
import {
  focusCartProduct,
  shopPhoto,
  toCartSnapshot,
} from "@/components/marketing/focus-cart-product";
import { InlineIcon } from "@/components/ui/inline-icons";
import type { BraceletLandingView } from "@/config/landing/types";
import type { MaguProductStoryContent } from "@/config/magu-story/types";
import { useCart } from "@/hooks/use-cart";
import { cn } from "@/lib/utils/cn";
import { formatPrice } from "@/lib/utils/format-price";
import type { Product } from "@/lib/woocommerce/types";

export type CollectionItem = {
  view: BraceletLandingView;
  product: Product;
  story: MaguProductStoryContent;
};

export function BraceletsCollection({ items }: { items: CollectionItem[] }) {
  const first = items[0];
  const { addItem, removeItem, updateItem, closeCart, cart } = useCart();
  const [selectedId, setSelectedId] = useState(first?.product.id ?? 0);
  const [ready, setReady] = useState(false);
  const [barHidden, setBarHidden] = useState(false);
  const ticket = useRef(0);
  const checkoutRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  const siblingIds = items.map((item) => item.product.id);
  const selected =
    items.find((item) => item.product.id === selectedId) ?? first;

  async function select(item: CollectionItem, scrollToDetail: boolean) {
    const mine = ++ticket.current;
    setSelectedId(item.product.id);
    setReady(false);
    const photo = shopPhoto(item.product, item.view.images.detail);
    await focusCartProduct(
      item.product,
      toCartSnapshot(item.product, item.story.displayName, photo),
      { addItem, removeItem, updateItem, closeCart },
      {
        siblingIds,
        isCurrent: () => mine === ticket.current,
      },
    );
    if (mine !== ticket.current) return;
    setReady(true);
    if (scrollToDetail) {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  useEffect(() => {
    let active = true;

    async function boot() {
      let initial = items[0];
      try {
        const res = await fetch("/api/wc/cart/", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as { items?: { id: number }[] };
          const ids = new Set((data.items ?? []).map((item) => item.id));
          const found = items.find((item) => ids.has(item.product.id));
          if (found) initial = found;
        }
      } catch {
        initial = items[0];
      }
      if (!active || !initial || ticket.current !== 0) return;
      await select(initial, false);
    }

    void boot();
    return () => {
      active = false;
    };
    // Boot once. Later clicks go through select().
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const node = checkoutRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setBarHidden(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ready, selectedId]);

  if (!selected) return null;

  const photo = shopPhoto(selected.product, selected.view.images.detail);
  const inCart = cart.items.some((item) => item.id === selected.product.id);

  function scrollToCheckout() {
    checkoutRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-[#f6f3ee] pb-20 text-[#1c1915] md:pb-0">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <MaguLogo variant="full" />
        <p className="text-[11px] font-medium text-[#6d675e]">
          14-dnevno vračilo · Slovenija
        </p>
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-8 pt-4 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a7350]">
          Pet zapestnic
        </p>
        <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
          Izberite svojo. Naročite spodaj.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-[#5c564c]">
          Kliknite zapestnico in odpre se njena zgodba. Izbrana je že v
          košarici. Privzeto je prva — terapevtska zapestnica za splošno
          olajšanje.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-6 lg:grid-cols-5">
        {items.map((item) => {
          const active = item.product.id === selected.product.id;
          const image = shopPhoto(item.product, item.view.images.detail);
          return (
            <button
              key={item.view.key}
              type="button"
              onClick={() => void select(item, true)}
              aria-pressed={active}
              className={cn(
                "overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-black/5 transition",
                active && "ring-2 ring-[var(--card-accent)]",
              )}
              style={
                { "--card-accent": item.view.theme.accent } as React.CSSProperties
              }
            >
              <div className="relative aspect-square bg-[#f3f1ec]">
                <Image
                  src={image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 20vw"
                />
              </div>
              <p
                className="px-3 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.12em]"
                style={{
                  background: item.view.theme.accent,
                  color: item.view.theme.buttonInk,
                }}
              >
                {item.view.purpose}
              </p>
              <div className="px-3 py-3">
                <p className="text-sm font-semibold leading-snug">
                  {item.product.name}
                </p>
                <p className="mt-2 text-sm font-semibold text-[#3d3832]">
                  {formatPrice(item.product.price)}
                </p>
                <p className="mt-1 text-[11px] text-[#6d675e]">
                  {active ? "V košarici" : "Izberi"}
                </p>
              </div>
            </button>
          );
        })}
      </section>

      <section
        ref={detailRef}
        className="scroll-mt-4 mx-auto mt-8 max-w-6xl px-4 sm:px-6"
        style={
          {
            "--lp-accent": selected.view.theme.accent,
            "--lp-button-ink": selected.view.theme.buttonInk,
          } as React.CSSProperties
        }
      >
        <div className="grid items-center gap-8 overflow-hidden rounded-[28px] bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-8 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#f3f1ec]">
            <Image
              src={photo}
              alt={selected.story.displayName}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: selected.view.theme.accent }}
            >
              {selected.view.purpose}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">
              {selected.story.displayName}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5c564c]">
              {selected.story.subtitle}
            </p>
            <ul className="mt-6 space-y-3">
              {selected.story.benefits.slice(0, 3).map((benefit) => (
                <li key={benefit.title} className="flex gap-2 text-sm">
                  <span
                    className="mt-0.5"
                    style={{ color: selected.view.theme.accent }}
                  >
                    <InlineIcon name="check" size={16} />
                  </span>
                  <span>
                    <span className="font-semibold">{benefit.title}. </span>
                    <span className="text-[#5c564c]">{benefit.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <BuyButton onClick={scrollToCheckout}>Kupi zdaj</BuyButton>
              <p className="text-xl font-semibold">
                {formatPrice(selected.product.price)}
              </p>
            </div>
            <Link
              href={`/landing/${selected.view.path}/`}
              className="mt-4 inline-block text-sm font-medium underline decoration-black/20 underline-offset-4"
            >
              Celotna stran zapestnice
            </Link>
            <p className="mt-3 text-xs text-[#6d675e]">
              {inCart
                ? "Ta zapestnica je v košarici. Naročilo je na dnu strani."
                : "Dodajamo jo v košarico…"}
            </p>
          </div>
        </div>
      </section>

      <div className="mt-14">
        <LandingCheckout
          sectionRef={checkoutRef}
          ready={ready && inCart}
          productName={selected.story.displayName}
          price={selected.product.price}
        />
      </div>

      <footer className="py-8 text-center">
        <Link
          href="/"
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6d675e]"
        >
          Nazaj v Magu Shop
        </Link>
      </footer>

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 px-4 py-3 transition-transform md:hidden",
          barHidden && "translate-y-full",
        )}
        style={{
          background: selected.view.theme.accent,
          color: selected.view.theme.buttonInk,
        }}
      >
        <button
          type="button"
          onClick={scrollToCheckout}
          className="flex w-full items-center justify-between text-sm font-semibold"
        >
          <span>Kupi zdaj · {selected.view.purpose}</span>
          <span>{formatPrice(selected.product.price)}</span>
        </button>
      </div>
    </div>
  );
}
