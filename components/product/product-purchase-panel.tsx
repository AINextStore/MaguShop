"use client";

import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { PriceDisplay } from "@/components/product/price-display";
import { QuantitySelector } from "@/components/product/quantity-selector";
import { Badge } from "@/components/ui/badge";
import { Icon, StarRating } from "@/components/ui/icon";
import type { Product } from "@/lib/woocommerce/types";
import { productToCartSnapshot } from "@/lib/commerce/cart-snapshot";
import { calcDiscountPercent } from "@/lib/utils/format-price";
import { useState } from "react";

interface ProductPurchasePanelProps {
  product: Product;
}

const trustItems = [
  { icon: "truck" as const, text: "Dostava v 1–2 dneh" },
  { icon: "return" as const, text: "14-dnevni odstop" },
  { icon: "lock" as const, text: "Varno plačilo" },
];

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const [quantity, setQuantity] = useState(1);

  const discount = product.onSale
    ? calcDiscountPercent(product.regularPrice, product.price)
    : 0;
  const snapshot = productToCartSnapshot(product);

  return (
    <>
      <div className="card-premium rounded-3xl p-6 md:p-8">
        {discount > 0 && (
          <Badge variant="sale" className="mb-4">
            Prihranite {discount}%
          </Badge>
        )}

        <h1 className="font-display text-3xl font-bold tracking-tight text-brand-900 md:text-4xl">
          {product.name}
        </h1>

        {product.ratingCount > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <span className="flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
              <StarRating rating={product.averageRating} size={14} />
              {product.averageRating.toFixed(1)}
            </span>
            <span className="text-sm text-brand-400">
              ({product.ratingCount}{" "}
              {product.ratingCount === 1 ? "mnenje" : "mnenj"})
            </span>
          </div>
        )}

        <div className="mt-6 border-y border-brand-100 py-5">
          <PriceDisplay
            price={product.price}
            regularPrice={product.regularPrice}
            onSale={product.onSale}
            size="lg"
          />
        </div>

        <div
          className="mt-5 text-brand-600 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: product.shortDescription }}
        />

        {product.benefits && product.benefits.length > 0 && (
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {product.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2 rounded-xl bg-brand-50/80 px-3 py-2 text-sm text-brand-700"
              >
                <Icon name="check" size={16} className="mt-0.5 shrink-0 text-brand-500" />
                {benefit}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <QuantitySelector value={quantity} onChange={setQuantity} />
          <AddToCartButton
            productId={product.id}
            productName={product.name}
            quantity={quantity}
            snapshot={snapshot}
            disabled={!product.inStock}
            className="sm:flex-1"
          />
        </div>

        {!product.inStock && (
          <p className="mt-3 text-center text-sm text-red-600">
            Izdelek trenutno ni na zalogi.
          </p>
        )}

        <div className="mt-6 grid grid-cols-3 gap-2">
          {trustItems.map((item) => (
            <div
              key={item.text}
              className="flex flex-col items-center rounded-xl bg-brand-50/50 px-2 py-3 text-center"
            >
              <Icon name={item.icon} size={20} className="text-brand-600" />
              <span className="mt-1 text-[10px] font-medium leading-tight text-brand-500 sm:text-xs">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-brand-100 bg-white/95 p-4 backdrop-blur-lg lg:hidden">
        <div className="flex items-center gap-3">
          <div className="shrink-0">
            <p className="font-display text-lg font-bold text-brand-900">
              {product.price.toFixed(2)} €
            </p>
          </div>
          <AddToCartButton
            productId={product.id}
            productName={product.name}
            quantity={quantity}
            snapshot={snapshot}
            disabled={!product.inStock}
            size="md"
            className="flex-1"
          />
        </div>
      </div>
    </>
  );
}
