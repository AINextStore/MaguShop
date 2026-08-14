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

export interface MaguProductStoryContent {
  displayName: string;
  subtitle: string;
  socialProofLabel: string;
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
      "Pošiljamo v 1–2 delovnih dneh po Sloveniji. Naročila oddana do 14:00 ob delavniku običajno odpošljemo še isti dan.",
  },
  {
    question: "Ali lahko izdelek vrnem?",
    answer:
      "Da. Imate 14 dni za premislek – če vam ne ustreza, ga vrnete in dobite denar nazaj, v skladu s splošnimi pogoji.",
  },
];

export function guaranteeFor(productLabel: string) {
  return {
    returnDays: 14,
    delivery: "Dostava v 1–2 delovnih dneh po Sloveniji",
    note: `Če ${productLabel} ne izpolni pričakovanj, ga v 14 dneh vrnete – brez zapletov.`,
  };
}

export function notMedicineFaq(productLabel: string): MaguFaqItem {
  return {
    question: `Ali ${productLabel} zdravi bolečine?`,
    answer: `Ne. ${productLabel} ni zdravilo in ne zdravi bolezni. Lahko nudi oporo in občutek udobja; pri vztrajnih težavah se posvetujte z zdravnikom.`,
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
