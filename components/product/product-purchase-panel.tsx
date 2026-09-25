"use client";

import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { DispatchCountdown } from "@/components/product/dispatch-countdown";
import { PriceDisplay } from "@/components/product/price-display";
import { QuantitySelector } from "@/components/product/quantity-selector";
import { StickyAddToCart } from "@/components/product/sticky-add-to-cart";
import { Badge } from "@/components/ui/badge";
import { InlineIcon, type InlineIconName } from "@/components/ui/inline-icons";
import type { MaguProductStoryContent } from "@/config/magu-story";
import {
  formatLowStockLabel,
  getLowStockCount,
} from "@/lib/commerce/stock";
import type { Product } from "@/lib/woocommerce/types";
import { calcDiscountPercent } from "@/lib/utils/format-price";
import { useRef, useState } from "react";

interface ProductPurchasePanelProps {
  product: Product;
  /** MAGU line story – upgrades hero title, subtitle and social proof */
  maguStory?: MaguProductStoryContent | null;
}

const trustItems: Array<{ icon: InlineIconName; text: string }> = [
  { icon: "truck", text: "Dostava v 1–2 dneh" },
  { icon: "return", text: "14-dnevni odstop" },
  { icon: "lock", text: "Varno plačilo" },
];

export function ProductPurchasePanel({
  product,
  maguStory,
}: ProductPurchasePanelProps) {
  const [quantity, setQuantity] = useState(1);
  const buyBoxRef = useRef<HTMLDivElement>(null);

  const discount = product.onSale
    ? calcDiscountPercent(product.regularPrice, product.price)
    : 0;

  const title = maguStory?.displayName ?? product.name;
  const subtitle = maguStory?.subtitle;
  const lowStock = product.inStock
    ? getLowStockCount(product.stockQuantity)
    : null;

  const cartProduct = {
    id: product.id,
    name: title,
    slug: product.slug,
    price: product.price,
    regularPrice: product.regularPrice,
    image: product.images[0]?.src ?? "",
  };

  return (
    <>
      <div className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:p-8">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {discount > 0 && (
            <Badge variant="sale">Prihranite {discount}%</Badge>
          )}
          {maguStory && (
            <span className="inline-flex items-center gap-1.5 rounded-[20px] bg-[var(--color-accent)]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-accent)]">
              <InlineIcon name="heart" size={12} />
              {maguStory.socialProofLabel}
            </span>
          )}
        </div>

        <h1 className="text-3xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)] md:text-4xl">
          {title}
        </h1>

        {subtitle ? (
          <p className="mt-3 text-base leading-[1.7] text-[var(--color-text-secondary)]">
            {subtitle}
          </p>
        ) : null}

        {maguStory && maguStory.benefits.length > 0 && (
          <ul className="mt-5 space-y-2">
            {maguStory.benefits.slice(0, 3).map((benefit) => (
              <li
                key={benefit.title}
                className="flex items-start gap-2 text-sm text-[var(--color-text-primary)]"
              >
                <InlineIcon
                  name="check"
                  size={15}
                  strokeWidth={2.25}
                  className="mt-0.5 text-[var(--color-accent)]"
                />
                <span>
                  <span className="font-semibold">{benefit.title}.</span>{" "}
                  {benefit.text}
                </span>
              </li>
            ))}
          </ul>
        )}

        {product.ratingCount > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-[20px] bg-[var(--color-accent)]/10 px-3 py-1 text-sm font-semibold text-[var(--color-accent)]">
              <InlineIcon name="star" size={13} filled />
              {product.averageRating.toFixed(1)}
            </span>
            <span className="text-sm text-[var(--color-text-secondary)]">
              ({product.ratingCount}{" "}
              {product.ratingCount === 1 ? "mnenje" : "mnenj"})
            </span>
          </div>
        )}

        <div className="mt-6 border-y border-[var(--color-border)] py-5">
          <PriceDisplay
            price={product.price}
            regularPrice={product.regularPrice}
            onSale={product.onSale}
            size="lg"
          />
          {product.inStock && (
            <>
              <p className="mt-2 flex items-center gap-2 text-sm font-medium text-[var(--color-accent)]">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                </span>
                Na zalogi – pošljemo v 1–2 delovnih dneh
              </p>
              {lowStock != null && (
                <p className="mt-1.5 text-sm font-semibold text-[var(--color-warning)]">
                  {formatLowStockLabel(lowStock)}
                </p>
              )}
              <DispatchCountdown />
            </>
          )}
        </div>

        {!maguStory && (
          <div
            className="mt-5 leading-[1.7] text-[var(--color-text-secondary)]"
            dangerouslySetInnerHTML={{ __html: product.shortDescription }}
          />
        )}

        {!maguStory && product.benefits && product.benefits.length > 0 && (
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {product.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2 rounded-xl bg-[var(--color-background-subtle)] px-3 py-2 text-sm text-[var(--color-text-primary)]"
              >
                <InlineIcon
                  name="check"
                  size={15}
                  strokeWidth={2.25}
                  className="mt-0.5 text-[var(--color-accent)]"
                />
                {benefit}
              </li>
            ))}
          </ul>
        )}

        <div
          ref={buyBoxRef}
          className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <QuantitySelector value={quantity} onChange={setQuantity} />
          <AddToCartButton
            productId={product.id}
            productName={title}
            quantity={quantity}
            disabled={!product.inStock}
            className="sm:flex-1"
            product={cartProduct}
          />
        </div>

        {!product.inStock && (
          <p className="mt-3 text-center text-sm text-[var(--color-warning)]">
            Izdelek trenutno ni na zalogi.
          </p>
        )}

        <div className="mt-6 grid grid-cols-3 gap-2">
          {trustItems.map((item) => (
            <div
              key={item.text}
              className="flex flex-col items-center rounded-xl bg-[var(--color-background-subtle)] px-2 py-3 text-center"
            >
              <InlineIcon
                name={item.icon}
                size={18}
                className="text-[var(--color-accent)]"
              />
              <span className="mt-1.5 text-[10px] font-medium leading-tight text-[var(--color-text-secondary)] sm:text-xs">
                {item.text}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-[16px] border-[0.5px] border-[var(--color-accent)]/25 bg-[var(--color-accent)]/5 p-4">
          <InlineIcon
            name="shield"
            size={20}
            className="mt-0.5 text-[var(--color-accent)]"
          />
          <p className="text-sm leading-[1.6] text-[var(--color-text-primary)]">
            <strong className="font-semibold">
              14-dnevna garancija zadovoljstva.
            </strong>{" "}
            Če izdelek ne izpolni pričakovanj, ga vrnete in dobite denar nazaj
            – brez vprašanj.
          </p>
        </div>
      </div>

      <StickyAddToCart
        observeRef={buyBoxRef}
        productName={title}
        price={product.price}
        image={product.images[0]?.src}
        quantity={quantity}
        disabled={!product.inStock}
        product={cartProduct}
      />
    </>
  );
}
