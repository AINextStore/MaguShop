/**
 * Usage demos for top products.
 * Drop real media into /public/demos/ and set `media.src` to enable GIF/video.
 */

export type DemoVisualId =
  | "freeze"
  | "wear-cap"
  | "rest-dark"
  | "open-clasp"
  | "fit-wrist"
  | "wear-day"
  | "wrap-neck"
  | "adjust-fit"
  | "ease";

export type DemoStep = {
  label: string;
  title: string;
  text: string;
  visual: DemoVisualId;
  /** Optional photo/GIF frame (overrides illustration when set) */
  imageSrc?: string;
};

export type ProductDemo = {
  id: string;
  /** Match product slug if it includes any of these */
  slugIncludes: string[];
  title: string;
  subtitle: string;
  /** Optional real GIF or video under /public/demos/ */
  media?: {
    type: "video" | "gif" | "image";
    src: string;
    poster?: string;
  };
  sequence: DemoStep[];
  beforeAfter: {
    before: { title: string; points: string[] };
    after: { title: string; points: string[] };
  };
};

export const productDemos: ProductDemo[] = [
  {
    id: "gel-kapa",
    slugIncludes: ["gel-kapa", "migren"],
    title: "Kako uporabiti gel kapo",
    subtitle:
      "Kratka sekvenca: zamrznite, namestite, počivajte. Hladna terapija v treh korakih.",
    // When you have assets: media: { type: "gif", src: "/demos/gel-kapa-usage.gif" },
    sequence: [
      {
        label: "01",
        title: "Zamrznite",
        text: "Kapo dajte v zamrzovalnik približno 30 minut (ali po navodilih na embalaži).",
        visual: "freeze",
      },
      {
        label: "02",
        title: "Namestite",
        text: "Nataknite kapo na čelo in sence – naj se prilega, a ne boli.",
        visual: "wear-cap",
      },
      {
        label: "03",
        title: "Počivajte",
        text: "15–20 minut v zatemnjenem prostoru. Hladen občutek traja približno 20–30 minut.",
        visual: "rest-dark",
      },
    ],
    beforeAfter: {
      before: {
        title: "Pred uporabo",
        points: [
          "Utripajoče nelagodje na čelu ali sencih",
          "Svetloba in hrup poslabšata občutek",
          "Iskanje tablet ali odlaganje aktivnosti",
        ],
      },
      after: {
        title: "Med uporabo in po njej",
        points: [
          "Lokalni hlad na mestu nelagodja",
          "Tema in počitek podpreta učinek",
          "Brez zdravil – ponovljivo ob prvih znakih",
        ],
      },
    },
  },
  {
    id: "hematit-zapestnica",
    slugIncludes: ["hematit"],
    title: "Kako nositi hematit zapestnico",
    subtitle:
      "Od namestitve do vsakodnevne rutine – brez zapletene zaponke.",
    sequence: [
      {
        label: "01",
        title: "Potisnite čez dlan",
        text: "Rahlo raztegnite in potisnite čez dlan na zapestje.",
        visual: "open-clasp",
      },
      {
        label: "02",
        title: "Izberite stran",
        text: "Dominantno zapestje za tipkanje – ali nasprotno od ure.",
        visual: "fit-wrist",
      },
      {
        label: "03",
        title: "Snemite pred vodo",
        text: "Nosite čez dan; pred tušem in bazenom jo snemite.",
        visual: "wear-day",
      },
    ],
    beforeAfter: {
      before: {
        title: "Brez hematita",
        points: [
          "Zapestje po tipkanju ostane »prazno«",
          "Nakit, ki moti manšeto",
          "Kovinske verige, ki ne sedijo estetsko",
        ],
      },
      after: {
        title: "Z hematit MAGU",
        points: [
          "Temen, diskreten kamen",
          "Teža, ki jo hitro privadite",
          "Rutina, ki ne zahteva aplikacije",
        ],
      },
    },
  },
  {
    id: "zapestnica",
    slugIncludes: ["zapestnica"],
    title: "Kako namestiti zapestnico",
    subtitle:
      "Od zaponke do vsakodnevnega nošenja – diskretna opora v treh korakih.",
    sequence: [
      {
        label: "01",
        title: "Odprite zaponko",
        text: "Nežno odprite zaponko in pripravite zapestnico za namestitev.",
        visual: "open-clasp",
      },
      {
        label: "02",
        title: "Prilagodite",
        text: "Namestite na zapestje in nastavite tako, da se rahlo premika, a ne drsi.",
        visual: "fit-wrist",
      },
      {
        label: "03",
        title: "Nosite čez dan",
        text: "Nosite med delom. Snemite pred tuširanjem, če želite ohraniti sijaj.",
        visual: "wear-day",
      },
    ],
    beforeAfter: {
      before: {
        title: "Brez opore",
        points: [
          "Utrujeno zapestje po tipkanju",
          "Ni spomina na »mikro pavze«",
          "Okraski, ki ne nudijo opore",
        ],
      },
      after: {
        title: "Z MAGU rutino",
        points: [
          "Takojšen občutek prileganja in opore",
          "Diskretno nošenje v pisarni",
          "Redna uporaba – subtilno udobje skozi teden",
        ],
      },
    },
  },
  {
    id: "magnetni-pas",
    slugIncludes: ["magnetni-pas", "pas-za-vrat"],
    title: "Kako uporabiti pas za vrat",
    subtitle:
      "Namestitev, prilagoditev in kratka uporaba – za napetost med delom ali počitkom.",
    sequence: [
      {
        label: "01",
        title: "Ovijte okoli vratu",
        text: "Namestite pas po navodilih – mehak stik s kožo, brez vlečenja las.",
        visual: "wrap-neck",
      },
      {
        label: "02",
        title: "Prilagodite",
        text: "Zategnite toliko, da je udobno. Ne pretesno – dihanje mora ostati prosto.",
        visual: "adjust-fit",
      },
      {
        label: "03",
        title: "Kratka vaja",
        text: "Uporabljajte v krajših intervalih med delom ali počitkom; učinek je individualen.",
        visual: "ease",
      },
    ],
    beforeAfter: {
      before: {
        title: "Napet vrat",
        points: [
          "Zakrčenost po zaslonu ali vožnji",
          "Ramena dvignjena proti ušesom",
          "Težko najti udoben položaj",
        ],
      },
      after: {
        title: "Z lokalno oporo",
        points: [
          "Pas cilja mesto napetosti",
          "Nastavljivo prileganje",
          "Kratka, ponovljiva uporaba brez zdravil",
        ],
      },
    },
  },
];

export function getProductDemo(slug: string): ProductDemo | null {
  const key = slug.toLowerCase();
  return (
    productDemos.find((demo) =>
      demo.slugIncludes.some((part) => key.includes(part)),
    ) ?? null
  );
}
