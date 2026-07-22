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
      label={
        compact ? (
          <span className="flex items-center justify-center gap-1.5">
            <CartIcon />
            V košarico
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <CartIcon />
            Dodaj v košarico
          </span>
        )
      }
      addedLabel="✓ Dodano"
      className="mt-3 !shadow-brand-900/15"
    />
  );
}

function CartIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6h15l-1.5 9h-12L4 2H1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="20" r="1.5" fill="currentColor" />
      <circle cx="18" cy="20" r="1.5" fill="currentColor" />
    </svg>
  );
}
