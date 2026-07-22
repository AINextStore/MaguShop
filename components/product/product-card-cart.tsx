"use client";

import { AddToCartButton } from "@/components/product/add-to-cart-button";

interface ProductCardCartProps {
  productId: number;
  productName: string;
  inStock: boolean;
  compact?: boolean;
}

export function ProductCardCart({
  productId,
  productName,
  inStock,
  compact = false,
}: ProductCardCartProps) {
  return (
    <AddToCartButton
      productId={productId}
      productName={productName}
      disabled={!inStock}
      size={compact ? "sm" : "md"}
      variant="primary"
      fullWidth
      label={compact ? "V košarico" : "Dodaj v košarico"}
      addedLabel="✓ Dodano"
      className="!rounded-xl !font-semibold !shadow-none"
    />
  );
}
