/**
 * Storytelling content for MAGU product line pages.
 * Careful language: "lahko pripomore", "tradicionalno uporabljano", "nudi oporo" —
 * never "zdravi" or "odpravi".
 */

export interface MaguBenefit {
  title: string;
  text: string;
  icon: "leaf" | "shield" | "heart" | "bolt" | "check" | "star";
}

export interface MaguMaterial {
  name: string;
  specs: string;
  origin?: string;
}

export interface MaguTimelineStep {
  period: string;
  title: string;
  text: string;
}

export interface MaguHowToStep {
  title: string;
  text: string;
}

export interface MaguComparisonRow {
  label: string;
  magu: boolean | string;
  ordinary: boolean | string;
}

export interface MaguReview {
  name: string;
  rating: number;
  text: string;
}

export interface MaguFaqItem {
  question: string;
  answer: string;
}

export interface MaguProductStoryContent {
  /** Display name with MAGU suffix */
  displayName: string;
  /** Benefit-focused subtitle (not a feature list) */
  subtitle: string;
  socialProofLabel: string;
  benefits: MaguBenefit[];
  materials: MaguMaterial[];
  timeline: MaguTimelineStep[];
  howTo: MaguHowToStep[];
  comparison: {
    maguLabel: string;
    ordinaryLabel: string;
    rows: MaguComparisonRow[];
  };
  reviews: MaguReview[];
  value: {
    componentsLabel: string;
    componentsPrice: number;
    maguLabel: string;
    note: string;
  };
  faq: MaguFaqItem[];
  guarantee: {
    returnDays: number;
    delivery: string;
    note: string;
  };
}

const braceletStory: MaguProductStoryContent = {
  displayName: "Terapevtska zapestnica MAGU",
  subtitle:
    "Diskretna vsakodnevna opora za zapestje – zasnovana za udobje, ki ga lahko nosite ves dan.",
  socialProofLabel: "2000+ zadovoljnih strank",
  benefits: [
    {
      icon: "heart",
      title: "Opora za zapestje",
      text: "Lahko pripomore k občutku večje sproščenosti v zapestju med delom za računalnikom ali po napornejšem dnevu.",
    },
    {
      icon: "leaf",
      title: "Brez zdravil",
      text: "Mehanska in magnetna podpora – brez tablet, brez recepta, primerna za vsakodnevno rutino.",
    },
    {
      icon: "bolt",
      title: "Magnetna podpora",
      text: "Tradicionalno uporabljani magneti za lokalno podporo – namenjeni udobju, ne kot zdravljenje.",
    },
    {
      icon: "check",
      title: "Nastavljiva velikost",
      text: "Prilagodite jo svojemu zapestju – udobno za večino velikosti, brez pritiska.",
    },
    {
      icon: "star",
      title: "Elegantna za vsak dan",
      text: "Minimalistična zasnova, ki se ujame z vsakodnevnim videzom – v pisarni, doma ali na poti.",
    },
  ],
  materials: [
    {
      name: "Nerjavno jeklo",
      specs: "Kakovostno nerjavno jeklo, odporno na vsakodnevno nošenje in vlago.",
      origin:
        "Izbrano zaradi vzdržljivosti in diskretnega, sodobnega videza.",
    },
    {
      name: "Neodimijevi magneti",
      specs:
        "Trajni magneti z močjo približno 1.200–2.000 Gauss (glede na model).",
      origin:
        "Tradicionalno uporabljani v magnetnih zapestnicah za lokalno podporo in občutek ravnotežja.",
    },
    {
      name: "Nastavljiva zaponka",
      specs: "Varna, enostavna nastavitev – brez orodja.",
      origin: "Zasnovana za hitro prilagajanje in udobje skozi ves dan.",
    },
    {
      name: "Gladka površina",
      specs: "Polirana, brez ostrih robov – prijazna do kože pri daljšem nošenju.",
    },
  ],
  timeline: [
    {
      period: "Prvi dan",
      title: "Spoznavanje",
      text: "Nastavite velikost, da zapestnica leži udobno – ne pretesno. Večina ljudi jo takoj vključi v vsakodnevno nošenje.",
    },
    {
      period: "Prvi teden",
      title: "Rutina",
      text: "Lahko začnete opažati občutek večje sproščenosti v zapestju, zlasti če veliko tipkate ali dvigate.",
    },
    {
      period: "2–4 tedne",
      title: "Doslednost",
      text: "Ob rednem nošenju mnogi poročajo o bolj stabilnem občutku udobja med delom in ob koncu dneva.",
    },
    {
      period: "1–2 meseca",
      title: "Navada",
      text: "Zapestnica postane del vaše rutine – diskretna opora, ki je ne opazite, dokler je ne snamete.",
    },
  ],
  howTo: [
    {
      title: "Odprite zaponko",
      text: "Nežno odprite zaponko in pripravite zapestnico za namestitev.",
    },
    {
      title: "Namestite na zapestje",
      text: "Namestite jo na zapestje, ki ga najbolj uporabljate (običajno dominantno).",
    },
    {
      title: "Prilagodite velikost",
      text: "Nastavite tako, da se rahlo premika, a ne drsi – prijetno, brez pritiska.",
    },
    {
      title: "Nosite vsak dan",
      text: "Nosite jo čez dan. Snemite jo pred tuširanjem, če želite ohraniti sijaj površine.",
    },
  ],
  comparison: {
    maguLabel: "MAGU zapestnica",
    ordinaryLabel: "Navadna zapestnica",
    rows: [
      { label: "Magnetna podpora", magu: true, ordinary: false },
      { label: "Nastavljiva velikost", magu: true, ordinary: "Redko" },
      { label: "Kakovostno nerjavno jeklo", magu: true, ordinary: "Pogosto plastika / poceni kovina" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
      { label: "Namenjena vsakodnevnemu udobju", magu: true, ordinary: "Predvsem okras" },
      { label: "Podpora v slovenščini", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Matic K.",
      rating: 5,
      text: "Delam cel dan za računalnikom. Po enem tednu nošenja mi je zapestje manj »utrujeno« zvečer – ni čudež, ampak občutek je res drugačen.",
    },
    {
      name: "Andreja S.",
      rating: 5,
      text: "Najprej sem bila skeptična zaradi magnetov. Nosim jo že mesec dni – elegantna je, ne moti pri tipkanju, in jo skoraj pozabim, da jo imam.",
    },
    {
      name: "Gregor P.",
      rating: 5,
      text: "Kupil sem jo po priporočilu kolega. Nastavitev je enostavna, dostava hitra. Za ceno, ki jo ima, je bila odločitev lahka.",
    },
    {
      name: "Tina M.",
      rating: 4,
      text: "Lep videz, udobna. Pri meni je učinek bolj subtilen – bolj kot občutek opore kot »takojšnje spremembe«. Vseeno bi jo priporočila.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 49.9,
    maguLabel: "Cena zapestnice MAGU",
    note: "V kompletu dobite preverjen izdelek, nastavljivost, garancijo vračila in podporo – ne le ločenih delov.",
  },
  faq: [
    {
      question: "Iz kakšnega materiala je zapestnica?",
      answer:
        "Iz kakovostnega nerjavnega jekla z vgrajenimi trajnimi (neodimijevimi) magneti. Površina je gladka in primerna za vsakodnevno nošenje.",
    },
    {
      question: "Kako močni so magneti?",
      answer:
        "Magneti imajo moč v razponu približno 1.200–2.000 Gauss (odvisno od modela). Namenjeni so lokalni podpori in udobju – niso medicinski pripomoček.",
    },
    {
      question: "Ali jo lahko nosim ves dan?",
      answer:
        "Da, zasnovana je za celodnevno nošenje. Priporočamo, da jo snamete pred tuširanjem ali plavanjem, da ohranite sijaj.",
    },
    {
      question: "Kaj, če imam občutljivo kožo ali alergijo na kovine?",
      answer:
        "Nerjavno jeklo je na splošno dobro prenašano, a občutljivost je individualna. Če veste, da ste občutljivi na kovine, najprej preizkusite krajše nošenje. V 14 dneh lahko izdelek vrnete.",
    },
    {
      question: "Ali zapestnica zdravi bolečine?",
      answer:
        "Ne. Zapestnica MAGU ni zdravilo in ne zdravi bolezni. Lahko nudi oporo in občutek sproščenosti; pri vztrajnih težavah se posvetujte z zdravnikom.",
    },
    {
      question: "Kako hitro prejmem naročilo?",
      answer:
        "Pošiljamo v 1–2 delovnih dneh po Sloveniji. Naročila oddana do 14:00 ob delavniku običajno odpošljemo še isti dan.",
    },
    {
      question: "Ali lahko izdelek vrnem?",
      answer:
        "Da. Imate 14 dni za premislek – če vam ne ustreza, ga vrnete in dobite denar nazaj, v skladu s splošnimi pogoji.",
    },
    {
      question: "Ali je velikost univerzalna?",
      answer:
        "Zaponka je nastavljiva in ustreza večini zapestij. Če vam velikost vseeno ne ustreza, izkoristite 14-dnevno vračilo.",
    },
  ],
  guarantee: {
    returnDays: 14,
    delivery: "Dostava v 1–2 delovnih dneh po Sloveniji",
    note: "Če zapestnica ne izpolni pričakovanj, jo v 14 dneh vrnete – brez zapletov.",
  },
};

/** Map of product slugs → MAGU story content */
export const maguStories: Record<string, MaguProductStoryContent> = {
  "terapevtska-zapestnica-z-energijo": braceletStory,
  "terapevtska-zapestnica-magu": braceletStory,
};

export function getMaguStory(
  slug: string,
): MaguProductStoryContent | null {
  return maguStories[slug] ?? null;
}
