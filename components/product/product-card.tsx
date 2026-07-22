import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PriceDisplay } from "@/components/product/price-display";
import { ProductCardCart } from "@/components/product/product-card-cart";
import type { Product } from "@/lib/woocommerce/types";
import { calcDiscountPercent } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";

interface ProductCardProps {
  product: Product;
  size?: "compact" | "default";
  className?: string;
}

const sizeStyles = {
  compact: {
    root: "rounded-[var(--radius-card)]",
    body: "p-[18px]",
    title: "text-[0.9rem] font-semibold leading-snug",
    category: "text-[11px]",
    price: "sm" as const,
    badge: "left-2.5 top-2.5 text-[9px] px-2 py-0.5",
    rating: "text-[10px]",
  },
  default: {
    root: "rounded-[var(--radius-card)]",
    body: "p-5",
    title: "text-base font-semibold leading-snug",
    category: "text-[11px]",
    price: "sm" as const,
    badge: "left-3 top-3",
    rating: "text-xs",
  },
};

export function ProductCard({
  product,
  size = "default",
  className,
}: ProductCardProps) {
  const image = product.images[0];
  const discount = product.onSale
    ? calcDiscountPercent(product.regularPrice, product.price)
    : 0;
  const s = sizeStyles[size];
  const category = product.categories[0]?.name;
  const isCompact = size === "compact";

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden bg-white",
        "border-[0.5px] border-[var(--color-border)]",
        "shadow-[0_1px_3px_rgba(0,0,0,0.04)]",
        "transition-colors duration-200",
        "hover:border-[var(--color-accent)]/40",
        s.root,
        className,
      )}
    >
      <Link
        href={`/product/${product.slug}/`}
        className="relative block aspect-square overflow-hidden bg-[var(--color-background-subtle)]"
      >
        {image ? (
          <Image
            src={image.src}
            alt={image.alt || product.name}
            fill
            className="object-cover transition-transform duration-600 ease-out group-hover:scale-[1.04]"
            sizes={
              isCompact
                ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
          />
        ) : (
          <div className="flex h-full items-center justify-center text-3xl opacity-30">
            📦
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {discount > 0 && (
          <Badge variant="sale" className={cn("absolute z-10", s.badge)}>
            -{discount}%
          </Badge>
        )}

        {!product.inStock && (
          <span className="absolute right-2.5 top-2.5 z-10 rounded-[var(--radius-pill)] bg-[var(--color-text-primary)]/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur-sm">
            Razprodano
          </span>
        )}
      </Link>

      <div className={cn("flex flex-1 flex-col", s.body)}>
        {category && (
          <p
            className={cn(
              "mb-1.5 font-semibold uppercase tracking-[0.1em] text-[var(--color-text-secondary)]",
              s.category,
            )}
          >
            {category}
          </p>
        )}

        <Link href={`/product/${product.slug}/`} className="block">
          <h3
            className={cn(
              "font-display text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-accent)]",
              s.title,
            )}
          >
            {product.name}
          </h3>
        </Link>

        <div className="mt-auto pt-3">
          <div className="flex items-end justify-between gap-2">
            <PriceDisplay
              price={product.price}
              regularPrice={product.regularPrice}
              onSale={product.onSale}
              size={s.price}
            />
            {product.ratingCount > 0 && (
              <span
                className={cn(
                  "flex shrink-0 items-center gap-0.5 rounded-[var(--radius-pill)] bg-[var(--color-background-subtle)] px-2 py-0.5 font-medium text-[var(--color-text-secondary)] border border-[var(--color-border)]",
                  s.rating,
                )}
              >
                <span className="text-[var(--color-warning)]">★</span>
                {product.averageRating.toFixed(1)}
              </span>
            )}
          </div>

          <ProductCardCart
            productId={product.id}
            productName={product.name}
            inStock={product.inStock}
            compact={isCompact}
          />
        </div>
      </div>
    </article>
  );
}
