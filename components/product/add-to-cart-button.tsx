"use client";

import { Button, type ButtonProps } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { cn } from "@/lib/utils/cn";
import { useState, type ReactNode } from "react";

interface AddToCartButtonProps {
  productId: number;
  productName: string;
  quantity?: number;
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
  disabled,
  size = "lg",
  variant = "primary",
  fullWidth = true,
  className,
  label = "Dodaj v košarico",
  addedLabel = "Dodano!",
}: AddToCartButtonProps) {
  const { addItem, isLoading } = useCart();
  const [added, setAdded] = useState(false);

  async function handleClick() {
    await addItem(productId, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <Button
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      disabled={disabled || isLoading}
      onClick={() => void handleClick()}
      aria-label={`Dodaj ${productName} v košarico`}
      className={cn(added && "bg-brand-500 shadow-brand-500/30", className)}
    >
      {added ? (
        <span className="flex items-center gap-2">
          <CheckIcon /> {addedLabel}
        </span>
      ) : isLoading ? (
        <span className="flex items-center gap-1.5">
          <Spinner />
          {size === "sm" ? null : <span>Dodajam...</span>}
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
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" className="animate-spin" aria-hidden>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" strokeDasharray="32" strokeLinecap="round" opacity="0.3" />
    </svg>
  );
}
