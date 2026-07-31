import Link from "next/link";
import { TestimonialCard } from "@/components/marketing/testimonials";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, reviewJsonLd } from "@/lib/seo/schema";
import { fallbackTestimonials } from "@/lib/woocommerce/fallback";

export const metadata = buildPageMetadata({
  title: "Mnenja kupcev | Magu Shop",
  description:
    "Preberite mnenja kupcev Magu Shop o gel kapah, magnetnih pasovih, zapestnicah in naravnem lajšanju bolečin.",
  path: "/mnenja/",
});

export default function ReviewsPage() {
  const avg =
    fallbackTestimonials.reduce((sum, t) => sum + t.rating, 0) /
    fallbackTestimonials.length;

  const schema = reviewJsonLd({
    itemName: siteConfig.name,
    itemUrl: `${siteConfig.url}/`,
    aggregateRating: {
      ratingValue: avg,
      reviewCount: fallbackTestimonials.length,
    },
    reviews: fallbackTestimonials.map((t) => ({
      name: t.name,
      rating: t.rating,
      text: t.text,
    })),
  });

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Domov", url: `${siteConfig.url}/` },
    { name: "Mnenja", url: `${siteConfig.url}/mnenja/` },
  ]);

  return (
    <div className="premium-page min-h-screen">
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbs} />
      <Container className="py-12 md:py-16">
        <header className="max-w-2xl">
          <p className="section-label text-[var(--color-accent)]">Mnenja</p>
          <h1 className="section-title mt-2 text-[var(--color-text-primary)]">
            Kaj pravijo kupci
          </h1>
          <p className="mt-3 text-[var(--color-text-secondary)]">
            {avg.toFixed(1)} ★ povprečna ocena · {fallbackTestimonials.length}{" "}
            mnenj
          </p>
        </header>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {fallbackTestimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/trgovina/"
            className="text-sm font-semibold text-[var(--color-accent)]"
          >
            Razišči izdelke →
          </Link>
        </div>
      </Container>
    </div>
  );
}
