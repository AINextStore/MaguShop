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
    root: "rounded-2xl sm:rounded-[1.35rem]",
    imageWrap: "mx-3 mt-3 rounded-xl sm:mx-3",
    imagePad: "p-5 sm:p-4",
    body: "px-4 pb-4 pt-4 sm:pt-3.5",
    title: "text-base font-semibold leading-snug tracking-tight sm:text-[0.9375rem]",
    description: "text-sm leading-relaxed sm:text-[0.8125rem]",
    ratingStars: "text-xs sm:text-[0.7rem]",
    ratingText: "text-xs sm:text-[0.6875rem]",
    badge: "left-2 top-2 text-[9px] px-2 py-0.5",
    benefit: "text-xs px-2.5 py-1 gap-1 sm:text-[0.625rem]",
    price: "sm" as const,
    footer: "mt-4 gap-3",
  },
  default: {
    root: "rounded-[1.75rem]",
    imageWrap: "mx-4 mt-4 rounded-2xl",
    imagePad: "p-6",
    body: "px-5 pb-5 pt-4",
    title: "text-lg font-semibold leading-snug tracking-tight",
    description: "text-sm leading-relaxed",
    ratingStars: "text-sm",
    ratingText: "text-xs",
    badge: "left-3 top-3",
    benefit: "text-[0.6875rem] px-2.5 py-1 gap-1.5",
    price: "sm" as const,
    footer: "mt-5 gap-4",
  },
};

const benefitMatchers: Array<{
  pattern: RegExp;
  icon: string;
  label: string;
}> = [
  { pattern: /hlajen|hladn|cool|mraz|termo/i, icon: "❄️", label: "Hlajenje" },
  { pattern: /lajš|boleč|pain|migren|glavobol|olajš/i, icon: "⚡", label: "Hitro olajšanje" },
  { pattern: /sprost|relax|napet|stres/i, icon: "🧘", label: "Sprostitev" },
  { pattern: /okrev|recovery|regener/i, icon: "💪", label: "Okrevanje" },
  { pattern: /narav|natural|brez zdravil/i, icon: "🌿", label: "Naravna rešitev" },
  { pattern: /sloven/i, icon: "🇸🇮", label: "Slovenska znamka" },
  { pattern: /udobj|comfort|nošen/i, icon: "✨", label: "Udobna uporaba" },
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
    return truncate(stripped, compact ? 72 : 96);
  }

  const firstBenefit = product.benefits?.[0];
  if (firstBenefit) {
    const lower = firstBenefit.charAt(0).toLowerCase() + firstBenefit.slice(1);
    return truncate(`Pomaga pri ${lower}`, compact ? 72 : 96);
  }

  return null;
}

function getBenefitBadges(product: Product, max: number) {
  const badges: Array<{ icon: string; label: string }> = [];
  const seen = new Set<string>();

  const sources = [
    ...(product.benefits ?? []),
    stripHtml(product.shortDescription),
    product.categories[0]?.name ?? "",
  ];

  for (const source of sources) {
    for (const matcher of benefitMatchers) {
      if (matcher.pattern.test(source) && !seen.has(matcher.label)) {
        badges.push({ icon: matcher.icon, label: matcher.label });
        seen.add(matcher.label);
        if (badges.length >= max) return badges;
      }
    }
  }

  if (badges.length === 0 && product.benefits?.length) {
    return product.benefits.slice(0, max).map((benefit) => ({
      icon: "✓",
      label: truncate(benefit, 22),
    }));
  }

  return badges;
}

function formatReviewCount(count: number): string {
  return count === 1 ? "1 mnenje" : `${count} mnenj`;
}

function StarRating({
  rating,
  count,
  starSize,
  textSize,
}: {
  rating: number;
  count: number;
  starSize: string;
  textSize: string;
}) {
  const filledStars = Math.min(5, Math.max(0, Math.round(rating)));

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <span className={cn("flex leading-none tracking-tight", starSize)} aria-hidden>
        {Array.from({ length: 5 }, (_, index) => (
          <span
            key={index}
            className={index < filledStars ? "text-copper-400" : "text-stone-200"}
          >
            ★
          </span>
        ))}
      </span>
      <span className={cn("font-semibold text-brand-800", textSize)}>
        {rating.toFixed(1)}
      </span>
      <span className={cn("text-brand-400", textSize)}>
        ({formatReviewCount(count)})
      </span>
    </div>
  );
}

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
  const isCompact = size === "compact";
  const problemDescription = getProblemDescription(product, isCompact);
  const benefitBadges = getBenefitBadges(product, isCompact ? 2 : 3);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden bg-white",
        "ring-1 ring-stone-200/80",
        "shadow-[0_8px_30px_color-mix(in_srgb,var(--brand-950)_4%,transparent)]",
        "transition-all duration-400",
        "hover:-translate-y-1 hover:ring-brand-200/70",
        "hover:shadow-[0_20px_48px_color-mix(in_srgb,var(--brand-950)_8%,transparent)]",
        s.root,
        className,
      )}
    >
      <Link
        href={`/product/${product.slug}/`}
        className={cn(
          "relative block aspect-square overflow-hidden bg-gradient-to-b from-stone-50 to-brand-50/40",
          s.imageWrap,
        )}
      >
        <div className={cn("relative h-full w-full", s.imagePad)}>
          {image ? (
            <Image
              src={image.src}
              alt={image.alt || product.name}
              fill
              className="object-contain transition-transform duration-600 ease-out group-hover:scale-[1.03]"
              sizes={
                isCompact
                  ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              }
            />
          ) : (
            <div className="flex h-full items-center justify-center text-4xl opacity-20">
              📦
            </div>
          )}
        </div>

        {discount > 0 && (
          <Badge variant="sale" className={cn("absolute z-10", s.badge)}>
            -{discount}%
          </Badge>
        )}

        {!product.inStock && (
          <span className="absolute right-2.5 top-2.5 z-10 rounded-full bg-brand-900/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
            Razprodano
          </span>
        )}
      </Link>

      <div className={cn("flex flex-1 flex-col", s.body)}>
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

        {product.ratingCount > 0 && (
          <div className="mt-2.5">
            <StarRating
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
              "mt-2.5 text-ink-muted",
              s.description,
            )}
          >
            <span className="text-brand-300">&ldquo;</span>
            {problemDescription}
            <span className="text-brand-300">&rdquo;</span>
          </p>
        )}

        {benefitBadges.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {benefitBadges.map((badge) => (
              <li
                key={badge.label}
                className={cn(
                  "inline-flex items-center rounded-full bg-brand-50/90 font-medium text-brand-700 ring-1 ring-brand-100/80",
                  s.benefit,
                )}
              >
                <span aria-hidden>{badge.icon}</span>
                <span>{badge.label}</span>
              </li>
            ))}
          </ul>
        )}

        <div className={cn("mt-auto flex flex-col", s.footer)}>
          <PriceDisplay
            price={product.price}
            regularPrice={product.regularPrice}
            onSale={product.onSale}
            size={s.price}
            className="[&_span:first-child]:text-xl [&_span:first-child]:font-bold [&_span:first-child]:tracking-tight"
          />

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
