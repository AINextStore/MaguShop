import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BraceletLanding } from "@/components/marketing/bracelet-landing";
import { BraceletsCollection } from "@/components/marketing/bracelets-collection";
import {
  BRACELET_COLLECTION_PATH,
  BRACELET_LANDINGS,
  getBraceletLanding,
} from "@/config/landing/bracelets";
import {
  loadAllBraceletLandings,
  loadBraceletLanding,
} from "@/lib/commerce/landing-bracelets";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [
    { slug: BRACELET_COLLECTION_PATH },
    ...BRACELET_LANDINGS.map((landing) => ({ slug: landing.view.path })),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === BRACELET_COLLECTION_PATH) {
    return buildPageMetadata({
      title: "Zapestnice MAGU – izberite in naročite",
      description:
        "Pet zapestnic na enem mestu. Izberite svojo, izdelek je že v košarici, naročilo pa na dnu strani.",
      path: "/landing/zapestnice/",
    });
  }

  const landing = getBraceletLanding(slug);
  if (!landing) return {};

  const loaded = await loadBraceletLanding(landing);
  return buildPageMetadata({
    title: `${loaded.story.displayName} – ${landing.view.purpose}`,
    description: landing.view.heroLead,
    path: `/landing/${landing.view.path}/`,
  });
}

export default async function BraceletLandingRoute({ params }: PageProps) {
  const { slug } = await params;

  if (slug === BRACELET_COLLECTION_PATH) {
    const loaded = await loadAllBraceletLandings();
    return (
      <BraceletsCollection
        items={loaded.map(({ landing, product, story }) => ({
          view: landing.view,
          product,
          story,
        }))}
      />
    );
  }

  const landing = getBraceletLanding(slug);
  if (!landing) notFound();

  const loaded = await loadBraceletLanding(landing);
  return (
    <BraceletLanding
      product={loaded.product}
      story={loaded.story}
      view={landing.view}
    />
  );
}
