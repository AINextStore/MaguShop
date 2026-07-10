import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-900 via-brand-950 to-midnight pb-20 pt-20 text-white md:pb-24 md:pt-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,color-mix(in_srgb,var(--copper-400)_10%,transparent),transparent_50%)]"
        aria-hidden
      />
      <Container className="relative text-center">
        <p className="section-label text-copper-300/90">Začnite danes</p>
        <h2 className="section-title mt-3 text-white">
          Pripravljeni na{" "}
          <span className="text-gradient-warm">olajšanje</span>?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-white/70">
          Izberite izdelek, ki ustreza vašim potrebam. Hitra dostava in garancija
          zadovoljstva.
        </p>
        <Link href="/trgovina/" className="mt-10 inline-block">
          <Button size="lg" variant="warm" className="shadow-copper-900/40">
            Nakupuj zdaj
          </Button>
        </Link>
      </Container>
    </section>
  );
}
