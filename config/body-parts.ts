export interface BodyPart {
  id: string;
  label: string;
  description: string;
  href: string;
}

export const bodyParts: BodyPart[] = [
  {
    id: "head",
    label: "Glava",
    description: "Hladna terapija za migrene in glavobole",
    href: "/product-category/glava/",
  },
  {
    id: "neck",
    label: "Vrat",
    description: "Lajšanje napetosti in bolečin v vratu",
    href: "/product-category/vrat-in-ramena/",
  },
  {
    id: "shoulders",
    label: "Rama",
    description: "Sprostitev ramen in zgornjega dela hrbta",
    href: "/product-category/vrat-in-ramena/",
  },
  {
    id: "stress",
    label: "Sprostitev in napetost",
    description: "Naravna pomoč pri stresu, napetosti in tesnobi",
    href: "/product-category/sprostitev-in-napetost/",
  },
  {
    id: "back",
    label: "Hrbet",
    description: "Podpora pri kroničnih bolečinah v hrbtu",
    href: "/product-category/hrbet/",
  },
  {
    id: "legs",
    label: "Noge in stopala",
    description: "Olajšanje za noge, stopala in spodnji del telesa",
    href: "/product-category/noge-in-stopala/",
  },
  {
    id: "general",
    label: "Splošno / pripomočki",
    description: "Vsestranski pripomočki za vsakodnevno udobje",
    href: "/product-category/splosno-pripomocki/",
  },
];
