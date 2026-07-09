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
    categories: [
      { id: 1, name: "Lajšanje bolečin", slug: "lajsanje-bolecin" },
    ],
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
      { id: 1, name: "Lajšanje bolečin", slug: "lajsanje-bolecin" },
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
    name: "Lajšanje bolečin",
    slug: "lajsanje-bolecin",
    description:
      "Premium izdelki za naravno lajšanje bolečin – migrene, vrat, sklepi.",
    count: 2,
    image: null,
  },
  {
    id: 2,
    name: "Bolečine v vratu",
    slug: "bolecine-vratu",
    description: "Rešitve za napetost in bolečine v vratu.",
    count: 1,
    image: null,
  },
  {
    id: 3,
    name: "Bolečine v hrbtu",
    slug: "bolecine-hrbta",
    description: "Podpora pri kroničnih bolečinah v hrbtu.",
    count: 0,
    image: null,
  },
  {
    id: 4,
    name: "Bolečine v sklepih",
    slug: "bolecine-sklepov",
    description: "Naravna pomoč pri bolečinah v sklepih.",
    count: 1,
    image: null,
  },
  {
    id: 5,
    name: "Bolečine v ramenih",
    slug: "bolecine-ramen",
    description: "Sprostitev in lajšanje bolečin v ramenih.",
    count: 0,
    image: null,
  },
];

export const fallbackTestimonials = [
  {
    id: 1,
    name: "Matic K.",
    text: "Moj prijatelj je zelo zadovoljen s terapevtsko zapestnico. Videti je izjemno elegantno in pravi, da deluje. Sem jo ravnokar naročil še zase.",
    rating: 5,
    product: "Terapevtska zapestnica",
  },
  {
    id: 2,
    name: "Andrej K.",
    text: "Želim si, da bi to najprej videl vašo magnetno rešitev za vrat. Dela čudeže za moje bolečine v vratu. Všeč mi je.",
    rating: 5,
    product: "Gel kapa za migreno",
  },
  {
    id: 3,
    name: "Tjaša P.",
    text: "Kupila sem izdelek za lajšanje bolečin in sem navdušena nad rezultati. Hitra dostava in odlična podpora.",
    rating: 5,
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
