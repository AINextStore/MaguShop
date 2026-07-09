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
          "font-semibold text-brand-900",
          isLarge ? "text-3xl" : "text-lg",
        )}
      >
        {formatPrice(price)}
      </span>
      {onSale && regularPrice > price && (
        <span
          className={cn(
            "text-brand-400 line-through",
            isLarge ? "text-lg" : "text-sm",
          )}
        >
          {formatPrice(regularPrice)}
        </span>
      )}
    </div>
  );
}
