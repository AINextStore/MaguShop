import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { PriceDisplay } from "@/components/product/price-display";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { PRIMARY_BRACELET_SLUG } from "@/config/bracelets";
import { getMaguStory } from "@/config/magu-story";
import { SHOW_STRIKETHROUGH_PRICES } from "@/config/pricing";
import { GEL_CAP_SLUG } from "@/lib/commerce/homepage-products";
import { calcDiscountPercent } from "@/lib/utils/format-price";
import type { Product } from "@/lib/woocommerce/types";

const FALLBACK_BRACELET = {
  slug: PRIMARY_BRACELET_SLUG,
  name: "Terapevtska zapestnica z energijo",
  price: 19.99,
  regularPrice: 39.99,
  image:
    "/signature/zapestnica.webp",
  eyebrow: "Za počutje",
  lead: "Nosite jo čez dan. Diskretna je pod rokavom in daje občutek opore med delom.",
  points: ["Celodnevno", "Nastavljiva", "Brez polnjenja"],
  cta: "Oglejte si",
};

const FALLBACK_CAP = {
  slug: GEL_CAP_SLUG,
  name: "Gel kapa za migreno",
  price: 19.99,
  regularPrice: 39.99,
  image:
    "/signature/gel-kapa.jpg",
  eyebrow: "Za migreno",
  lead: "Nadenite jo ob znakih. Hlad na čelu in sencih, brez tablet in brez priprave.",
  points: ["Hladna", "Za glavo", "Tudi toplota"],
  cta: "Oglejte si",
};

interface HeroProps {
  bracelet?: Product | null;
  gelCap?: Product | null;
}

export function Hero({ bracelet = null, gelCap = null }: HeroProps) {
  return (
    <section className="bg-[var(--color-background)]">
      <Container className="pb-6 pt-10 md:pb-8 md:pt-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label text-[var(--color-accent)]">
            Naša glavna izdelka
          </p>
          <h1 className="mt-3 text-[2.35rem] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--color-text-primary)] md:text-5xl lg:text-[3.25rem]">
            Zapestnica za dan.
            <span className="mt-1 block text-[var(--color-accent)]">
              Kapa za migreno.
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-[1.7] text-[var(--color-text-secondary)] md:text-lg">
            Dva izdelka, ki ju kupci izberejo najpogosteje. Oba sta pripravljena
            za naročilo – odpremimo v 1–2 delovnih dneh, 14 dni časa za vračilo.
          </p>
        </div>
      </Container>

      <Container className="pb-12 md:pb-16">
        <div className="grid grid-cols-2 gap-3 md:gap-6">
          <SignatureCard
            product={bracelet}
            fallback={FALLBACK_BRACELET}
            priority
          />
          <SignatureCard
            product={gelCap}
            fallback={FALLBACK_CAP}
            priority
          />
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
          <li>Odprema v 1–2 delovnih dneh</li>
          <li>14-dnevno vračilo</li>
          <li>Varno plačilo</li>
        </ul>
      </Container>
    </section>
  );
}

function SignatureCard({
  product,
  fallback,
  priority,
}: {
  product: Product | null;
  fallback: typeof FALLBACK_BRACELET;
  priority?: boolean;
}) {
  const slug = product?.slug ?? fallback.slug;
  const name =
    getMaguStory(slug)?.displayName ?? product?.name ?? fallback.name;
  const price = product?.price ?? fallback.price;
  const regularPrice = product?.regularPrice ?? fallback.regularPrice;
  const discount =
    regularPrice > price ? calcDiscountPercent(regularPrice, price) : 0;
  const image = product?.images[0]?.src ?? fallback.image;
  const href = `/product/${slug}/`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-white">
      <Link
        href={href}
        className="group relative block aspect-square overflow-hidden bg-white"
        aria-label={`Ogled: ${name}`}
      >
        <Image
          src={image}
          alt={name}
          fill
          priority={priority}
          className="object-contain object-center"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-primary)] sm:left-4 sm:top-4">
          {fallback.eyebrow}
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-3 py-4 sm:px-5 sm:py-6 md:px-7 md:py-7">
        <h2 className="line-clamp-2 min-h-[2.3em] text-base font-bold leading-[1.15] tracking-[-0.03em] text-[var(--color-text-primary)] sm:min-h-[2.3em] sm:text-xl md:min-h-[2.3em] md:text-[1.75rem]">
          <Link href={href} className="hover:text-[var(--color-accent)]">
            {name}
          </Link>
        </h2>
        <p className="mt-2 hidden min-h-[3.4em] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:block md:text-[0.95rem]">
          {fallback.lead}
        </p>
        <ul className="mt-4 hidden grid-cols-3 gap-2 md:grid">
          {fallback.points.map((point) => (
            <li
              key={point}
              className="flex min-h-8 items-center justify-center rounded-full bg-[var(--color-background-subtle)] px-2 py-1 text-center text-xs font-medium text-[var(--color-text-primary)]"
            >
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col gap-3 pt-4 md:pt-6">
          <div className="flex flex-wrap items-center gap-2">
            <PriceDisplay price={price} regularPrice={regularPrice} size="sm" />
            {SHOW_STRIKETHROUGH_PRICES && discount > 0 && (
              <Badge variant="sale">−{discount}%</Badge>
            )}
          </div>
          {product ? (
            <AddToCartButton
              productId={product.id}
              productName={name}
              disabled={!product.inStock}
              size="sm"
              fullWidth
              product={{
                id: product.id,
                name,
                slug: product.slug,
                price: product.price,
                regularPrice: product.regularPrice,
                image,
              }}
              label={
                <>
                  <span className="sm:hidden">V košarico</span>
                  <span className="hidden sm:inline">Dodaj v košarico</span>
                </>
              }
              addedLabel="Dodano"
              className="!rounded-full !shadow-none"
            />
          ) : (
            <Link
              href={href}
              className="inline-flex h-9 items-center justify-center rounded-full bg-[var(--color-accent)] px-3 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] sm:h-11 sm:px-5 sm:text-sm"
            >
              {fallback.cta}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
