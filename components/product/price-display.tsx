import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";

interface PriceDisplayProps {
  price: number;
  regularPrice: number;
  onSale?: boolean;
  size?: "sm" | "lg";
  premium?: boolean;
  className?: string;
}

export function PriceDisplay({
  price,
  regularPrice,
  onSale,
  size = "sm",
  premium = false,
  className,
}: PriceDisplayProps) {
  const isLarge = size === "lg";

  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-0.5", className)}>
      <span
        className={cn(
          "font-display font-bold tracking-tight text-brand-900",
          premium && !isLarge && "text-xl",
          !premium && !isLarge && "text-lg font-semibold",
          isLarge && "text-3xl",
        )}
      >
        {formatPrice(price)}
      </span>
      {onSale && regularPrice > price && (
        <span
          className={cn(
            "font-medium text-brand-400/80 line-through decoration-brand-300/60",
            isLarge ? "text-lg" : premium ? "text-sm" : "text-sm",
          )}
        >
          {formatPrice(regularPrice)}
        </span>
      )}
    </div>
  );
}
