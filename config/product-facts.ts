/**
 * Structured, citeable product facts for AI / SEO extraction.
 * Keep claims careful: support and comfort language, not medical cure claims.
 */
import { getMaguStory } from "@/config/magu-story";
import type { MaguProductStoryContent } from "@/config/magu-story/types";

export interface ProductFactSheet {
  materials: string;
  howToUse: string;
  timeToRelief: string;
  sizeFit: string;
  intendedUse: string;
  disclaimer: string;
}

const DEFAULT_FACTS: ProductFactSheet = {
  materials:
    "Materiali so navedeni na strani izdelka; večina Magu pripomočkov uporablja tekstil, gel polnila, nerjaveče jeklo ali magnetne komponente, odvisno od modela.",
  howToUse:
    "Uporabljajte po navodilih na embalaži: namestite na mesto nelagodja, prilagodite prileganje in uporabljajte v kratkih, ponovljivih intervalih.",
  timeToRelief:
    "Mnogi uporabniki občutijo lokalno olajšanje v prvih minutah do ene ure uporabe; učinek je individualen.",
  sizeFit:
    "Večina izdelkov je nastavljivih ali univerzalnih; če velikost ne ustreza, velja 14-dnevno vračilo.",
  intendedUse:
    "Namenjen je vsakodnevnemu udobju in naravnemu lajšanju nelagodja – ni zdravilo in ni medicinski pripomoček.",
  disclaimer:
    "Izdelek ne zdravi bolezni. Pri vztrajnih ali hudih bolečinah se posvetujte z zdravnikom.",
};

const FACTS_BY_SLUG: Record<string, ProductFactSheet> = {
  "gel-kapa-za-migreno": {
    materials:
      "Zunanji sloj: mehak, elastičen tekstil. Notranjost: gel polnilo, primerno za zamrzovanje in kratko segrevanje v mikrovalovni pečici.",
    howToUse:
      "Za hladno terapijo kapo zamrznite približno 30 minut, nato namestite na čelo/glavo 15–20 minut. Za toplotno terapijo segrejte v mikrovalovni pečici približno 10 sekund (preverite temperaturo pred uporabo).",
    timeToRelief:
      "Hladen občutek in lokalno olajšanje se običajno začutita v prvih 5–15 minutah; hladna terapija traja približno 20–30 minut naenkrat.",
    sizeFit:
      "Elastična kapa, namenjena večini velikosti glave; tesno se prilega čelu, da blokira svetlobo med počitkom.",
    intendedUse:
      "Namenjena podpori pri glavobolu in migreni z lokalno hladno ali toplotno terapijo, brez zdravil.",
    disclaimer:
      "Ni zdravilo in ne nadomešča zdravniške oskrbe. Pri pogostih ali hudih migrenah poiščite strokovno pomoč.",
  },
  "super-gel-kapa-za-migreno": {
    materials:
      "Zunanji sloj: mehak, elastičen tekstil. Notranjost: gel polnilo za hladno in kratko toplotno terapijo.",
    howToUse:
      "Zamrznite za hladno terapijo ali kratko segrejte v mikrovalovni pečici. Namestite na glavo za 15–20 minut naenkrat.",
    timeToRelief:
      "Lokalno olajšanje se pogosto začuti v 5–15 minutah uporabe; učinek je individualen.",
    sizeFit:
      "Elastična, univerzalna velikost za večino glav; prileganje naj bo tesno, a ne boleče.",
    intendedUse:
      "Podpora pri glavobolu in migreni z lokalno termoterapijo, brez zdravil.",
    disclaimer:
      "Ni medicinski pripomoček. Pri vztrajnih simptomih se posvetujte z zdravnikom.",
  },
  "terapevtska-zapestnica-z-energijo": {
    materials:
      "Nerjaveče jeklo; vgrajeni neodimijevi (trajni) magneti približno 1200–2000 gaussov (odvisno od modela); nastavljiva zaponka; gladka, polirana površina.",
    howToUse:
      "Odprite zaponko, namestite na zapestje (običajno dominantno), prilagodite tako, da se rahlo premika, a ne drsi. Nosite čez dan; snemite pred tuširanjem, če želite ohraniti sijaj.",
    timeToRelief:
      "Občutek opore je takojšen; mnogi opazijo večjo sproščenost zapestja v prvem tednu rednega nošenja. Ni takojšnje »zdravilne« spremembe.",
    sizeFit:
      "Nastavljiva zaponka za večino velikosti zapestij. Če ne ustreza, velja 14-dnevno vračilo.",
    intendedUse:
      "Diskretna vsakodnevna opora in magnetna podpora za udobje zapestja – ni zdravilo.",
    disclaimer:
      "Zapestnica ne zdravi bolezni. Pri bolečinah v sklepih se posvetujte z zdravnikom.",
  },
  "terapevtska-zapestnica-magu": {
    materials:
      "Nerjaveče jeklo z neodimijevimi magneti (približno 1200–2000 gaussov) in nastavljivo zaponko.",
    howToUse:
      "Namestite na zapestje, prilagodite velikost in nosite kot del vsakodnevne rutine.",
    timeToRelief:
      "Opora je takojšnja; občutek sproščenosti se pri rednem nošenju pogosto razvije v nekaj dneh do tednu.",
    sizeFit: "Nastavljiva – ustreza večini zapestij.",
    intendedUse:
      "Vsakodnevno udobje in lokalna magnetna podpora – ni medicinski pripomoček.",
    disclaimer:
      "Ne zdravi bolezni. Pri vztrajnih težavah poiščite zdravniški nasvet.",
  },
  "hematit-zapestnica-magu": {
    materials:
      "Brušeni hematitni členi (naravni kamen), magnetni členi, elastična notranja povezava, gladko brušenje robov.",
    howToUse:
      "Potisnite čez dlan na zapestje. Nosite na delovnem zapestju (ali nasproti uri). Snemite pred tušem in bazenom.",
    timeToRelief:
      "Občutek teže in opore je takojšen; ali vam sedi kot vsakodnevni kos, se pokaže v prvem tednu.",
    sizeFit:
      "Elastična izvedba za večino zapestij; zelo majhna ali zelo široka zapestja preizkusite doma (14-dnevno vračilo).",
    intendedUse:
      "Elegantna kamnita zapestnica z magnetno podporo za vsakodnevno udobje – ni medicinski pripomoček.",
    disclaimer:
      "Ni zdravilo. Pri vztrajnih bolečinah se posvetujte z zdravnikom.",
  },
  "hematit-zapestnica": {
    materials:
      "Brušeni hematitni členi, magnetni elementi, elastična povezava.",
    howToUse:
      "Nataknite čez dlan, prilagodite položaj, nosite čez dan; snemite pred vodo.",
    timeToRelief:
      "Takojšen občutek teže; rutina se oblikuje v nekaj dneh.",
    sizeFit: "Elastična – preizkusite 14 dni.",
    intendedUse: "Vsakodnevna kamnita zapestnica z magnetno podporo.",
    disclaimer: "Ni zdravilo.",
  },
  "magnetni-pas-za-vrat": {
    materials:
      "Tekstilni pas z vgrajenimi magneti za lokalno podporo vratu; mehak stik s kožo.",
    howToUse:
      "Namestite pas okoli vratu po navodilih, prilagodite zategnjenost tako, da je udobno, in uporabljajte v krajših intervalih med delom ali počitkom.",
    timeToRelief:
      "Lokalna toplota/opora se lahko začuti v prvih minutah; sproščenost vratu je individualna in se pogosto okrepi z redno uporabo.",
    sizeFit:
      "Nastavljiv pas za večino velikosti vratu; ne zategujte premočno.",
    intendedUse:
      "Podpora pri napetosti in nelagodju v vratu – naravna, nefarmakološka pomoč.",
    disclaimer:
      "Ni zdravilo. Pri akutnih poškodbah vratu ali nevroloških simptomih takoj poiščite zdravniško pomoč.",
  },
};

function sentence(text: string): string {
  const trimmed = text.trim();
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

/**
 * Facts for a product that has its own story: built from that story, so the
 * table can never describe a different product than the page around it.
 */
function factsFromStory(story: MaguProductStoryContent): ProductFactSheet {
  const materials = story.materials
    .filter((material) => material.name.trim() && material.specs.trim())
    .map((material) => sentence(`${material.name}: ${material.specs}`))
    .join(" ");
  const howToUse = story.howTo.map((step) => sentence(step.text)).join(" ");
  const first = story.timeline[0];

  return {
    materials: materials || DEFAULT_FACTS.materials,
    howToUse: howToUse || DEFAULT_FACTS.howToUse,
    timeToRelief: first
      ? `${first.period}: ${sentence(first.text)} Odziv je pri vsakem drugačen.`
      : "Odziv je pri vsakem drugačen. Ali vam izdelek ustreza, se običajno pokaže v prvih dneh uporabe.",
    sizeFit:
      "Če vam velikost ali prileganje ne ustreza, lahko izdelek vrnete v 14 dneh od prevzema.",
    intendedUse: sentence(story.subtitle),
    disclaimer: DEFAULT_FACTS.disclaimer,
  };
}

/**
 * Resolve facts by exact slug, then from the product's own story, then by
 * keyword for products without a story, then default.
 */
export function getProductFacts(slug: string): ProductFactSheet {
  if (FACTS_BY_SLUG[slug]) return FACTS_BY_SLUG[slug];

  const story = getMaguStory(slug);
  if (story) return factsFromStory(story);

  const key = slug.toLowerCase();
  if (key.includes("gel-kapa") || key.includes("migren")) {
    return FACTS_BY_SLUG["gel-kapa-za-migreno"];
  }
  if (key.includes("hematit")) {
    return FACTS_BY_SLUG["hematit-zapestnica-magu"];
  }
  // Magnetic rings only; a set of spinning (fidget) rings has no magnets.
  if (
    key.includes("prstan") &&
    !key.includes("fidget") &&
    !key.includes("vrtljiv")
  ) {
    return {
      materials: key.includes("bakren") || key.includes("baker")
        ? "Baker z vgrajenimi magneti; nastavljiv obseg; gladka površina za nošenje na prstu."
        : "Kovina z vgrajenimi magneti; nastavljiv obseg; gladka površina za nošenje na prstu.",
      howToUse:
        "Nastavite obseg in nataknite prstan na prst. Nosite ga čez dan; snemite ga pred tuširanjem, če želite ohraniti površino.",
      timeToRelief:
        "Občutek na prstu je takojšen. Ali vam ustreza, se pokaže v prvih dneh nošenja.",
      sizeFit: "Nastavljiva velikost za večino prstov. Če ne ustreza, velja 14-dnevno vračilo.",
      intendedUse:
        "Diskreten magnetni prstan za vsakodnevno nošenje – ni zdravilo.",
      disclaimer:
        "Prstan ne zdravi bolezni. Pri bolečinah v sklepih se posvetujte z zdravnikom.",
    };
  }
  // The steel magnetic bracelet sheet fits only that bracelet, not stone or
  // copper ones; anything else falls through to the general sheet.
  if (key.includes("terapevtska-zapestnica")) {
    return FACTS_BY_SLUG["terapevtska-zapestnica-z-energijo"];
  }
  if (key.includes("magnetni-pas") || (key.includes("pas") && key.includes("vrat"))) {
    return FACTS_BY_SLUG["magnetni-pas-za-vrat"];
  }

  return DEFAULT_FACTS;
}

export function factsToSchemaReviewsFriendlyList(facts: ProductFactSheet) {
  return [
    { label: "Materiali / sestava", value: facts.materials },
    { label: "Kako uporabljati", value: facts.howToUse },
    { label: "Kaj lahko pričakujete", value: facts.timeToRelief },
    { label: "Velikost / prileganje", value: facts.sizeFit },
    { label: "Namen uporabe", value: facts.intendedUse },
  ] as const;
}
