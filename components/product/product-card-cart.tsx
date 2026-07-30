"use client";

import { AddToCartButton } from "@/components/product/add-to-cart-button";
import type { CartProductSnapshot } from "@/lib/commerce/local-cart";

interface ProductCardCartProps {
  productId: number;
  productName: string;
  inStock: boolean;
  compact?: boolean;
  product?: CartProductSnapshot;
}

export function ProductCardCart({
  productId,
  productName,
  inStock,
  compact = false,
  product,
}: ProductCardCartProps) {
  return (
    <AddToCartButton
      productId={productId}
      productName={productName}
      product={product}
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
