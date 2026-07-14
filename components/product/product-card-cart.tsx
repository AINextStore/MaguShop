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
      size={compact ? "sm" : "sm"}
      variant="warm"
      label={compact ? "Dodaj" : "V košarico"}
      addedLabel="✓"
      fullWidth={false}
      className="!shrink-0 !rounded-full !px-5 !font-bold !uppercase !tracking-wider !shadow-copper-900/30"
    />
  );
}
