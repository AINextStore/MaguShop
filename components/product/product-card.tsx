import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Icon, StarRating } from "@/components/ui/icon";
import { PriceDisplay } from "@/components/product/price-display";
import { ProductCardCart } from "@/components/product/product-card-cart";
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

const sizeStyles = {
  compact: {
    root: "rounded-[1.35rem] sm:rounded-[1.5rem]",
    imageWrap: "mx-0 rounded-t-[1.35rem] sm:rounded-t-[1.5rem]",
    imagePad: "p-6 sm:p-5",
    body: "px-4 pb-4 pt-4 sm:px-4 sm:pb-4 sm:pt-3.5",
    title: "text-[0.9375rem] font-semibold leading-snug tracking-tight sm:text-base",
    description: "text-[0.8125rem] leading-relaxed sm:text-sm",
    ratingStars: 11,
    ratingText: "text-[0.6875rem] sm:text-xs",
    badge: "right-3 top-3 text-[9px] px-2 py-0.5",
    category: "left-3 top-3 text-[9px] px-2 py-0.5",
    benefit: "text-[0.625rem] px-2 py-0.5 gap-1 sm:text-xs sm:px-2.5 sm:py-1",
    price: "sm" as const,
    footer: "gap-3 px-4 py-3.5 sm:px-4 sm:py-4",
    footerMargin: "-mx-4 sm:-mx-4",
  },
  default: {
    root: "rounded-[1.75rem]",
    imageWrap: "mx-0 rounded-t-[1.75rem]",
    imagePad: "p-8",
    body: "px-5 pb-5 pt-4",
    title: "text-lg font-semibold leading-snug tracking-tight",
    description: "text-sm leading-relaxed",
    ratingStars: 13,
    ratingText: "text-xs",
    badge: "right-4 top-4",
    category: "left-4 top-4 text-[10px] px-2.5 py-0.5",
    benefit: "text-[0.6875rem] px-2.5 py-1 gap-1.5",
    price: "sm" as const,
    footer: "gap-3.5 px-5 py-4",
    footerMargin: "-mx-5",
  },
};

const benefitMatchers: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /hlajen|hladn|cool|mraz|termo/i, label: "Hlajenje" },
  { pattern: /lajš|boleč|pain|migren|glavobol|olajš/i, label: "Hitro olajšanje" },
  { pattern: /sprost|relax|napet|stres/i, label: "Sprostitev" },
  { pattern: /okrev|recovery|regener/i, label: "Okrevanje" },
  { pattern: /narav|natural|brez zdravil/i, label: "Naravna rešitev" },
  { pattern: /sloven/i, label: "Slovenska znamka" },
  { pattern: /udobj|comfort|nošen/i, label: "Udobna uporaba" },
];

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const trimmed = text.slice(0, maxLength).trimEnd();
  const lastSpace = trimmed.lastIndexOf(" ");
  const base = lastSpace > maxLength * 0.6 ? trimmed.slice(0, lastSpace) : trimmed;
  return `${base}…`;
}

function getProblemDescription(product: Product, compact: boolean): string | null {
  const stripped = stripHtml(product.shortDescription);
  if (stripped) {
    return truncate(stripped, compact ? 68 : 88);
  }

  const firstBenefit = product.benefits?.[0];
  if (firstBenefit) {
    const lower = firstBenefit.charAt(0).toLowerCase() + firstBenefit.slice(1);
    return truncate(`Pomaga pri ${lower}`, compact ? 68 : 88);
  }

  return null;
}

function getBenefitBadges(product: Product, max: number): string[] {
  const badges: string[] = [];
  const seen = new Set<string>();

  const sources = [
    ...(product.benefits ?? []),
    stripHtml(product.shortDescription),
    product.categories[0]?.name ?? "",
  ];

  for (const source of sources) {
    for (const matcher of benefitMatchers) {
      if (matcher.pattern.test(source) && !seen.has(matcher.label)) {
        badges.push(matcher.label);
        seen.add(matcher.label);
        if (badges.length >= max) return badges;
      }
    }
  }

  if (badges.length === 0 && product.benefits?.length) {
    return product.benefits.slice(0, max).map((benefit) => truncate(benefit, 20));
  }

  return badges;
}

function formatReviewCount(count: number): string {
  return count === 1 ? "1 mnenje" : `${count} mnenj`;
}

function ProductCardRating({
  rating,
  count,
  starSize,
  textSize,
}: {
  rating: number;
  count: number;
  starSize: number;
  textSize: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
      <StarRating rating={rating} size={starSize} />
      <span className={cn("font-semibold tabular-nums text-brand-800", textSize)}>
        {rating.toFixed(1)}
      </span>
      <span className={cn("text-brand-400/90", textSize)}>
        · {formatReviewCount(count)}
      </span>
    </div>
  );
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
  const s = sizeStyles[size];
  const isCompact = size === "compact";
  const problemDescription = getProblemDescription(product, isCompact);
  const benefitBadges = getBenefitBadges(product, isCompact ? 2 : 3);
  const categoryName = product.categories[0]?.name;

  return (
    <article
      className={cn(
        "card-product group relative flex h-full flex-col overflow-hidden",
        s.root,
        className,
      )}
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      <Link
        href={`/product/${product.slug}/`}
        className={cn(
          "product-image-stage relative block aspect-[4/3.5] overflow-hidden",
          s.imageWrap,
        )}
      >
        <div className={cn("relative h-full w-full", s.imagePad)}>
          {image ? (
            <Image
              src={image.src}
              alt={image.alt || product.name}
              fill
              className="object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              sizes={
                isCompact
                  ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              }
            />
          ) : (
            <div className="flex h-full items-center justify-center text-brand-200/80">
              <Icon name="package" size={40} strokeWidth={1.25} />
            </div>
          )}
        </div>

        <div className="product-card-shine" aria-hidden />

        {categoryName && (
          <span
            className={cn(
              "absolute z-10 rounded-full bg-white/90 font-semibold uppercase tracking-wider text-brand-600 shadow-sm backdrop-blur-sm ring-1 ring-white/80",
              s.category,
            )}
          >
            {categoryName}
          </span>
        )}

        {discount > 0 && (
          <Badge variant="sale" className={cn("absolute z-10 shadow-md", s.badge)}>
            −{discount}%
          </Badge>
        )}

        {!product.inStock && (
          <span className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-brand-950/85 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
            Razprodano
          </span>
        )}
      </Link>

      <div className={cn("flex flex-1 flex-col", s.body)}>
        <Link href={`/product/${product.slug}/`} className="block">
          <h3
            className={cn(
              "font-display text-brand-900 transition-colors duration-300 group-hover:text-brand-600",
              s.title,
            )}
          >
            {product.name}
          </h3>
        </Link>

        {product.ratingCount > 0 && (
          <div className="mt-2">
            <ProductCardRating
              rating={product.averageRating}
              count={product.ratingCount}
              starSize={s.ratingStars}
              textSize={s.ratingText}
            />
          </div>
        )}

        {problemDescription && (
          <p
            className={cn(
              "mt-2.5 line-clamp-2 text-ink-muted/90",
              s.description,
            )}
          >
            {problemDescription}
          </p>
        )}

        {benefitBadges.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {benefitBadges.map((label) => (
              <li
                key={label}
                className={cn(
                  "benefit-pill inline-flex items-center rounded-full font-medium",
                  s.benefit,
                )}
              >
                {label}
              </li>
            ))}
          </ul>
        )}

        <div className={cn("product-card-footer mt-auto", s.footerMargin, s.footer)}>
          <PriceDisplay
            price={product.price}
            regularPrice={product.regularPrice}
            onSale={product.onSale}
            size={s.price}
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
      </div>
    </article>
  );
}
