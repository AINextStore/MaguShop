import type { Category, Product } from "./types";

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80";

export const fallbackProducts: Product[] = [
  {
    id: 1,
    name: "Gel kapa za migreno",
    slug: "gel-kapa-za-migreno",
    description: `
      <h2>Naravno olajšanje migrenskih simptomov</h2>
      <p>Migrenska kapa omogoča hladno ali vročo terapijo. Gel kapo lahko zamrznete za hladno terapijo ali segrejete v mikrovalovni pečici za segreto terapijo.</p>
      <h3>Kako uporabljati</h3>
      <ul>
        <li><strong>Hladna terapija</strong> – Zamrznete za 30 minut. Hladen občutek traja 20–30 minut.</li>
        <li><strong>Vroča terapija</strong> – Segrejete v mikrovalovni pečici za 10 sekund.</li>
      </ul>
    `,
    shortDescription:
      "Lajšanje glavobolov in migren – naravno lajšanje brez zdravil, ki dejansko deluje. Tesno se prilega čelu in pomaga brez uporabe zdravil.",
    sku: "gel-kapa-migrena",
    price: 19.99,
    regularPrice: 39.99,
    salePrice: 19.99,
    onSale: true,
    averageRating: 4.8,
    ratingCount: 4,
    images: [
      {
        id: 1,
        src: PLACEHOLDER_IMAGE,
        alt: "Gel kapa za migreno",
        name: "gel-kapa",
      },
    ],
    categories: [{ id: 5, name: "Glava", slug: "glava" }],
    inStock: true,
    benefits: [
      "Lajšanje migren in glavobolov",
      "Hladna in vroča terapija",
      "Brez zdravil",
      "Blokira svetlobo za počitek",
    ],
  },
  {
    id: 2,
    name: "Terapevtska zapestnica z energijo",
    slug: "terapevtska-zapestnica-z-energijo",
    description: `
      <h2>Elegantna pomoč pri bolečinah</h2>
      <p>Terapevtska zapestnica z energijo pomaga pri bolečinah v zapestju in sklepih. Elegantna zasnova, primerna za vsakodnevno nošenje.</p>
    `,
    shortDescription:
      "Terapevtska zapestnica za lajšanje bolečin v zapestju in sklepih. Elegantna, udobna in učinkovita.",
    sku: "zapestnica-energija",
    price: 19.99,
    regularPrice: 39.99,
    salePrice: 19.99,
    onSale: true,
    averageRating: 4.9,
    ratingCount: 12,
    images: [
      {
        id: 2,
        src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
        alt: "Terapevtska zapestnica z energijo",
        name: "zapestnica",
      },
    ],
    categories: [
      { id: 1, name: "Splošno / pripomočki", slug: "splosno-pripomocki" },
    ],
    inStock: true,
    benefits: [
      "Lajšanje bolečin v zapestju",
      "Elegantna zasnova",
      "Udobno za celodnevno nošenje",
      "Naravna terapija",
    ],
  },
];

export const fallbackCategories: Category[] = [
  {
    id: 1,
    name: "Splošno / pripomočki",
    slug: "splosno-pripomocki",
    description:
      "Vsestranski pripomočki in izdelki za vsakodnevno udobje in dobro počutje.",
    count: 1,
    image: null,
  },
  {
    id: 2,
    name: "Sprostitev in napetost",
    slug: "sprostitev-in-napetost",
    description:
      "Naravna pomoč pri stresu, napetosti in sproščanju telesa ter uma.",
    count: 0,
    image: null,
  },
  {
    id: 3,
    name: "Vrat in ramena",
    slug: "vrat-in-ramena",
    description:
      "Rešitve za napetost, bolečine in togost v vratu ter ramenih.",
    count: 0,
    image: null,
  },
  {
    id: 4,
    name: "Noge in stopala",
    slug: "noge-in-stopala",
    description:
      "Podpora in olajšanje za noge, stopala ter spodnji del telesa.",
    count: 0,
    image: null,
  },
  {
    id: 5,
    name: "Glava",
    slug: "glava",
    description:
      "Izdelki za lajšanje glavobolov, migren in nelagodja v glavi.",
    count: 1,
    image: null,
  },
  {
    id: 6,
    name: "Hrbet",
    slug: "hrbet",
    description:
      "Podpora pri bolečinah in napetosti v hrbtu ter zgornjem delu telesa.",
    count: 0,
    image: null,
  },
];

export const fallbackTestimonials = [
  {
    id: 1,
    name: "Matic K.",
    text: "Imam bolečine v zapestju zaradi dolgega dela za računalnikom. Zapestnica je udobna, elegantna in po dveh tednih uporabe opazno lažje delam brez nelagodja.",
    rating: 5,
    problem: "Bolečine v zapestju",
    product: "Terapevtska zapestnica z energijo",
  },
  {
    id: 2,
    name: "Andrej K.",
    text: "Uporabljam gel kapo med napadi migrene. Hladen občutek takoj pomiri glavo in mi omogoči, da se usedem in počakam, da mine. Zelo priročno in enostavno za uporabo.",
    rating: 5,
    problem: "Migrena in glavobol",
    product: "Gel kapa za migreno",
  },
  {
    id: 3,
    name: "Tjaša P.",
    text: "Po napornem dnevu imam pogosto napete mišice v vratu. Izdelek mi res pomaga pri sprostitvi – udoben je, enostaven za uporabo in dostava je bila zelo hitra.",
    rating: 5,
    problem: "Napetost v vratu",
    product: "Magu Shop",
  },
];

export const fallbackFaq = [
  {
    question: "Kako hitro prejmem naročilo?",
    answer:
      "Naročila pošiljamo v 1–2 delovnih dneh. Predviden čas dostave je 3–5 delovnih dni po Sloveniji.",
  },
  {
    question: "Ali izdelki res delujejo brez zdravil?",
    answer:
      "Naši izdelki uporabljajo termoterapijo in naravne metode za lajšanje bolečin. Rezultati se razlikujejo, večina kupcev pa poroča o opaznem izboljšanju.",
  },
  {
    question: "Kakšna je politika vračil?",
    answer:
      "Če z izdelkom niste zadovoljni, nas kontaktirajte v 14 dneh od prejema. Ponujamo rešitve v skladu z zakonodajo o varstvu potrošnikov.",
  },
  {
    question: "Ali lahko uporabljam gel kapo za vročo in hladno terapijo?",
    answer:
      "Da. Kapo lahko zamrznete za hladno terapijo ali segrejete v mikrovalovni pečici (10 sekund) za vročo terapijo. Priporočamo predvsem hladno terapijo.",
  },
];
