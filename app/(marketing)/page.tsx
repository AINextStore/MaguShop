import Link from "next/link";
import { BenefitsGrid } from "@/components/marketing/benefits-grid";
import { BodyMap } from "@/components/marketing/body-map";
import { CTABanner } from "@/components/marketing/cta-banner";
import { EducationalContent } from "@/components/marketing/educational-content";
import { FAQ } from "@/components/marketing/faq";
import { Hero } from "@/components/marketing/hero";
import { ProblemCategories } from "@/components/marketing/problem-categories";
import { ProblemSolution } from "@/components/marketing/problem-solution";
import { SocialProofBar } from "@/components/marketing/social-proof-bar";
import { Testimonials } from "@/components/marketing/testimonials";
import { TrustStrip } from "@/components/marketing/trust-strip";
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
      <TrustStrip />
      <SocialProofBar />
      <ProblemCategories />

      <Section>
        <SectionHeader
          label="Preizkušene rešitve"
          title="Izdelki, ki rešujejo vaše težave"
          description="Vsak izdelek je izbran z mislijo na konkretno telesno težavo – ne le kot še en produkt na policah."
        />
        <div className="mt-12">
          <ProductGrid products={products} size="compact" />
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/trgovina/"
            className="text-sm font-semibold text-brand-700 transition-colors hover:text-brand-900"
          >
            Poglej vse rešitve →
          </Link>
        </div>
      </Section>

      <Testimonials />
      <EducationalContent />
      <BodyMap />
      <ProblemSolution />
      <BenefitsGrid />
      <FAQ />
      <CTABanner />
    </>
  );
}
