import type { Category, Product } from "./types";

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
        src: "/signature/gel-kapa.jpg",
        alt: "Gel kapa za migreno",
        name: "gel-kapa",
      },
    ],
    categories: [{ id: 5, name: "Glava", slug: "glava" }],
    inStock: true,
    stockQuantity: 4,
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
        src: "/signature/zapestnica.webp",
        alt: "Terapevtska zapestnica z energijo",
        name: "zapestnica",
      },
    ],
    categories: [
      { id: 1, name: "Splošno / pripomočki", slug: "splosno-pripomocki" },
    ],
    inStock: true,
    stockQuantity: 15,
    benefits: [
      "Lajšanje bolečin v zapestju",
      "Elegantna zasnova",
      "Udobno za celodnevno nošenje",
      "Naravna terapija",
    ],
  },
  braceletFallback(
    101,
    "Bakrena magnetna zapestnica MAGU",
    "bakrena-magnetna-zapestnica-magu",
    17.99,
    "/signature/baker.webp",
  ),
  braceletFallback(
    102,
    "Hematit zapestnica MAGU",
    "hematit-zapestnica-magu",
    19.99,
    "/signature/hematit.webp",
  ),
  braceletFallback(
    103,
    "Ametist zapestnica MAGU",
    "ametist-zapestnica-magu",
    14.99,
    "/signature/ametist.webp",
  ),
  braceletFallback(
    104,
    "Labradorit zapestnica MAGU",
    "labradorit-zapestnica-magu",
    14.99,
    "/signature/labradorit.webp",
  ),
];

function braceletFallback(
  id: number,
  name: string,
  slug: string,
  price: number,
  image: string,
): Product {
  return {
    id,
    name,
    slug,
    description: "",
    shortDescription: "",
    sku: slug,
    price,
    regularPrice: price,
    salePrice: price,
    onSale: false,
    averageRating: 4.8,
    ratingCount: 4,
    images: [{ id, src: image, alt: name, name: slug }],
    categories: [
      { id: 1, name: "Splošno / pripomočki", slug: "splosno-pripomocki" },
    ],
    inStock: true,
    stockQuantity: 8,
  };
}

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
    text: "Moj prijatelj je zelo zadovoljen s terapevtsko zapestnico. Videti je izjemno elegantno in pravi, da deluje. Sem jo ravnokar naročil še zase.",
    rating: 5,
    product: "Terapevtska zapestnica",
  },
  {
    id: 2,
    name: "Andrej K.",
    text: "Želim si, da bi to najprej videl vašo magnetno rešitev za vrat. Dela čudeže za moje bolečine v vratu. Všeč mi je.",
    rating: 5,
    product: "Magnetni pas za vrat",
  },
  {
    id: 3,
    name: "Tjaša P.",
    text: "Kupila sem izdelek za lajšanje bolečin in sem navdušena nad rezultati. Hitra dostava in odlična podpora.",
    rating: 5,
    product: "Gel kapa za migreno",
  },
  {
    id: 4,
    name: "Nina R.",
    text: "Gel kapo dam v zamrzovalnik ob prvih znakih migrene. V 10 minutah mi je lažje – prvič po letih sem našla nekaj, kar ne vključuje tablet.",
    rating: 5,
    product: "Gel kapa za migreno",
  },
  {
    id: 5,
    name: "Boštjan L.",
    text: "Delam za računalnikom 8 ur na dan. Zapestnica ne boli, ne moti tipkanja, zvečer je zapestje manj utrujeno. Diskretna in kvalitetna.",
    rating: 5,
    product: "Terapevtska zapestnica",
  },
  {
    id: 6,
    name: "Sara M.",
    text: "Naročilo je prispelo v dveh dneh. Pas za vrat uporabljam med vožnjo – napetost popusti hitreje kot samo z raztezanjem.",
    rating: 4,
    product: "Magnetni pas za vrat",
  },
  {
    id: 7,
    name: "Peter V.",
    text: "Skeptičen sem bil do »naravnih« rešitev. Po treh tednih redne uporabe kape ob migreni lahko rečem, da je razlika opazna.",
    rating: 5,
    product: "Gel kapa za migreno",
  },
  {
    id: 8,
    name: "Ana Ž.",
    text: "Podpora po telefonu mi je pomagala izbrati pravi izdelek. Vračilo nisem potrebovala – a vedeti, da obstaja, je pomirjujoče.",
    rating: 5,
    product: "Magu Shop",
  },
];

export const fallbackFaq = [
  {
    question: "Kako hitro prejmem naročilo?",
    answer:
      "Naročila pošiljamo v 1–2 delovnih dneh. Predviden čas dostave po Sloveniji je običajno 1–3 delovne dni po odpremi.",
  },
  {
    question: "Ali izdelki res delujejo brez zdravil?",
    answer:
      "Da – naši izdelki ne vsebujejo zdravil ali učinkovin na recept. Delujejo prek naravnih metod, kot so hladna in toplotna terapija ter magnetna podpora, ki ciljajo na mesto bolečine. Učinek je pri vsakem posamezniku drugačen, a večina kupcev poroča o občutnem olajšanju že v prvih dneh redne uporabe. Če v 14 dneh ne začutite razlike, izdelek lahko vrnete.",
  },
  {
    question: "Kakšna je politika vračil?",
    answer:
      "Imate 14 dni od prevzema, da brez navedbe razloga odstopite od nakupa – dovolj je sporočilo na info@magushop.si. Izdelek nato vrnete v 14 dneh; strošek pošiljanja vračila krije kupec. Podrobnosti in obrazec najdete na strani Reklamacije in vračila (/reklamacije-in-vracila/).",
  },
  {
    question: "Ali lahko uporabljam gel kapo za vročo in hladno terapijo?",
    answer:
      "Da. Kapo lahko zamrznete za hladno terapijo ali segrejete v mikrovalovni pečici (približno 10 sekund) za vročo terapijo. Pri migreni in glavobolu priporočamo predvsem hladno terapijo.",
  },
];
