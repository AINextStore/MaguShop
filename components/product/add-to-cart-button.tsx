"use client";

import { Button, type ButtonProps } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import type { CartProductSnapshot } from "@/lib/commerce/local-cart";
import { cn } from "@/lib/utils/cn";
import { useState, type ReactNode } from "react";

interface AddToCartButtonProps {
  productId: number;
  productName: string;
  quantity?: number;
  product?: CartProductSnapshot;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: ButtonProps["variant"];
  fullWidth?: boolean;
  className?: string;
  label?: ReactNode;
  addedLabel?: string;
}

export function AddToCartButton({
  productId,
  productName,
  quantity = 1,
  product,
  disabled,
  size = "lg",
  variant = "primary",
  fullWidth = true,
  className,
  label = "Dodaj v košarico",
  addedLabel = "Dodano!",
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleClick() {
    // Fire-and-forget — cart opens instantly via optimistic update.
    void addItem(productId, quantity, product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <Button
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      disabled={disabled}
      onClick={handleClick}
      aria-label={`Dodaj ${productName} v košarico`}
      className={cn(added && "bg-[var(--color-accent-hover)]", className)}
    >
      {added ? (
        <span className="flex items-center gap-2">
          <CheckIcon /> {addedLabel}
        </span>
      ) : (
        label
      )}
    </Button>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
