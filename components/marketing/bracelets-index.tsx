import Image from "next/image";
import Link from "next/link";
import { getBraceletWhyLabel } from "@/config/bracelets";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { formatPrice } from "@/lib/utils/format-price";
import type { Product } from "@/lib/woocommerce/types";

interface BraceletsIndexProps {
  bracelets: Product[];
}

export function BraceletsIndex({ bracelets }: BraceletsIndexProps) {
  return (
    <>
      <section className="border-b border-[var(--color-border)] bg-[var(--color-background-subtle)]">
        <Container className="py-14 md:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
            Magu Shop
          </p>
          <h1 className="section-title mt-3 max-w-2xl text-3xl md:text-4xl lg:text-5xl">
            Poišči svojo zapestnico
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[var(--color-text-secondary)] md:text-lg">
            Terapevtske in magnetne zapestnice za vsakodnevno udobje zapestja in
            sklepov – od jeklene klasike do naravnih kamnov. Izberite model, ki
            vam ustreza po materialu in namenu.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
            Ni zdravilo in ne zdravi bolezni. Gre za naravno podporo in občutek
            opore pri nošenju – z 14-dnevnim vračilom, če vam ne ustreza.
          </p>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {bracelets.map((product) => {
            const image = product.images[0];
            const why = getBraceletWhyLabel(product.slug, product.name);
            return (
              <Link
                key={product.id}
                href={`/product/${product.slug}/`}
                className="product-card group flex flex-col overflow-hidden transition-[border-color,transform] duration-200 hover:-translate-y-0.5"
              >
                <div className="relative aspect-square overflow-hidden bg-[var(--color-background-subtle)]">
                  {image ? (
                    <Image
                      src={image.src}
                      alt={image.alt || product.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 280px"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)]">
                    {why}
                  </p>
                  <h2 className="mt-2 text-base font-semibold leading-snug tracking-[-0.01em] text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
                    {product.name.replace(/\s+MAGU$/i, "")}
                  </h2>
                  <p className="mt-auto pt-4 text-lg font-bold text-[var(--color-accent)]">
                    {formatPrice(product.price)}
                  </p>
                  <span className="mt-3 text-sm font-semibold text-[var(--color-text-primary)]">
                    Ogled izdelka →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {bracelets.length === 0 && (
          <p className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white px-6 py-12 text-center text-[var(--color-text-secondary)]">
            Trenutno ni zapestnic na zalogi. Poglejte{" "}
            <Link href="/trgovina/" className="font-semibold text-[var(--color-accent)]">
              celotno trgovino
            </Link>
            .
          </p>
        )}

        <div className="mt-12 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-[#F5F6F3] p-6 text-center md:p-8">
          <p className="text-sm text-[var(--color-text-secondary)]">
            Niste prepričani? Pišite nam – z veseljem pomagamo izbrati.
          </p>
          <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/kontakt/">
              <Button variant="outline">Kontakt</Button>
            </Link>
            <Link href="/trgovina/">
              <Button>Vsa trgovina</Button>
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}
