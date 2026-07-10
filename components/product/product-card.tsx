import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PriceDisplay } from "@/components/product/price-display";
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
    frame: "rounded-xl",
    aspect: "aspect-square",
    body: "p-3.5 pt-3",
    title: "text-sm font-bold leading-snug",
    desc: "hidden",
    price: "sm" as const,
    badge: "left-2.5 top-2.5 text-[10px] px-2 py-0.5",
    category: "text-[10px]",
    rating: "text-[11px]",
  },
  default: {
    root: "rounded-[1.5rem]",
    frame: "rounded-[1.1rem]",
    aspect: "aspect-square",
    body: "p-5",
    title: "text-base font-bold leading-snug",
    desc: "line-clamp-2 text-sm leading-relaxed text-ink-muted",
    price: "sm" as const,
    badge: "left-3 top-3",
    category: "text-[10px]",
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

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden border border-stone-200/70 bg-gradient-to-b from-white via-surface to-stone-50/60 shadow-[0_2px_12px_color-mix(in_srgb,var(--brand-950)_4%,transparent)] transition-all duration-300 hover:-translate-y-0.5 hover:border-copper-200/60 hover:shadow-[0_12px_32px_color-mix(in_srgb,var(--brand-950)_8%,transparent)]",
        s.root,
        className,
      )}
    >
      <div className={cn("p-3 pb-0", size === "compact" && "p-2.5 pb-0")}>
        <Link
          href={`/product/${product.slug}/`}
          className={cn(
            "relative block overflow-hidden bg-gradient-to-br from-brand-50/80 via-sage-50/40 to-copper-50/30",
            s.aspect,
            s.frame,
          )}
        >
          {image ? (
            <Image
              src={image.src}
              alt={image.alt || product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              sizes={
                size === "compact"
                  ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              }
            />
          ) : (
            <div className="flex h-full items-center justify-center text-3xl opacity-40">
              📦
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          {discount > 0 && (
            <Badge variant="sale" className={cn("absolute", s.badge)}>
              -{discount}%
            </Badge>
          )}

          {!product.inStock && (
            <span className="absolute right-2.5 top-2.5 rounded-full bg-brand-950/75 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
              Razprodano
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 flex translate-y-full justify-center pb-3 transition-transform duration-300 group-hover:translate-y-0">
            <span className="rounded-full border border-white/60 bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold text-brand-800 shadow-md backdrop-blur-sm">
              Poglej izdelek
            </span>
          </div>
        </Link>
      </div>

      <div className={cn("flex flex-1 flex-col", s.body)}>
        {category && (
          <p className={cn("section-label mb-1.5 text-copper-500/90", s.category)}>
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

        {s.desc !== "hidden" && product.shortDescription && (
          <p
            className={cn("mt-2", s.desc)}
            dangerouslySetInnerHTML={{ __html: product.shortDescription }}
          />
        )}

        <div
          className={cn(
            "mt-auto flex items-end justify-between gap-2 border-t border-stone-200/60",
            size === "compact" ? "pt-2.5" : "pt-4",
          )}
        >
          <PriceDisplay
            price={product.price}
            regularPrice={product.regularPrice}
            onSale={product.onSale}
            size={s.price}
          />
          {product.ratingCount > 0 && (
            <span
              className={cn(
                "flex shrink-0 items-center gap-0.5 rounded-full bg-copper-50/80 px-2 py-0.5 font-medium text-copper-700",
                s.rating,
              )}
            >
              <span className="text-copper-400">★</span>
              {product.averageRating.toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
