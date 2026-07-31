export type GuideArticle = {
  slug: string;
  title: string;
  description: string;
  /** Clear 2–3 sentence answer to the implied question (AI-citable). */
  directAnswer: string;
  datePublished: string;
  dateModified?: string;
  readingMinutes: number;
  tags: string[];
  sections: Array<{
    heading: string;
    body: string[];
  }>;
  takeaways: string[];
};

export const guideArticles: GuideArticle[] = [
  {
    slug: "5-naravnih-nacinov-za-lajsanje-migrene",
    title: "5 naravnih načinov za lajšanje migrene",
    description:
      "Pet praktičnih, nefarmakoloških pristopov, ki lahko pripomorejo k olajšanju migrene: hladna terapija, tema, hidracija, dihanje in ergonomija.",
    directAnswer:
      "Migreno lahko poleg zdravil lajšate tudi z nefarmakološkimi pristopi: lokalno hladno terapijo (npr. gel kapa), počitkom v zatemnjenem prostoru, zadostno hidracijo, umirjenim dihanjem in zmanjšanjem napetosti v vratu. Učinek je individualen; pri hudih ali pogostih napadih se posvetujte z zdravnikom.",
    datePublished: "2026-07-01",
    readingMinutes: 6,
    tags: ["migrena", "glava", "hladna terapija"],
    sections: [
      {
        heading: "1. Hladna terapija na čelu in sencih",
        body: [
          "Hlad zmanjša občutek lokalnega nelagodja pri mnogih ljudeh z migreno. Gel kapa, ki jo predhodno zamrznete, omogoča enakomeren hlad 15–20 minut.",
          "Začnite zgodaj ob prvih znakih – ne čakajte, da napad vrhunec doseže vso intenzivnost.",
        ],
      },
      {
        heading: "2. Tema in zmanjšanje dražljajev",
        body: [
          "Svetloba in hrup pogosto poslabšata simptome. Kratek počitek v zatemnjenem, tihem prostoru lahko pripomore k hitrejšemu umirjanju.",
          "Če morate ostati pri ekranu, zmanjšajte svetlost in naredite pogoste odmore.",
        ],
      },
      {
        heading: "3. Hidracija",
        body: [
          "Dehidracija je znan sprožilec glavobola. Voda (ali elektroliti ob močnem znojenju) je preprost prvi korak.",
          "Izogibajte se prekomernemu kofeinu, če veste, da vam poslabša simptome – pri nekaterih pa majhen odmerek pomaga; poznajte svoj vzorec.",
        ],
      },
      {
        heading: "4. Umirjeno dihanje in sproščanje čeljusti",
        body: [
          "Počasno dihanje skozi nos (npr. 4 sekunde vdih, 6 izdih) lahko zmanjša napetost, ki spremlja napad.",
          "Preverite, ali stiskate čeljust ali ramena – zavestno sproščanje pogosto olajša občutek pritiska.",
        ],
      },
      {
        heading: "5. Podpora vratu in drži",
        body: [
          "Napetost v vratu pogosto spremlja migreno. Kratke vaje za mobilnost (brez bolečine) in ergonomska drža pri delu lahko zmanjšata dodatne sprožilce.",
          "Če bolečina seva iz vratu ali je povezana s poškodbo, poiščite strokovno oceno.",
        ],
      },
    ],
    takeaways: [
      "Hladna terapija in tema sta hitra, dostopna pristopa ob prvih znakih.",
      "Hidracija in dihanje sta varna izhodišča skoraj za vsakogar.",
      "Naravni pripomočki ne nadomeščajo zdravljenja – pri pogostih migrenah k zdravniku.",
    ],
  },
  {
    slug: "hladna-ali-topla-terapija",
    title: "Hladna ali topla terapija – kdaj uporabiti katero?",
    description:
      "Kratek vodnik: kdaj izbrati hlad in kdaj toploto pri glavobolu, vratu in mišični napetosti.",
    directAnswer:
      "Hlad je običajno primernejši za akutno migreno, vnetni občutek in sveže nelagodje; toplota bolj ustreza kronični mišični napetosti v vratu ali hrbtu. Vedno preverite temperaturo na koži in prekinite, če se nelagodje poslabša.",
    datePublished: "2026-07-08",
    readingMinutes: 5,
    tags: ["termoterapija", "vrat", "migrena"],
    sections: [
      {
        heading: "Kdaj izbrati hlad",
        body: [
          "Akutna migrena ali utripajoč glavobol, občutek »vročine« na čelu, sveža napetost po naporu.",
          "Seje naj bodo kratke (približno 15–20 minut). Gel kapa naj ne leži neposredno na občutljivi koži brez tkanine, če je zelo mrzla.",
        ],
      },
      {
        heading: "Kdaj izbrati toploto",
        body: [
          "Trdovratna napetost v vratu, ramenih ali spodnjem hrbtu, občutek »zakrčenosti« brez akutnega vnetja.",
          "Toplota naj bo prijetno topla, ne pekoča. Pri vnetju, oteklinah ali sveži poškodbi raje hlad ali zdravniški nasvet.",
        ],
      },
      {
        heading: "Varnost",
        body: [
          "Nikoli ne zaspite z zelo vročim pripomočkom na koži. Po segrevanju v mikrovalovni pečici vedno preverite temperaturo.",
          "Izdelki Magu Shop so namenjeni udobju – niso nadomestilo za diagnozo ali terapijo.",
        ],
      },
    ],
    takeaways: [
      "Hlad → akutna migrena / sveže nelagodje.",
      "Toplota → kronična mišična napetost.",
      "Če niste prepričani, začnite s krajšimi hladnimi sejami.",
    ],
  },
  {
    slug: "kako-magnetna-zapestnica-lahko-pripomore",
    title: "Kako magnetna zapestnica lahko pripomore k udobju zapestja",
    description:
      "Kaj magnetna zapestnica je (in ni), kako jo pravilno nositi ter kaj realno pričakovati.",
    directAnswer:
      "Magnetna zapestnica je dodatek za vsakodnevno nošenje, ki lahko nudi občutek lokalne opore in sproščenosti v zapestju. Ni zdravilo in ne zdravi bolezni; učinek je subjektiven. Pravilna nastavitev velikosti in redno nošenje sta ključna za udobje.",
    datePublished: "2026-07-15",
    readingMinutes: 5,
    tags: ["zapestnica", "magneti", "sklepi"],
    sections: [
      {
        heading: "Kaj lahko pričakujete",
        body: [
          "Mnogi uporabniki opisujejo manj »utrujenosti« zapestja po tipkanju ali delu z miško – kot občutek opore, ne kot takojšnje ozdravitve.",
          "Rezultati se razlikujejo. Če imate diagnosticirano bolezen sklepov, sledite nasvetu zdravnika.",
        ],
      },
      {
        heading: "Kako jo pravilno nositi",
        body: [
          "Nastavite zaponko tako, da se zapestnica rahlo premika, a ne drsi. Pretesno nošenje lahko povzroči nelagodje.",
          "Nosite jo čez dan. Snemite jo pred tuširanjem, če želite ohraniti sijaj kovine.",
        ],
      },
      {
        heading: "Materiali in varnost",
        body: [
          "Tipično: nerjavno jeklo in trajni magneti (približno 1.200–2.000 Gauss). Če ste občutljivi na kovine, preizkusite krajše nošenje.",
          "Osebe z pacemakerjem ali podobnimi vsadki naj se pred uporabo magnetnih izdelkov posvetujejo z zdravnikom.",
        ],
      },
    ],
    takeaways: [
      "Gre za udobje in oporo – ne za zdravljenje.",
      "Pravilna velikost = udobje skozi ves dan.",
      "14-dnevno vračilo omogoča preizkus brez tveganja.",
    ],
  },
];

export function getAllGuides() {
  return guideArticles;
}

export function getGuideBySlug(slug: string) {
  return guideArticles.find((article) => article.slug === slug) ?? null;
}
