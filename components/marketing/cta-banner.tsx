import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-text-primary)] py-16 text-white md:py-20">
      <Container className="relative text-center">
        <p className="section-label text-white/60">Začnite danes</p>
        <h2 className="section-title mt-3 text-white">
          Pripravljeni na{" "}
          <span className="text-[var(--color-accent)]">olajšanje</span>?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-[1.6] text-white/70">
          Izberite izdelek, ki ustreza vašim potrebam. Hitra dostava in garancija
          zadovoljstva.
        </p>
        <Link href="/trgovina/" className="mt-10 inline-block">
          <Button size="lg">Nakupuj zdaj</Button>
        </Link>
      </Container>
    </section>
  );
}
