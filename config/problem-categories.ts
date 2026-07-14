export interface ProblemCategory {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: string;
  image: string;
}

export const problemCategories: ProblemCategory[] = [
  {
    id: "migraine",
    title: "Migrena in glavobol",
    description: "Naravno olajšanje migren, tenzijskih glavobolov in napetosti v glavi.",
    href: "/product-category/glava/",
    icon: "🧠",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
  },
  {
    id: "neck",
    title: "Bolečine v vratu in ramenih",
    description: "Rešitve za togost, napetost in bolečine zaradi dolgega sedenja ali dela.",
    href: "/product-category/vrat-in-ramena/",
    icon: "🦴",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
  },
  {
    id: "muscles",
    title: "Mišice in sklepi",
    description: "Podpora pri mišičnih bolečinah, sklepnem nelagodju in vsakodnemnih obremenitvah.",
    href: "/product-category/splosno-pripomocki/",
    icon: "💪",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
  },
  {
    id: "recovery",
    title: "Regeneracija",
    description: "Pomoč telesu po naporu, poškodbah ali intenzivnem dnevu.",
    href: "/product-category/hrbet/",
    icon: "🔄",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80",
  },
  {
    id: "relaxation",
    title: "Sprostitev in spanje",
    description: "Izdelki za umirjanje telesa, zmanjšanje stresa in boljši nočni počitek.",
    href: "/product-category/sprostitev-in-napetost/",
    icon: "🌙",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80",
  },
];
