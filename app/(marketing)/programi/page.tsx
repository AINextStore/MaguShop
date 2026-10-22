import { ProgramDisclaimer } from "@/components/programs/disclaimer";
import { ProgramGrid } from "@/components/programs/program-grid";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/schema";

export const metadata = buildPageMetadata({
  title: "MAGU programi",
  description: "Kratke rutine za vsak dan. Brez izdelka, brez prijave.",
  path: "/programi/",
});

export default function ProgramsPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Domov", url: `${siteConfig.url}/` },
    { name: "Programi", url: `${siteConfig.url}/programi/` },
  ]);

  return (
    <div className="premium-page min-h-screen">
      <JsonLd data={breadcrumbs} />
      <Container className="py-12 md:py-16">
        <h1 className="text-4xl font-bold tracking-[-0.03em] text-[var(--color-text-primary)] md:text-5xl">
          MAGU programi
        </h1>
        <p className="mt-4 max-w-xl text-base leading-[1.7] text-[var(--color-text-secondary)] md:text-lg">
          Kratke rutine za vsak dan. Brez izdelka, brez prijave.
        </p>
        <div className="mt-10">
          <ProgramGrid />
        </div>
        <div className="mt-10">
          <ProgramDisclaimer />
        </div>
      </Container>
    </div>
  );
}
