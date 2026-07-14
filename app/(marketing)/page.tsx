import Link from "next/link";
import { CTABanner } from "@/components/marketing/cta-banner";
import { EducationalContent } from "@/components/marketing/educational-content";
import { FAQ } from "@/components/marketing/faq";
import { Hero } from "@/components/marketing/hero";
import { ProblemCategories } from "@/components/marketing/problem-categories";
import { Testimonials } from "@/components/marketing/testimonials";
import { TrustBar } from "@/components/marketing/trust-bar";
import { WhyMaguShop } from "@/components/marketing/why-magu-shop";
import { ProductGrid } from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";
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
      <TrustBar />
      <ProblemCategories />

      <Section className="!py-14 md:!py-20">
        <SectionHeader
          label="Preizkušene rešitve"
          title="Izdelki, ki rešujejo vaše težave"
          description="Vsak izdelek je izbran za konkretno telesno težavo – ne le kot še en produkt na policah."
        />
        <div className="mt-10 lg:mt-12">
          <ProductGrid products={products} size="compact" />
        </div>
        <div className="mt-8 text-center sm:mt-10">
          <Link href="/trgovina/">
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Poglej vse rešitve
            </Button>
          </Link>
        </div>
      </Section>

      <Testimonials />
      <WhyMaguShop />
      <EducationalContent />
      <FAQ />
      <CTABanner />
    </>
  );
}
