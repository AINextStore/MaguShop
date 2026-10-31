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
import { ProductCard } from "@/components/product/product-card";
import { RecentlyViewed } from "@/components/product/recently-viewed";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { getMaguStory } from "@/config/magu-story";
import { programHrefForProduct, programs } from "@/lib/programs";
import { getProductLook } from "@/config/product-looks";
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
  getLiveProductsOrThrow,
  getProductBySlug,
  getProducts,
  pickRelatedProducts,
} from "@/lib/woocommerce/products";
import { getAllProductPathSlugs } from "@/config/product-aliases";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 1800;
/** Allow on-demand generation when the WooCommerce catalog is unreachable at build. */
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const products = await getLiveProductsOrThrow();
    return getAllProductPathSlugs(products.map((product) => product.slug)).map(
      (slug) => ({ slug }),
    );
  } catch (error) {
    console.error(
      "[build] Skipping product static params (WooCommerce unreachable):",
      error,
    );
    return [];
  }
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
  const facts = getProductFacts(product.slug);
  const allProducts = await getProducts();
  const related = pickRelatedProducts(product, allProducts);
  const otherBracelets = isBraceletProduct(product)
    ? getOtherBracelets(allProducts, product.slug)
    : [];
  const programHref = programHrefForProduct(programs, product);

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
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <ProductGallery
              images={product.images}
              productName={maguStory?.displayName ?? product.name}
              caption={maguStory?.highlights?.[0]}
            />
          </div>

          <div className="min-w-0 lg:sticky lg:top-6 lg:self-start">
            <ProductPurchasePanel product={product} maguStory={maguStory} />
            {programHref && (
              <p className="mt-4">
                <Link
                  href={programHref}
                  className="inline-flex min-h-12 items-center text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
                >
                  Poglej programe
                </Link>
              </p>
            )}
          </div>
        </div>

        {otherBracelets.length > 0 && (
          <OtherBraceletsSection bracelets={otherBracelets} />
        )}

        <ProductEditorial
          name={maguStory?.displayName ?? product.name}
          look={look}
          images={product.images}
        />

        {maguStory ? (
          <MaguProductStory
            story={maguStory}
            productPrice={product.price}
            omit={["materials", "timeline", "value"]}
          />
        ) : (
          product.description && (
            <div className="mt-10 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:mt-16 md:p-10">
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

        <ProductFacts facts={facts} />

        {related.length > 0 && (
          <section className="mt-10 md:mt-16">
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
            <div className="mt-8 grid grid-cols-2 gap-[14px] lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} size="compact" />
              ))}
            </div>
          </section>
        )}

        <RecentlyViewed
          current={{
            id: product.id,
            name: maguStory?.displayName ?? product.name,
            slug: product.slug,
            price: product.price,
            regularPrice: product.regularPrice,
            image: product.images[0]?.src ?? "",
          }}
          catalog={allProducts.map((item) => ({
            id: item.id,
            slug: item.slug,
            name: getMaguStory(item.slug)?.displayName ?? item.name,
            price: item.price,
            regularPrice: item.regularPrice,
            image: item.images[0]?.src ?? "",
          }))}
        />
      </Container>
    </div>
  );
}
