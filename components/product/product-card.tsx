import Image from "next/image";
import Link from "next/link";
import { BraceletPurposeBadge } from "@/components/product/bracelet-purpose-badge";
import { SHOW_STRIKETHROUGH_PRICES } from "@/config/pricing";
import { Badge } from "@/components/ui/badge";
import { PriceDisplay } from "@/components/product/price-display";
import { ProductCardCart } from "@/components/product/product-card-cart";
import { isBraceletProduct } from "@/lib/commerce/bracelets";
import type { Product } from "@/lib/woocommerce/types";
import { calcDiscountPercent } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";
import { formatRating } from "@/lib/utils/plural";

interface ProductCardProps {
  product: Product;
  size?: "compact" | "default";
  className?: string;
}

export function ProductCard({
  product,
  size = "default",
  className,
}: ProductCardProps) {
  const image = product.images[0];
  const discount =
    product.regularPrice > product.price
      ? calcDiscountPercent(product.regularPrice, product.price)
      : 0;
  const category = product.categories[0]?.name;
  const isCompact = size === "compact";
  const isBracelet = isBraceletProduct(product);

  return (
    <article
      className={cn(
        "product-card group relative flex h-full flex-col",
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
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            sizes={
              isCompact
                ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[var(--color-text-secondary)] opacity-40">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M4 7h16v12H4V7zM4 7l2-3h12l2 3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}

        {isBracelet && (
          <BraceletPurposeBadge slug={product.slug} name={product.name} />
        )}

        {SHOW_STRIKETHROUGH_PRICES && discount > 0 && (
          <Badge variant="sale" className="absolute left-3 top-3 z-10">
            −{discount}%
          </Badge>
        )}

        {!product.inStock && (
          <span className="absolute right-3 top-3 z-10 rounded-[20px] bg-[var(--color-text-primary)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
            Razprodano
          </span>
        )}
      </Link>

      <div
        className={cn(
          "flex flex-1 flex-col",
          isCompact ? "p-[18px]" : "p-5",
        )}
      >
        {category && !isBracelet && (
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-secondary)]">
            {category}
          </p>
        )}

        <Link href={`/product/${product.slug}/`} className="block">
          <h3
            className={cn(
              "font-semibold leading-snug tracking-[-0.01em] text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-accent)]",
              isCompact ? "text-[0.9375rem]" : "text-base",
            )}
          >
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-3 text-xs font-medium text-[var(--color-text-secondary)]">
          {product.ratingCount > 0 && (
            <span>
              ★ {formatRating(product.averageRating)}
              <span className="ml-1 font-normal">({product.ratingCount})</span>
            </span>
          )}
          {product.inStock && (
            <span className="flex items-center gap-1.5 text-[var(--color-accent)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
                aria-hidden
              />
              Na zalogi
            </span>
          )}
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-4">
          <PriceDisplay
            price={product.price}
            regularPrice={product.regularPrice}
            onSale={product.onSale}
            size="sm"
          />

          <ProductCardCart
            productId={product.id}
            productName={product.name}
            inStock={product.inStock}
            compact={isCompact}
            product={{
              id: product.id,
              name: product.name,
              slug: product.slug,
              price: product.price,
              regularPrice: product.regularPrice,
              image: image?.src ?? "",
            }}
          />
        </div>
      </div>
    </article>
  );
}
