import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export function CTABanner() {
  return (
    <Section variant="brand" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--accent)_18%,transparent),transparent_58%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,color-mix(in_srgb,var(--copper-400)_12%,transparent),transparent_55%)]"
        aria-hidden
      />
      <div className="relative text-center">
        <p className="section-label text-copper-300">Začnite danes</p>
        <h2 className="section-title mt-3 text-white">
          Pripravljeni na{" "}
          <span className="text-gradient-warm">olajšanje</span>?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-brand-200/90">
          Izberite izdelek, ki ustreza vašim potrebam. Hitra dostava in garancija
          zadovoljstva.
        </p>
        <Link href="/trgovina/" className="mt-10 inline-block">
          <Button
            size="lg"
            variant="warm"
            className="shadow-copper-700/30"
          >
            Nakupuj zdaj
          </Button>
        </Link>
      </div>
    </Section>
  );
}
