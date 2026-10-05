import { CTABanner } from "@/components/marketing/cta-banner";
import { FAQ } from "@/components/marketing/faq";
import { Hero } from "@/components/marketing/hero";
import { HomeBracelets } from "@/components/marketing/home-bracelets";
import { SocialProofBar } from "@/components/marketing/social-proof-bar";
import { Testimonials } from "@/components/marketing/testimonials";
import { TrustBadges } from "@/components/marketing/trust-badges";
import { PRIMARY_BRACELET_SLUG } from "@/config/bracelets";
import { getOtherBracelets } from "@/lib/commerce/bracelets";
import { pickSignatureProducts } from "@/lib/commerce/homepage-products";
import { faqJsonLd } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { fallbackFaq } from "@/lib/woocommerce/fallback";
import { getProducts } from "@/lib/woocommerce/products";
export const revalidate = 3600;

export default async function HomePage() {
  const products = await getProducts();
  const { bracelet, gelCap } = pickSignatureProducts(products);
  const otherBracelets = getOtherBracelets(
    products,
    bracelet?.slug ?? PRIMARY_BRACELET_SLUG,
  );
  const faqSchema = faqJsonLd(fallbackFaq);

  return (
    <>
      <JsonLd data={faqSchema} />
      <Hero bracelet={bracelet} gelCap={gelCap} />
      <SocialProofBar />
      <HomeBracelets bracelets={otherBracelets} />
      <Testimonials />
      <TrustBadges />
      <FAQ />
      <CTABanner />
    </>
  );
}
