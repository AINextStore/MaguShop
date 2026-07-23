import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { InlineIcon } from "@/components/ui/inline-icons";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-text-primary)] py-16 text-white md:py-20">
      <Container className="relative text-center">
        <p className="section-label text-white/60">Vaša zgodba se lahko začne danes</p>
        <h2 className="section-title mt-3 text-white">
          Kako bo izgledal vaš jutri{" "}
          <span className="text-[#7fb8a4]">brez bolečine</span>?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-[1.6] text-white/70">
          Izberite izdelek za svojo težavo. Če v 14 dneh ne začutite razlike,
          vam vrnemo denar – brez vprašanj.
        </p>
        <Link href="/trgovina/" className="mt-10 inline-block">
          <Button size="lg">Nakupuj zdaj</Button>
        </Link>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/60">
          <span className="flex items-center gap-2">
            <InlineIcon name="truck" size={15} />
            Dostava v 1–2 dneh
          </span>
          <span className="flex items-center gap-2">
            <InlineIcon name="return" size={15} />
            14-dnevna garancija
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
