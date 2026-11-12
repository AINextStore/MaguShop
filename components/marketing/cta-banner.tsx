import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { InlineIcon } from "@/components/ui/inline-icons";
import { PRIMARY_BRACELET_SLUG } from "@/config/bracelets";
import { GEL_CAP_SLUG } from "@/lib/commerce/homepage-products";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-text-primary)] py-16 text-white md:py-20">
      <Container className="relative text-center">
        <p className="section-label text-white/60">Naročilo</p>
        <h2 className="section-title mt-3 text-white">
          Zapestnica ali kapa.
          <span className="mt-1 block text-[#7fb8a4]">Oboje lahko naročite danes.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-[1.6] text-white/70">
          Terapevtska zapestnica za vsak dan. Gel kapa, ko pride migrena.
          Odprema v 1–2 delovnih dneh, 14 dni za vračilo.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href={`/product/${PRIMARY_BRACELET_SLUG}/`}>
            <Button size="lg">Terapevtska zapestnica</Button>
          </Link>
          <Link href={`/product/${GEL_CAP_SLUG}/`}>
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 bg-transparent text-white hover:border-white hover:bg-white hover:text-[var(--color-text-primary)]"
            >
              Gel kapa za migreno
            </Button>
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/60">
          <span className="flex items-center gap-2">
            <InlineIcon name="truck" size={15} />
            Odprema v 1–2 delovnih dneh
          </span>
          <span className="flex items-center gap-2">
            <InlineIcon name="return" size={15} />
            14-dnevni odstop
          </span>
          <span className="flex items-center gap-2">
            <InlineIcon name="lock" size={15} />
            Varno plačilo
          </span>
        </div>
      </Container>
    </section>
  );
}
