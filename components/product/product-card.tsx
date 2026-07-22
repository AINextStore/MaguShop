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
    root: "rounded-2xl",
    body: "p-3.5",
    title: "text-[0.9rem] font-semibold leading-snug",
    category: "text-[9px]",
    price: "sm" as const,
    badge: "left-2.5 top-2.5 text-[9px] px-2 py-0.5",
    rating: "text-[10px]",
  },
  default: {
    root: "rounded-[1.35rem]",
    body: "p-5",
    title: "text-base font-semibold leading-snug",
    category: "text-[10px]",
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
        "group relative flex h-full flex-col overflow-hidden",
        "bg-gradient-to-b from-stone-50/95 via-surface to-sage-50/50",
        "ring-1 ring-brand-900/[0.07]",
        "shadow-[0_4px_24px_color-mix(in_srgb,var(--brand-950)_6%,transparent)]",
        "transition-all duration-400",
        "hover:-translate-y-0.5 hover:ring-brand-300/40",
        "hover:shadow-[0_16px_40px_color-mix(in_srgb,var(--brand-950)_10%,transparent)]",
        s.root,
        className,
      )}
    >
      <Link
        href={`/product/${product.slug}/`}
        className="relative block aspect-square overflow-hidden bg-brand-50/60"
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

        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {discount > 0 && (
          <Badge variant="sale" className={cn("absolute z-10", s.badge)}>
            -{discount}%
          </Badge>
        )}

        {!product.inStock && (
          <span className="absolute right-2.5 top-2.5 z-10 rounded-full bg-brand-900/75 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
            Razprodano
          </span>
        )}
      </Link>

      <div className={cn("flex flex-1 flex-col", s.body)}>
        {category && (
          <p
            className={cn(
              "mb-1.5 font-semibold uppercase tracking-[0.18em] text-copper-600/90",
              s.category,
            )}
          >
            {category}
          </p>
        )}

        <Link href={`/product/${product.slug}/`} className="block">
          <h3
            className={cn(
              "font-display text-brand-900 transition-colors group-hover:text-brand-600",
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
                  "flex shrink-0 items-center gap-0.5 rounded-full bg-brand-50 px-2 py-0.5 font-medium text-brand-700 ring-1 ring-brand-100",
                  s.rating,
                )}
              >
                <span className="text-copper-500">★</span>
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
