import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-900 via-brand-950 to-midnight py-16 text-white md:py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--accent)_8%,transparent),transparent_55%)]"
        aria-hidden
      />

      <Container className="relative text-center">
        <h2 className="section-title mx-auto max-w-xl text-white">
          Poiščite rešitev za svojo bolečino
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
          Začnite z izbiro področja ali brskajte po preizkušenih rešitvah naših
          kupcev.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/trgovina/" className="w-full sm:w-auto">
            <Button size="lg" variant="warm" className="w-full shadow-copper-900/30 sm:w-auto">
              Ogled izdelkov
            </Button>
          </Link>
          <Link href="/#problem-categories" className="w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              className="w-full border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white sm:w-auto"
            >
              Najdi svojo rešitev
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
