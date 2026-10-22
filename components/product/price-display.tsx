import { SHOW_STRIKETHROUGH_PRICES } from "@/config/pricing";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";

interface PriceDisplayProps {
  price: number;
  regularPrice: number;
  onSale?: boolean;
  size?: "sm" | "lg";
  className?: string;
}

export function PriceDisplay({
  price,
  regularPrice,
  size = "sm",
  className,
}: PriceDisplayProps) {
  const isLarge = size === "lg";

  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-0.5", className)}>
      <span
        className={cn(
          "font-bold tracking-[-0.01em] text-[var(--color-accent)]",
          isLarge ? "text-3xl" : "text-lg",
        )}
      >
        {formatPrice(price)}
      </span>
      {SHOW_STRIKETHROUGH_PRICES && regularPrice > price && (
        <span
          className={cn(
            "font-medium text-[var(--color-text-secondary)] line-through",
            isLarge ? "text-lg" : "text-sm",
          )}
        >
          {formatPrice(regularPrice)}
        </span>
      )}
    </div>
  );
}
