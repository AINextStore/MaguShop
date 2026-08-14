import type { Metadata } from "next";
import { HematiteLanding } from "@/components/marketing/hematite-landing";
import { getMaguStory } from "@/config/magu-story";
import { hematiteBraceletStory } from "@/config/magu-story/hematite-bracelet";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getProductBySlug, getProducts } from "@/lib/woocommerce/products";
import type { Product } from "@/lib/woocommerce/types";

export const revalidate = 60;

const SLUG_CANDIDATES = [
  "hematit-zapestnica-magu",
  "hematit-zapestnica",
] as const;

const FALLBACK_PRODUCT: Product = {
  id: 91001,
  name: "Hematit zapestnica MAGU",
  slug: "hematit-zapestnica-magu",
  description: "",
  shortDescription:
    "Temna hematitna zapestnica z magnetno podporo za vsakodnevno nošenje.",
  sku: "hematit-zapestnica",
  price: 14.99,
  regularPrice: 19.99,
  salePrice: 14.99,
  onSale: true,
  averageRating: 4.8,
  ratingCount: 18,
  images: [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&q=80",
      alt: "Hematit zapestnica MAGU",
      name: "hematit",
    },
  ],
  categories: [
    { id: 1, name: "Splošno / pripomočki", slug: "splosno-pripomocki" },
  ],
  inStock: true,
  stockQuantity: 40,
  benefits: [],
};

async function resolveHematiteProduct(): Promise<Product> {
  for (const slug of SLUG_CANDIDATES) {
    const product = await getProductBySlug(slug);
    if (product) return product;
  }

  const all = await getProducts().catch(() => [] as Product[]);
  const fuzzy = all.find((p) => {
    const hay = `${p.slug} ${p.name}`.toLowerCase();
    return hay.includes("hematit");
  });
  return fuzzy ?? FALLBACK_PRODUCT;
}

export async function generateMetadata(): Promise<Metadata> {
  const product = await resolveHematiteProduct();
  const story = getMaguStory(product.slug) ?? hematiteBraceletStory;

  return buildPageMetadata({
    title: `${story.displayName} – hitri nakup | Magu Shop`,
    description: story.subtitle,
    path: "/landing/hematit-zapestnica/",
  });
}

export default async function HematiteLandingPage() {
  const product = await resolveHematiteProduct();
  const story = getMaguStory(product.slug) ?? hematiteBraceletStory;

  return <HematiteLanding product={product} story={story} />;
}
