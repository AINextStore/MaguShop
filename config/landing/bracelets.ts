import { getMaguStory } from "@/config/magu-story";
import { hematiteBraceletStory } from "@/config/magu-story/hematite-bracelet";
import type { MaguProductStoryContent } from "@/config/magu-story/types";
import type { Product } from "@/lib/woocommerce/types";
import type { BraceletLandingView } from "./types";

const IMG = {
  darkMetal: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1600&q=85",
  goldDetail: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1400&q=85",
  wrist: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1400&q=85",
  warm: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1600&q=85",
  stones: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1400&q=85",
  violet: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1600&q=85",
} as const;

function requiredStory(slug: string): MaguProductStoryContent {
  const story = getMaguStory(slug);
  if (!story) {
    throw new Error(`Manjka MAGU zgodba za ${slug}`);
  }
  return story;
}

function fallbackProduct(
  id: number,
  name: string,
  slug: string,
  price: number,
  image: string,
  shortDescription: string,
): Product {
  return {
    id,
    name,
    slug,
    description: "",
    shortDescription,
    sku: slug,
    price,
    regularPrice: price,
    salePrice: price,
    onSale: false,
    averageRating: 4.8,
    ratingCount: 12,
    images: [{ id, src: image, alt: name, name: slug }],
    categories: [
      { id: 1, name: "Splošno / pripomočki", slug: "splosno-pripomocki" },
    ],
    inStock: true,
    stockQuantity: 40,
    benefits: [],
  };
}

export type BraceletLandingDef = {
  view: BraceletLandingView;
  slugs: readonly string[];
  match: (haystack: string) => boolean;
  fallback: Product;
  story: MaguProductStoryContent;
};

export const BRACELET_LANDINGS: readonly BraceletLandingDef[] = [
  {
    view: {
      key: "energy",
      path: "terapevtska-zapestnica",
      purpose: "Splošno olajšanje",
      layout: "cinematic",
      align: "left",
      theme: {
        bg: "#120d0c",
        surface: "#1c1412",
        elevated: "#261a17",
        ink: "#f6efe8",
        muted: "#b5a69c",
        accent: "#e25b45",
        accentSoft: "rgba(226, 91, 69, 0.16)",
        line: "rgba(246, 239, 232, 0.12)",
        buttonInk: "#1a0d0b",
      },
      heroKicker: "Terapevtska zapestnica z energijo",
      heroTitle: ["Splošno olajšanje,", "ki ga nosite na zapestju."],
      heroLead:
        "Temna jeklena zapestnica z magneti za običajen dan. Diskretna opora, brez tablet in brez zapletenega rituala.",
      heroPoints: [
        "Magnetna izvedba ob zapestju",
        "Nastavljiva zaponka",
        "14 dni za premislek",
      ],
      pillars: [
        {
          title: "Za običajen dan",
          text: "Namenjena je splošnemu občutku udobja, ko zapestje in telo nosita tempo dneva.",
        },
        {
          title: "Jeklo in magneti",
          text: "Neodimijevi magneti so v členkih. Občutek je lokalen in tih, brez medicinskih obljub.",
        },
        {
          title: "Ostane na zapestju",
          text: "Nadenete jo zjutraj in pozabite nanjo. Zaponka ustreza večini zapestij.",
        },
      ],
      everydayTitle: "Kje jo nosite",
      everydayLead: "Ena zapestnica za dneve, ko želite preprosto oporo.",
      everyday: [
        {
          title: "Pisarna",
          text: "Pod rokavom srajce je skoraj nevidna, zaponka pa ne ovira tipkanja.",
        },
        {
          title: "Pot",
          text: "Ne potrebujete dodatkov, gelov ali polnjenja. Je vedno z vami.",
        },
        {
          title: "Po napornem dnevu",
          text: "Mnogi jo pustijo na zapestju tudi zvečer, kot tih zaključek dneva.",
        },
      ],
      images: {
        hero: IMG.darkMetal,
        detail: IMG.goldDetail,
        wrist: IMG.wrist,
        lifestyle: IMG.warm,
        texture: IMG.stones,
      },
    },
    slugs: [
      "terapevtska-zapestnica-z-energijo",
      "terapevtska-zapestnica-magu",
      "terapevtska-zapestnica",
    ],
    match: (hay) =>
      /energij|terapevtska/.test(hay) &&
      !/hematit|ametist|labradorit|bakr/.test(hay),
    fallback: fallbackProduct(
      92001,
      "Terapevtska zapestnica z energijo",
      "terapevtska-zapestnica-z-energijo",
      19.99,
      IMG.darkMetal,
      "Temna magnetna zapestnica za splošen občutek udobja čez dan.",
    ),
    story: requiredStory("terapevtska-zapestnica-z-energijo"),
  },
  {
    view: {
      key: "copper",
      path: "bakrena-zapestnica",
      purpose: "Za sklepe",
      layout: "editorial",
      align: "left",
      theme: {
        bg: "#f4ece3",
        surface: "#fffaf4",
        elevated: "#ffffff",
        ink: "#2a2118",
        muted: "#6d5c4d",
        accent: "#b5683a",
        accentSoft: "rgba(181, 104, 58, 0.14)",
        line: "rgba(42, 33, 24, 0.12)",
        buttonInk: "#fffaf4",
      },
      heroKicker: "Bakrena magnetna zapestnica",
      heroTitle: ["Toplina bakra", "za vsakodnevne sklepe."],
      heroLead:
        "Baker in magneti v zapestnici, ki jo tradicionalno nosijo ob zapestju. Toplo na koži, umirjeno na pogled.",
      heroPoints: [
        "Baker ob koži",
        "Vgrajeni magneti",
        "14-dnevno vračilo",
      ],
      pillars: [
        {
          title: "Tradicionalna kombinacija",
          text: "Baker se v zapestnicah uporablja že desetletja. Ta izvedba je sodobna in dovolj tanka za vsak dan.",
        },
        {
          title: "Za občutek v sklepih",
          text: "Namenjena je lokalnemu občutku opore. Ni pripomoček za zdravljenje in ne nadomesti gibanja.",
        },
        {
          title: "Topla barva",
          text: "Baker se s časom rahlo spreminja. To je lastnost kovine, ne napaka izdelka.",
        },
      ],
      everydayTitle: "Skozi dan",
      everydayLead: "Zapestnica, ki jo nadenete in pustite, da opravi svoje tiho delo.",
      everyday: [
        {
          title: "Jutro",
          text: "Nadenite jo na zapestje, ki ga čez dan bolj obremenjujete. Naj ne tišči.",
        },
        {
          title: "Delo z rokami",
          text: "Členki so gladki. Pred vodo, kremami in težkim orodjem jo snemite.",
        },
        {
          title: "Večer",
          text: "Če vam ustreza, jo pustite. Če vas moti, jo odložite — nošenje prilagodite sebi.",
        },
      ],
      images: {
        hero: IMG.warm,
        detail: IMG.goldDetail,
        wrist: IMG.wrist,
        lifestyle: IMG.darkMetal,
        texture: IMG.stones,
      },
    },
    slugs: [
      "bakrena-magnetna-zapestnica-magu",
      "bakrena-magnetna-zapestnica",
      "bakrena-zapestnica",
    ],
    match: (hay) => /bakren|baker/.test(hay),
    fallback: fallbackProduct(
      92002,
      "Bakrena magnetna zapestnica",
      "bakrena-magnetna-zapestnica-magu",
      17.99,
      IMG.warm,
      "Bakrena magnetna zapestnica za vsakodnevno nošenje ob sklepih.",
    ),
    story: requiredStory("bakrena-magnetna-zapestnica-magu"),
  },
  {
    view: {
      key: "hematite",
      path: "hematit-zapestnica",
      purpose: "Stabilnost",
      layout: "cinematic",
      align: "left",
      theme: {
        bg: "#0c0c0c",
        surface: "#141414",
        elevated: "#1c1c1c",
        ink: "#f3efe6",
        muted: "#9c968a",
        accent: "#c9a66b",
        accentSoft: "rgba(201, 166, 107, 0.16)",
        line: "rgba(243, 239, 230, 0.12)",
        buttonInk: "#14110c",
      },
      heroKicker: "Hematit zapestnica",
      heroTitle: ["Teža kamna.", "Občutek stabilnosti."],
      heroLead:
        "Temen hematit z magnetno izvedbo. V tradiciji nošenja kamnov je povezan z občutkom, da stojite trdno na tleh.",
      heroPoints: [
        "Naraven hematit",
        "Magnetna izvedba",
        "14 dni za premislek",
      ],
      pillars: [
        {
          title: "Zasidranost",
          text: "Hematit tradicionalno velja za kamen prisotnosti. Zapestnica ta občutek nosi na zapestju, brez velikih besed.",
        },
        {
          title: "Temen sijaj",
          text: "Gladko brušen kamen z značilno težo. Drugačen od jekla in drugačen od bakra.",
        },
        {
          title: "Za dneve, ko vse vleče",
          text: "Mnogi jo nosijo, ko želijo ostati zbrani. Ni talisman in ni zdravilo.",
        },
      ],
      everydayTitle: "Stabilnost v praksi",
      everydayLead: "Težji kamen, tih nakit, enak ritem kot ostale MAGU zapestnice.",
      everyday: [
        {
          title: "Za mizo",
          text: "Teža kamna vas rahlo spomni na zapestje. Dovolj diskretno za sestanke.",
        },
        {
          title: "Med hojo",
          text: "Členki so gladki in ne zvonijo. Nosite jo, kadar vam je prijetno.",
        },
        {
          title: "Ko dan uide",
          text: "Nekateri jo nadenijo šele popoldne, kot prehod v mirnejši tempo.",
        },
      ],
      images: {
        hero: IMG.violet,
        detail: IMG.darkMetal,
        wrist: IMG.wrist,
        lifestyle: IMG.warm,
        texture: IMG.goldDetail,
      },
    },
    slugs: ["hematit-zapestnica-magu", "hematit-zapestnica"],
    match: (hay) => /hematit/.test(hay),
    fallback: fallbackProduct(
      91001,
      "Hematit zapestnica",
      "hematit-zapestnica-magu",
      19.99,
      IMG.darkMetal,
      "Temna hematitna zapestnica z magnetno izvedbo za občutek stabilnosti.",
    ),
    story: hematiteBraceletStory,
  },
  {
    view: {
      key: "amethyst",
      path: "ametist-zapestnica",
      purpose: "Za spanje",
      layout: "cinematic",
      align: "center",
      theme: {
        bg: "#120e18",
        surface: "#1b1426",
        elevated: "#241a32",
        ink: "#f6f0fa",
        muted: "#b7a8c6",
        accent: "#c9a6e6",
        accentSoft: "rgba(201, 166, 230, 0.16)",
        line: "rgba(246, 240, 250, 0.12)",
        buttonInk: "#1a1022",
      },
      heroKicker: "Ametist zapestnica",
      heroTitle: ["Večer, ki se umiri.", "Ametist ob zapestju."],
      heroLead:
        "Vijolični kamen, tradicionalno povezan z umirjanjem ob koncu dneva. Ni uspavalo. Je zapestnica, ki jo nadenete, ko dan zaključite.",
      heroPoints: [
        "Naraven ametist",
        "Lahka elastična izvedba",
        "14-dnevno vračilo",
      ],
      pillars: [
        {
          title: "Za konec dneva",
          text: "Namenjena je večernemu ritualu. Lahko pripomore k občutku, da se dan zapre, ne da bi karkoli obljubljala o spanju.",
        },
        {
          title: "Vijolična, ne kričeča",
          text: "Barva je globoka. Pod rokavom ali na nočni omarici ostane diskretna.",
        },
        {
          title: "Brez dodatkov",
          text: "Ni je treba hladiti, segrevati ali polniti. Nadenete jo in ugasnete luč.",
        },
      ],
      everydayTitle: "Večerni ritem",
      everydayLead: "Trije preprosti koraki. Nič, česar ne bi zmogli tudi utrujeni.",
      everyday: [
        {
          title: "Odložite dan",
          text: "Ko končate z zasloni, zapestnico nadenite. To je začetek, ne opravilo.",
        },
        {
          title: "Pustite jo pri miru",
          text: "Naj ne tišči. Če vas ponoči moti, jo snamite — učinek rituala ostane v navadi.",
        },
        {
          title: "Zjutraj na polico",
          text: "Shranite jo na suho. Kamen ne mara vode in parfuma.",
        },
      ],
      images: {
        hero: IMG.violet,
        detail: IMG.stones,
        wrist: IMG.wrist,
        lifestyle: IMG.warm,
        texture: IMG.goldDetail,
      },
    },
    slugs: ["ametist-zapestnica-magu", "ametist-zapestnica"],
    match: (hay) => /ametist/.test(hay),
    fallback: fallbackProduct(
      92004,
      "Ametist zapestnica",
      "ametist-zapestnica-magu",
      14.99,
      IMG.violet,
      "Ametistna zapestnica za večerni ritual umirjanja.",
    ),
    story: requiredStory("ametist-zapestnica-magu"),
  },
  {
    view: {
      key: "labradorite",
      path: "labradorit-zapestnica",
      purpose: "Umirjenost",
      layout: "editorial",
      align: "left",
      theme: {
        bg: "#eef3f4",
        surface: "#f7fbfb",
        elevated: "#ffffff",
        ink: "#1a2428",
        muted: "#5c6c72",
        accent: "#1f6f78",
        accentSoft: "rgba(31, 111, 120, 0.12)",
        line: "rgba(26, 36, 40, 0.12)",
        buttonInk: "#f4fbfb",
      },
      heroKicker: "Labradorit zapestnica",
      heroTitle: ["Siv sijaj.", "Tiha umirjenost."],
      heroLead:
        "Labradorit je na prvi pogled mirno siv, v svetlobi pa zabliska modro ali zlato. Zapestnica za dneve, ko želite manj hrupa.",
      heroPoints: [
        "Naraven preliv kamna",
        "Lahka za ves dan",
        "14 dni za premislek",
      ],
      pillars: [
        {
          title: "Mirnost brez ceremonije",
          text: "Tradicionalno ga povezujejo z zbranostjo. Zapestnica lahko pripomore k temu občutku, ne zamenja počitka.",
        },
        {
          title: "Kamen, ki se pokaže počasi",
          text: "Preliv vidite, ko ga obrnete proti svetlobi. Sicer ostane tih in pisarniški.",
        },
        {
          title: "Ne zadene ob tipkovnico",
          text: "Lahke kroglice, elastična nit. Primerna pod rokav, neprimerna za tuš.",
        },
      ],
      everydayTitle: "Kje pride do izraza",
      everydayLead: "Umirjenost, ki je ne nosite na glas.",
      everyday: [
        {
          title: "Sestanki",
          text: "Siva, dokler je ne pogledate. Dovolj lepa, da je darilo, dovolj tiha, da je vsakdan.",
        },
        {
          title: "Sprehod",
          text: "Nič ne zveni in nič ne vleče. Nakit, ki ga čez dan pozabite.",
        },
        {
          title: "Ko potrebujete manj",
          text: "Za dneve, ko je vse preglasno. Kamen ne reši dneva. Lahko ga naredi malenkost tišjega.",
        },
      ],
      images: {
        hero: IMG.stones,
        detail: IMG.wrist,
        wrist: IMG.warm,
        lifestyle: IMG.violet,
        texture: IMG.goldDetail,
      },
    },
    slugs: ["labradorit-zapestnica-magu", "labradorit-zapestnica"],
    match: (hay) => /labradorit/.test(hay),
    fallback: fallbackProduct(
      92005,
      "Labradorit zapestnica",
      "labradorit-zapestnica-magu",
      14.99,
      IMG.stones,
      "Labradoritna zapestnica za občutek umirjenosti čez dan.",
    ),
    story: requiredStory("labradorit-zapestnica-magu"),
  },
];

export const BRACELET_COLLECTION_PATH = "zapestnice";

export function getBraceletLanding(path: string): BraceletLandingDef | undefined {
  return BRACELET_LANDINGS.find((landing) => landing.view.path === path);
}
