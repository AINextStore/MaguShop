import { GuidesIndex } from "@/components/guides/guides-index";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { getAllGuides } from "@/content/guides/articles";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/schema";

export const metadata = buildPageMetadata({
  title: "Nasveti za lajšanje bolečin | Magu Shop",
  description:
    "15+ vodnikov o migreni, bolečinah v vratu in hrbtu, hladni in toplotni terapiji, magnetni podpori in ergonomiji – z jasnimi kratkimi odgovori.",
  path: "/nasveti/",
});

export default function GuidesIndexPage() {
  const guides = getAllGuides();
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Domov", url: `${siteConfig.url}/` },
    { name: "Nasveti", url: `${siteConfig.url}/nasveti/` },
  ]);

  return (
    <div className="premium-page min-h-screen bg-[var(--color-background-subtle)]">
      <JsonLd data={breadcrumbs} />
      <Container className="py-10 md:py-14">
        <GuidesIndex guides={guides} />
      </Container>
    </div>
  );
}
