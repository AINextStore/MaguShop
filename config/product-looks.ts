/**
 * Sales copy and stand-in photos for product pages.
 * Photos are temporary; swap the `src` values when real shots are ready.
 */

export type ProductLook = {
  lead: string;
  detail: string;
  images: Array<{ src: string; alt: string }>;
};

const PHOTO = {
  dark: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1400&q=80",
  warm: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1400&q=80",
  wrist: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1400&q=80",
  stones: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1400&q=80",
  violet: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1400&q=80",
  gold: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1400&q=80",
  desk: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80",
  calm: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1400&q=80",
} as const;

function shot(src: string, alt: string) {
  return { src, alt: `${alt} — začasna fotografija` };
}

const LOOKS: Array<{ test: RegExp; look: ProductLook }> = [
  {
    test: /energij|terapevtska/,
    look: {
      lead: "Temna jeklena zapestnica za dneve za računalnikom. Magneti so v členkih, zaponka pa se nastavi večini zapestij.",
      detail:
        "Nadenete jo zjutraj in jo pustite. Ni je treba polniti, hladiti ali si zapomniti urnika. Pod rokavom je skoraj nevidna.",
      images: [
        shot(PHOTO.dark, "Temna zapestnica"),
        shot(PHOTO.desk, "Nošenje med delom"),
        shot(PHOTO.wrist, "Zapestnica na roki"),
      ],
    },
  },
  {
    test: /bakren|baker/,
    look: {
      lead: "Bakrena zapestnica z magneti, namenjena občutku opore ob sklepih, ki jih čez dan bolj obremenjujete.",
      detail:
        "Baker je na koži topel in se s časom rahlo spremeni. To je lastnost kovine. Pred vodo in kremami jo snemite.",
      images: [
        shot(PHOTO.warm, "Bakrena zapestnica"),
        shot(PHOTO.gold, "Detajl kovine"),
        shot(PHOTO.wrist, "Zapestnica na roki"),
      ],
    },
  },
  {
    test: /hematit/,
    look: {
      lead: "Težji, temen kamen. Hematit tradicionalno nosijo, ko želijo občutek, da stojijo trdno — brez dodatnega rituala.",
      detail:
        "Gladki členki, magnetna izvedba, dovolj diskretna za sestanek. Teža na zapestju je tisto, kar jo loči od jekla.",
      images: [
        shot(PHOTO.violet, "Temna zapestnica"),
        shot(PHOTO.dark, "Detajl kamna"),
        shot(PHOTO.desk, "Nošenje čez dan"),
      ],
    },
  },
  {
    test: /ametist/,
    look: {
      lead: "Vijolični ametist za konec dneva. Zapestnica je opomnik, da dan zaključite — ni uspavalo in ne obljublja spanja.",
      detail:
        "Lahke kroglice, elastična nit. Nadenete jo zvečer, zjutraj jo odložite na suho. Kamen ne mara vode in parfuma.",
      images: [
        shot(PHOTO.violet, "Ametistna zapestnica"),
        shot(PHOTO.calm, "Večerni mir"),
        shot(PHOTO.stones, "Detajl kamna"),
      ],
    },
  },
  {
    test: /labradorit/,
    look: {
      lead: "Siv labradorit, ki v svetlobi zabliska modro ali zlato. Tih nakit za dneve, ko je vse preglasno.",
      detail:
        "Dovolj lahka, da ne zadene ob tipkovnico. Vsaka kroglica ima svoj preliv, zato dve zapestnici nista povsem enaki.",
      images: [
        shot(PHOTO.stones, "Labradorit"),
        shot(PHOTO.wrist, "Zapestnica na roki"),
        shot(PHOTO.calm, "Miren dan"),
      ],
    },
  },
  {
    test: /gel-kapa|migren/,
    look: {
      lead: "Gel kapa hladi čelo in sence. Zamrznete jo, nadenete jo ob prvih znakih in jo snamete, ko hlad popusti.",
      detail:
        "Primerna je tudi za kratko segrevanje. Pri migreni jo večina uporablja hladno. Ni zdravilo in ne nadomesti zdravnika.",
      images: [
        shot(PHOTO.calm, "Počitek"),
        shot(PHOTO.desk, "Dan za mizo"),
        shot(PHOTO.violet, "Temen, miren prostor"),
      ],
    },
  },
  {
    test: /vrat|hrbet|isias|drzo/,
    look: {
      lead: "Opora za vrat ali hrbet, ki jo imate pri roki med delom, v avtu ali zvečer na kavču.",
      detail:
        "Namenjena je lokalnemu občutku udobja. Če vas tišči ali draži, jo snemite. V 14 dneh jo lahko vrnete.",
      images: [
        shot(PHOTO.desk, "Delo za mizo"),
        shot(PHOTO.calm, "Počitek"),
        shot(PHOTO.warm, "Doma"),
      ],
    },
  },
];

const COPPER_RING: ProductLook = {
  lead: "Bakren magnetni prstan za vsakodnevno nošenje na prstu.",
  detail:
    "Baker je na koži topel in se s časom rahlo spremeni. Velikost nastavite, da prstan ne tišči. Pred vodo in kremami ga snemite.",
  images: [
    shot(PHOTO.warm, "Bakren prstan"),
    shot(PHOTO.gold, "Detajl kovine"),
    shot(PHOTO.wrist, "Prstan na roki"),
  ],
};

const RING: ProductLook = {
  lead: "Magnetni prstan z nastavljivo velikostjo, za nošenje na prstu.",
  detail:
    "Nataknite ga na prst in ga nosite čez dan. Pred vodo in kremami ga snemite.",
  images: [
    shot(PHOTO.dark, "Magnetni prstan"),
    shot(PHOTO.gold, "Detajl prstana"),
    shot(PHOTO.wrist, "Prstan na roki"),
  ],
};

const FALLBACK: ProductLook = {
  lead: "Izdelek za vsakdan: preprost za uporabo, brez naročnine in brez zapletenega rituala.",
  detail:
    "Dostava po Sloveniji v 1–2 delovnih dneh. Če vam ne ustreza, ga v 14 dneh vrnete.",
  images: [
    shot(PHOTO.warm, "Izdelek"),
    shot(PHOTO.desk, "Vsakdan"),
    shot(PHOTO.calm, "Doma"),
  ],
};

export function getProductLook(slug: string, name: string): ProductLook {
  const hay = `${slug} ${name}`.toLowerCase();
  if (hay.includes("prstan")) {
    return /bakren|baker/.test(hay) ? COPPER_RING : RING;
  }
  return LOOKS.find((entry) => entry.test.test(hay))?.look ?? FALLBACK;
}
