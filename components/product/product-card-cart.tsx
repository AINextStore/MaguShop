"use client";

import { AddToCartButton } from "@/components/product/add-to-cart-button";
import type { CartProductSnapshot } from "@/lib/woocommerce/types";

interface ProductCardCartProps {
  productId: number;
  productName: string;
  snapshot: CartProductSnapshot;
  inStock: boolean;
  compact?: boolean;
}

export function ProductCardCart({
  productId,
  productName,
  snapshot,
  inStock,
  compact = false,
}: ProductCardCartProps) {
  return (
    <AddToCartButton
      productId={productId}
      productName={productName}
      snapshot={snapshot}
      disabled={!inStock}
      size={compact ? "sm" : "md"}
      variant="primary"
      label="Preizkusi zdaj"
      addedLabel="Dodano v košarico"
      fullWidth
      className="!rounded-xl !font-semibold !tracking-wide !shadow-brand-950/15 transition-all duration-300 group-hover:!shadow-brand-950/25"
    />
  );
}
