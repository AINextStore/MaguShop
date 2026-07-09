export interface BodyPart {
  id: string;
  label: string;
  description: string;
  href: string;
}

export const bodyParts: BodyPart[] = [
  {
    id: "head",
    label: "Glava & migrene",
    description: "Hladna terapija za migrene in glavobole",
    href: "/product/gel-kapa-za-migreno/",
  },
  {
    id: "neck",
    label: "Vrat",
    description: "Lajšanje napetosti in bolečin v vratu",
    href: "/product-category/bolecine-vratu/",
  },
  {
    id: "shoulders",
    label: "Rama",
    description: "Sprostitev ramen in zgornjega dela hrbta",
    href: "/product-category/bolecine-ramen/",
  },
  {
    id: "stress",
    label: "Stres & napetost",
    description: "Naravna pomoč pri stresu, napetosti in tesnobi v telesu",
    href: "/product-category/lajsanje-bolecin/",
  },
  {
    id: "back",
    label: "Hrbet",
    description: "Podpora pri kroničnih bolečinah v hrbtu",
    href: "/product-category/bolecine-hrbta/",
  },
  {
    id: "wrist",
    label: "Zapestje & roke",
    description: "Terapevtska podpora za zapestje",
    href: "/product/terapevtska-zapestnica-z-energijo/",
  },
  {
    id: "joints",
    label: "Sklepi",
    description: "Rešitve za bolečine v sklepih",
    href: "/product-category/bolecine-sklepov/",
  },
];
