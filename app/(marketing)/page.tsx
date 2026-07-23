import Link from "next/link";
import { BenefitsGrid } from "@/components/marketing/benefits-grid";
import { SolutionFinder } from "@/components/marketing/solution-finder";
import { BrandStory } from "@/components/marketing/brand-story";
import { CTABanner } from "@/components/marketing/cta-banner";
import { FAQ } from "@/components/marketing/faq";
import { Hero } from "@/components/marketing/hero";
import { ProblemSolution } from "@/components/marketing/problem-solution";
import { SocialProofBar } from "@/components/marketing/social-proof-bar";
import { Testimonials } from "@/components/marketing/testimonials";
import { TrustBadges } from "@/components/marketing/trust-badges";
import { ProductGrid } from "@/components/product/product-grid";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { faqJsonLd } from "@/lib/seo/schema";
import { fallbackFaq } from "@/lib/woocommerce/fallback";
import { getProducts } from "@/lib/woocommerce/products";

export const revalidate = 3600;

export default async function HomePage() {
  const products = await getProducts();
  const faqSchema = faqJsonLd(fallbackFaq);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <SocialProofBar />
      <SolutionFinder />
      <ProblemSolution />
      <BrandStory />

      <Section variant="muted">
        <SectionHeader
          label="Izdelki"
          title="Izbrano z razlogom"
          description="Vsak izdelek v naši trgovini je prestal test vsakdana – najprej pri nas, nato pri tisočih kupcev."
        />
        <div className="mt-12">
          <ProductGrid products={products} size="compact" />
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/trgovina/"
            className="text-sm font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
          >
            Poglej vse izdelke →
          </Link>
        </div>
      </Section>

      <BenefitsGrid />
      <Testimonials />
      <TrustBadges />
      <FAQ />
      <CTABanner />
    </>
  );
}
