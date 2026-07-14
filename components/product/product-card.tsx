import Image from "next/image";
import Link from "next/link";
import { PriceDisplay } from "@/components/product/price-display";
import { ProductCardCart } from "@/components/product/product-card-cart";
import { StarRating } from "@/components/ui/icon";
import type { Product } from "@/lib/woocommerce/types";
import { productToCartSnapshot } from "@/lib/commerce/cart-snapshot";
import { calcDiscountPercent } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";

interface ProductCardProps {
  product: Product;
  size?: "compact" | "default";
  className?: string;
  index?: number;
}

export function ProductCard({
  product,
  size = "default",
  className,
  index = 0,
}: ProductCardProps) {
  const image = product.images[0];
  const discount = product.onSale
    ? calcDiscountPercent(product.regularPrice, product.price)
    : 0;
  const isCompact = size === "compact";
  const categoryName = product.categories[0]?.name;

  return (
    <article
      className={cn(
        "product-card-luxe group relative flex h-full flex-col overflow-hidden",
        isCompact ? "rounded-[1.625rem]" : "rounded-[2rem]",
        className,
      )}
      style={{ animationDelay: `${Math.min(index, 10) * 70}ms` }}
    >
      <Link
        href={`/product/${product.slug}/`}
        className="product-card-media relative block aspect-square overflow-hidden"
        aria-label={`Poglej ${product.name}`}
      >
        {image ? (
          <Image
            src={image.src}
            alt={image.alt || product.name}
            fill
            className="object-contain p-8 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
            sizes={
              isCompact
                ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
          />
        ) : (
          <div className="flex h-full items-center justify-center text-brand-300/50">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M4 7h16v12H4V7zM4 7l2-3h12l2 3"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}

        <div className="product-card-media-overlay" aria-hidden />

        <div className="absolute inset-0 z-10 flex items-end justify-center p-5 opacity-0 transition-all duration-400 group-hover:opacity-100">
          <span className="translate-y-3 rounded-full bg-white px-6 py-2.5 text-sm font-semibold tracking-wide text-brand-900 shadow-xl transition-transform duration-400 group-hover:translate-y-0">
            Poglej izdelek
          </span>
        </div>

        <div className="absolute left-0 top-0 z-10 flex flex-col gap-2 p-4">
          {categoryName && (
            <span className="rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700 shadow-md backdrop-blur-sm">
              {categoryName}
            </span>
          )}
          {discount > 0 && (
            <span className="w-fit rounded-full bg-gradient-to-r from-copper-500 to-copper-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg shadow-copper-900/30">
              −{discount}%
            </span>
          )}
        </div>

        {!product.inStock && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-brand-950/55 backdrop-blur-[2px]">
            <span className="rounded-full border border-white/20 bg-brand-950/90 px-5 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              Razprodano
            </span>
          </div>
        )}
      </Link>

      <div className={cn("flex flex-1 flex-col bg-white", isCompact ? "px-5 pt-5" : "px-6 pt-6")}>
        <Link href={`/product/${product.slug}/`} className="block">
          <h3
            className={cn(
              "font-display font-bold leading-tight tracking-tight text-brand-900 transition-colors duration-300 group-hover:text-brand-600",
              isCompact ? "text-[1.0625rem]" : "text-xl",
            )}
          >
            {product.name}
          </h3>
        </Link>

        {product.ratingCount > 0 && (
          <div className="mt-2.5 flex items-center gap-2">
            <StarRating rating={product.averageRating} size={isCompact ? 12 : 14} />
            <span className="text-xs font-semibold tabular-nums text-brand-800">
              {product.averageRating.toFixed(1)}
            </span>
            <span className="text-xs text-brand-400">
              ({product.ratingCount})
            </span>
          </div>
        )}
      </div>

      <div
        className={cn(
          "product-card-action-bar mt-auto flex items-center justify-between gap-3",
          isCompact ? "px-5 py-4" : "px-6 py-5",
        )}
      >
        <PriceDisplay
          price={product.price}
          regularPrice={product.regularPrice}
          onSale={product.onSale}
          size={isCompact ? "sm" : "sm"}
          inverted
          premium
        />

        <ProductCardCart
          productId={product.id}
          productName={product.name}
          snapshot={productToCartSnapshot(product)}
          inStock={product.inStock}
          compact={isCompact}
        />
      </div>
    </article>
  );
}
