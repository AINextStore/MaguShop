/**
 * Storytelling content for MAGU product pages.
 * Careful language: "lahko pripomore", "tradicionalno uporabljano", "nudi oporo" —
 * never "zdravi" or "odpravi".
 */

export interface MaguBenefit {
  title: string;
  text: string;
  icon: "leaf" | "shield" | "heart" | "bolt" | "check" | "star";
}

export interface MaguMaterial {
  name: string;
  specs: string;
  origin?: string;
}

export interface MaguTimelineStep {
  period: string;
  title: string;
  text: string;
}

export interface MaguHowToStep {
  title: string;
  text: string;
}

export interface MaguComparisonRow {
  label: string;
  magu: boolean | string;
  ordinary: boolean | string;
}

export interface MaguReview {
  name: string;
  rating: number;
  text: string;
  /** Optional city / context under the name */
  meta?: string;
  /** Customer photos (product on wrist, unboxing, etc.) */
  images?: string[];
}

export interface MaguFaqItem {
  question: string;
  answer: string;
}

/** Exactly four short fragments for the purchase panel. */
export type ProductHighlights = readonly [string, string, string, string];

export interface MaguProductStoryContent {
  displayName: string;
  subtitle: string;
  socialProofLabel: string;
  /** Four one-line fragments. Omit when the product has no source text for all four. */
  highlights?: ProductHighlights;
  benefits: MaguBenefit[];
  materials: MaguMaterial[];
  timeline: MaguTimelineStep[];
  howTo: MaguHowToStep[];
  comparison: {
    maguLabel: string;
    ordinaryLabel: string;
    rows: MaguComparisonRow[];
  };
  reviews: MaguReview[];
  value: {
    componentsLabel: string;
    componentsPrice: number;
    maguLabel: string;
    note: string;
  };
  faq: MaguFaqItem[];
  guarantee: {
    returnDays: number;
    delivery: string;
    note: string;
  };
}

export const sharedShippingFaq: MaguFaqItem[] = [
  {
    question: "Kako hitro prejmem naročilo?",
    answer:
      "Naročila odpremimo v 1–2 delovnih dneh. Dostava po Sloveniji nato običajno traja še 1–3 delovne dni.",
  },
  {
    question: "Ali lahko izdelek vrnem?",
    answer:
      "Da. V 14 dneh od prevzema lahko odstopite od pogodbe, ne da bi navedli razlog.",
  },
];

/** Accusative, sentence-initial form: "vrnete [kaj]". */
const RETURN_OBJECT: Record<string, string> = {
  zapestnica: "Zapestnico",
  "gel kapa": "Gel kapo",
  "bakrena zapestnica": "Bakreno zapestnico",
  "ametist zapestnica": "Ametistno zapestnico",
  "labradorit zapestnica": "Labradoritno zapestnico",
  "hematit zapestnica": "Hematitno zapestnico",
  "maska za oči": "Masko za oči",
  "blazina za vrat": "Blazino za vrat",
  "opornica za zapestje": "Opornico za zapestje",
  "opornica za gleženj": "Opornico za gleženj",
  "podpora za lok stopala": "Podporo za lok stopala",
};

function returnObject(productLabel: string): string {
  return (
    RETURN_OBJECT[productLabel] ??
    productLabel.charAt(0).toUpperCase() + productLabel.slice(1)
  );
}

export function guaranteeFor(productLabel: string) {
  return {
    returnDays: 14,
    delivery: "Dostava v 1–2 delovnih dneh po Sloveniji",
    note: `${returnObject(productLabel)} lahko v 14 dneh od prevzema vrnete brez navedbe razloga.`,
  };
}

/** Adjective forms for labels that are used as a noun pair elsewhere. */
const FAQ_LABEL: Record<string, string> = {
  "ametist zapestnica": "ametistna zapestnica",
  "labradorit zapestnica": "labradoritna zapestnica",
  "hematit zapestnica": "hematitna zapestnica",
};

export function notMedicineFaq(productLabel: string): MaguFaqItem {
  const label = FAQ_LABEL[productLabel] ?? productLabel;
  return {
    question: `Ali ${label} zdravi bolečine?`,
    answer: `Ne. ${label.charAt(0).toUpperCase()}${label.slice(1)} ni zdravilo in ne zdravi bolezni. Lahko nudi oporo in občutek udobja; pri vztrajnih težavah se posvetujte z zdravnikom.`,
  };
}

export function defineStory(
  story: MaguProductStoryContent,
): MaguProductStoryContent {
  return {
    ...story,
    socialProofLabel: story.socialProofLabel || "2000+ zadovoljnih strank",
  };
}
