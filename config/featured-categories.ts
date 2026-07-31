export interface FeaturedCategory {
  slug: string;
  name: string;
  description: string;
}

/** Kategorije, ki se prikazujejo v trgovini, navigaciji in sitemapu. */
export const featuredCategories: FeaturedCategory[] = [
  {
    slug: "splosno-pripomocki",
    name: "Splošno / pripomočki",
    description:
      "Vsestranski pripomočki in izdelki za vsakodnevno udobje in dobro počutje.",
  },
  {
    slug: "sprostitev-in-napetost",
    name: "Sprostitev in napetost",
    description:
      "Naravna pomoč pri stresu, napetosti in sproščanju telesa ter uma.",
  },
  {
    slug: "vrat-in-ramena",
    name: "Vrat in ramena",
    description:
      "Rešitve za napetost, bolečine in togost v vratu ter ramenih.",
  },
  {
    slug: "noge-in-stopala",
    name: "Noge in stopala",
    description:
      "Podpora in olajšanje za noge, stopala ter spodnji del telesa.",
  },
  {
    slug: "glava",
    name: "Glava",
    description:
      "Izdelki za lajšanje glavobolov, migren in nelagodja v glavi.",
  },
  {
    slug: "hrbet",
    name: "Hrbet",
    description:
      "Podpora pri bolečinah in napetosti v hrbtu ter zgornjem delu telesa.",
  },
  {
    slug: "darila",
    name: "Darila",
    description: "Darilni kompleti in priložnostni izdelki.",
  },
];

export const featuredCategorySlugs = featuredCategories.map((c) => c.slug);

export function isFeaturedCategorySlug(slug: string): boolean {
  return featuredCategorySlugs.includes(slug);
}
