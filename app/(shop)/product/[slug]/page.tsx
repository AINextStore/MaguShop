import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MaguProductStory } from "@/components/product/magu-product-story";
import { ProductFacts } from "@/components/product/product-facts";
import { ProductEditorial } from "@/components/product/product-editorial";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductPurchasePanel } from "@/components/product/product-purchase-panel";
import { OtherBraceletsSection } from "@/components/product/other-bracelets-section";
import { ProductCarousel } from "@/components/product/product-carousel";
import { ProductUsagePresentation } from "@/components/product/product-usage-presentation";
import { RecentlyViewed } from "@/components/product/recently-viewed";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { getMaguStory } from "@/config/magu-story";
import { getProductLook } from "@/config/product-looks";
import { getProductDemo } from "@/config/product-demos";
import { getProductFacts } from "@/config/product-facts";
import { siteConfig } from "@/config/site";
import { buildProductMetadata } from "@/lib/seo/metadata";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  productJsonLd,
} from "@/lib/seo/schema";
import {
  getOtherBracelets,
  isBraceletProduct,
} from "@/lib/commerce/bracelets";
import {
  getProductBySlug,
  getProductSlugs,
  getProducts,
} from "@/lib/woocommerce/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 1800;

export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  const maguStory = getMaguStory(slug);

  return buildProductMetadata(
    maguStory?.displayName ?? product.name,
    maguStory?.subtitle ?? product.shortDescription,
    product.slug,
    product.images[0]?.src,
  );
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const maguStory = getMaguStory(slug);
  const look = getProductLook(product.slug, maguStory?.displayName ?? product.name);
  const galleryImages = [
    ...product.images,
    ...look.images
      .filter((image) => !product.images.some((existing) => existing.src === image.src))
      .map((image, index) => ({
        id: 88000 + index,
        src: image.src,
        alt: image.alt,
        name: "zascitna-fotografija",
      })),
  ];
  const demo = getProductDemo(slug);
  const facts = getProductFacts(product.slug);
  const allProducts = await getProducts();
  const related = allProducts.filter((p) => p.id !== product.id);
  const otherBracelets = isBraceletProduct(product)
    ? getOtherBracelets(allProducts, product.slug)
    : [];

  const breadcrumbs = [
    { label: "Domov", href: "/" },
    { label: "Trgovina", href: "/trgovina/" },
    ...(product.categories[0]
      ? [
          {
            label: product.categories[0].name,
            href: `/product-category/${product.categories[0].slug}/`,
          },
        ]
      : []),
    { label: maguStory?.displayName ?? product.name },
  ];

  const breadcrumbSchema = breadcrumbJsonLd(
    breadcrumbs.map((b) => ({
      name: b.label,
      url: b.href
        ? `${siteConfig.url}${b.href}`
        : `${siteConfig.url}/product/${product.slug}/`,
    })),
  );

  const productSchema = productJsonLd(product, {
    displayName: maguStory?.displayName,
    facts,
    reviews: maguStory?.reviews,
  });
  const faqSchema =
    maguStory?.faq?.length ? faqJsonLd(maguStory.faq) : null;

  return (
    <div className="premium-page min-h-screen pb-24">
      <Container className="py-8 md:py-12">
        <JsonLd data={breadcrumbSchema} />
        <JsonLd data={productSchema} />
        {faqSchema && <JsonLd data={faqSchema} />}

        <Breadcrumbs items={breadcrumbs} className="mb-8" />

        {/* 1. HERO */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-2 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <ProductGallery
              images={galleryImages}
              productName={maguStory?.displayName ?? product.name}
            />
          </div>

          <ProductPurchasePanel product={product} maguStory={maguStory} />
        </div>

        {otherBracelets.length > 0 && (
          <OtherBraceletsSection bracelets={otherBracelets} />
        )}

        <ProductEditorial
          name={maguStory?.displayName ?? product.name}
          look={look}
        />

        {demo && (
          <ProductUsagePresentation
            demo={demo}
            productImage={product.images[0]?.src}
          />
        )}

        <ProductFacts facts={facts} />

        {/* 2–10. MAGU story sections (or plain WC description) */}
        {maguStory ? (
          <MaguProductStory
            story={maguStory}
            productPrice={product.price}
            omit={["benefits", "materials", "timeline", "comparison", "value"]}
          />
        ) : (
          product.description && (
            <div className="mt-16 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:p-10">
              <h2 className="text-2xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                Podrobnosti izdelka
              </h2>
              <div
                className="prose-product mt-6 max-w-3xl"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>
          )
        )}

        {related.length > 0 && (
          <section className="mt-16">
            <div className="flex items-end justify-between">
              <h2 className="text-2xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                Morda vam bo všeč tudi
              </h2>
              <Link
                href="/trgovina/"
                className="text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
              >
                Vsi izdelki →
              </Link>
            </div>
            <div className="mt-8">
              <ProductCarousel products={related} size="compact" />
            </div>
          </section>
        )}

        <RecentlyViewed
          current={{
            id: product.id,
            name: maguStory?.displayName ?? product.name,
            slug: product.slug,
            price: product.price,
            image: product.images[0]?.src ?? "",
          }}
        />
      </Container>
    </div>
  );
}
