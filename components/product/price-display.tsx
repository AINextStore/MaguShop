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
  onSale,
  size = "sm",
  className,
}: PriceDisplayProps) {
  const isLarge = size === "lg";

  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-bold tracking-[-0.01em] text-[var(--color-accent)]",
          isLarge ? "text-3xl" : "text-lg",
        )}
      >
        {formatPrice(price)}
      </span>
      {onSale && regularPrice > price && (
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
