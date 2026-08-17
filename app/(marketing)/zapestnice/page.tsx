import type { Metadata } from "next";
import { BraceletsIndex } from "@/components/marketing/bracelets-index";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getBraceletProducts } from "@/lib/commerce/bracelets";
import { getProducts } from "@/lib/woocommerce/products";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "Magnetna zapestnica & terapevtska zapestnica | Magu Shop",
  description:
    "Primerjajte terapevtske in magnetne zapestnice MAGU – za sklepe, zapestje in vsakodnevno udobje. Jeklo, baker, hematit in drugi modeli z dostavo v 1–2 dneh.",
  path: "/zapestnice/",
});

export default async function ZapestnicePage() {
  const products = await getProducts();
  const bracelets = getBraceletProducts(products);

  return <BraceletsIndex bracelets={bracelets} />;
}
