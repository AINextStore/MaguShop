import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { Container } from "@/components/ui/container";
import { PRIMARY_BRACELET_SLUG } from "@/config/bracelets";
import { GEL_CAP_SLUG } from "@/lib/commerce/homepage-products";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";
import type { Product } from "@/lib/woocommerce/types";

const FALLBACK_BRACELET = {
  slug: PRIMARY_BRACELET_SLUG,
  name: "Terapevtska zapestnica z energijo",
  price: 19.99,
  image:
    "/signature/zapestnica.webp",
  eyebrow: "Za zapestje",
  lead: "Nosite jo čez dan. Diskretna pod rokavom, nastavljiva, za občutek opore med delom.",
  points: ["Celodnevno nošenje", "Nastavljiva zaponka", "Brez polnjenja"],
  cta: "Oglej",
};

const FALLBACK_CAP = {
  slug: GEL_CAP_SLUG,
  name: "Gel kapa za migreno",
  price: 19.99,
  image:
    "/signature/gel-kapa.jpg",
  eyebrow: "Za migreno",
  lead: "Zamrznete jo in nadenete ob prvih znakih. Hlad na čelu in sencih, brez tablet.",
  points: ["Hladna terapija", "Prilega se glavi", "Tudi kratka toplota"],
  cta: "Oglej",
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
            Dva podpisna izdelka
          </p>
          <h1 className="mt-3 text-[2.35rem] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--color-text-primary)] md:text-5xl lg:text-[3.25rem]">
            Zapestnica za dan.
            <span className="mt-1 block text-[var(--color-accent)]">
              Kapa za migreno.
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-[1.7] text-[var(--color-text-secondary)] md:text-lg">
            Dva izdelka, ki ju kupci izberejo najpogosteje. Oba sta pripravljena
            za naročilo — dostava v 1–2 dneh, 14 dni časa za vračilo.
          </p>
        </div>
      </Container>

      <Container className="pb-12 md:pb-16">
        <div className="grid grid-cols-2 gap-3 md:gap-6">
          <SignatureCard
            product={bracelet}
            fallback={FALLBACK_BRACELET}
            tone="warm"
            priority
          />
          <SignatureCard
            product={gelCap}
            fallback={FALLBACK_CAP}
            tone="cool"
            priority
          />
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
          <li>Dostava v 1–2 dneh</li>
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
  tone,
  priority,
}: {
  product: Product | null;
  fallback: typeof FALLBACK_BRACELET;
  tone: "warm" | "cool";
  priority?: boolean;
}) {
  const slug = product?.slug ?? fallback.slug;
  const name = product?.name ?? fallback.name;
  const price = product?.price ?? fallback.price;
  const image = product?.images[0]?.src ?? fallback.image;
  const href = `/product/${slug}/`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-white">
      <Link
        href={href}
        className={cn(
          "group relative block aspect-[3/4] overflow-hidden md:aspect-[4/5]",
          tone === "warm" ? "bg-[#f4f1eb]" : "bg-[#eef3f1]",
        )}
        aria-label={`Ogled: ${name}`}
      >
        <span className="absolute inset-0 origin-center transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <Image
            src={image}
            alt={name}
            fill
            priority={priority}
            className="object-cover object-center"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        </span>
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-primary)]">
          {fallback.eyebrow}
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-3 py-4 sm:px-5 sm:py-6 md:px-7 md:py-7">
        <h2 className="text-base font-bold leading-[1.15] tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-xl md:text-[1.75rem]">
          <Link href={href} className="hover:text-[var(--color-accent)]">
            {name}
          </Link>
        </h2>
        <p className="mt-2 hidden text-sm leading-relaxed text-[var(--color-text-secondary)] sm:block md:text-[0.95rem]">
          {fallback.lead}
        </p>
        <ul className="mt-4 hidden flex-wrap gap-2 md:flex">
          {fallback.points.map((point) => (
            <li
              key={point}
              className="rounded-full bg-[var(--color-background-subtle)] px-3 py-1 text-xs font-medium text-[var(--color-text-primary)]"
            >
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-col gap-3 md:mt-6">
          <p className="text-sm font-bold tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-xl">
            {formatPrice(price)}
          </p>
          {product ? (
            <AddToCartButton
              productId={product.id}
              productName={name}
              disabled={!product.inStock}
              size="sm"
              fullWidth
              product={{
                id: product.id,
                name: product.name,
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
              addedLabel="✓ Dodano"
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
