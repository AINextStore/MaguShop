import { CTABanner } from "@/components/marketing/cta-banner";
import { FAQ } from "@/components/marketing/faq";
import { Hero } from "@/components/marketing/hero";
import { SocialProofBar } from "@/components/marketing/social-proof-bar";
import { Testimonials } from "@/components/marketing/testimonials";
import { TrustBadges } from "@/components/marketing/trust-badges";
import { pickHeroShowcase } from "@/lib/commerce/homepage-products";
import { faqJsonLd } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { fallbackFaq } from "@/lib/woocommerce/fallback";
import { getProducts } from "@/lib/woocommerce/products";
export const revalidate = 3600;

export default async function HomePage() {
  const products = await getProducts();
  const { featured, showcase } = pickHeroShowcase(products);
  const faqSchema = faqJsonLd(fallbackFaq);

  return (
    <>
      <JsonLd data={faqSchema} />
      <Hero featured={featured} showcase={showcase} />
      <SocialProofBar />
      <Testimonials />
      <TrustBadges />
      <FAQ />
      <CTABanner />
    </>
  );
}
