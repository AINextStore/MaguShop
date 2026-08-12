import { BenefitsGrid } from "@/components/marketing/benefits-grid";
import { SolutionFinder } from "@/components/marketing/solution-finder";
import { BrandStory } from "@/components/marketing/brand-story";
import { CTABanner } from "@/components/marketing/cta-banner";
import { FAQ } from "@/components/marketing/faq";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { ProblemSolution } from "@/components/marketing/problem-solution";
import { SocialProofBar } from "@/components/marketing/social-proof-bar";
import { Testimonials } from "@/components/marketing/testimonials";
import { TrustBadges } from "@/components/marketing/trust-badges";
import { ProductGrid } from "@/components/product/product-grid";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import {
  pickHeroShowcase,
  pickHomepageSpotlightProducts,
} from "@/lib/commerce/homepage-products";
import { faqJsonLd } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { fallbackFaq } from "@/lib/woocommerce/fallback";
import { getProducts } from "@/lib/woocommerce/products";
import Link from "next/link";

export const revalidate = 3600;

export default async function HomePage() {
  const products = await getProducts();
  const spotlight = pickHomepageSpotlightProducts(products, 6);
  const { featured, bracelets } = pickHeroShowcase(products);
  const faqSchema = faqJsonLd(fallbackFaq);

  return (
    <>
      <JsonLd data={faqSchema} />
      <Hero featured={featured} bracelets={bracelets} />
      <SocialProofBar />
      <SolutionFinder />
      <ProblemSolution />
      <BrandStory />

      <Section variant="muted">
        <SectionHeader
          label="Izdelki"
          title="Najboljše za vašo bolečino"
          description="Izbor najbolje ocenjenih izdelkov za glavo, vrat in hrbet – ne le darilni kompleti."
        />
        <div className="mt-12">
          <ProductGrid products={spotlight} size="compact" />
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
      <HowItWorks />
      <Testimonials />
      <TrustBadges />
      <FAQ />
      <CTABanner />
    </>
  );
}
