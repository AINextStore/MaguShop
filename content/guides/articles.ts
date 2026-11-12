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
  /** Primary topic for cards / filters */
  topic: "migrena" | "vrat" | "hrbet" | "sklepi" | "terapija" | "ergonomija";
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
      "Pet praktičnih, nefarmakoloških pristopov za lajšanje migrene: hladna terapija, tema, hidracija, dihanje in ergonomija vratu.",
    directAnswer:
      "Migreno lahko poleg zdravil lajšate tudi z nefarmakološkimi pristopi: lokalno hladno terapijo (npr. gel kapa), počitkom v zatemnjenem prostoru, zadostno hidracijo, umirjenim dihanjem in zmanjšanjem napetosti v vratu. Učinek je individualen; pri hudih ali pogostih napadih se posvetujte z zdravnikom.",
    datePublished: "2026-07-01",
    readingMinutes: 6,
    tags: ["migrena", "glavobol", "hladna terapija", "naravno lajšanje"],
    topic: "migrena",
    sections: [
      {
        heading: "1. Hladna terapija na čelu in sencih",
        body: [
          "Hlad zmanjša občutek lokalnega nelagodja pri mnogih ljudeh z migreno. Gel kapa, ki jo predhodno zamrznete, omogoča enakomeren hlad 15–20 minut.",
          "Začnite zgodaj ob prvih znakih – ne čakajte, da napad doseže vrhunec.",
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
          "Dehidracija je znan sprožilec glavobola. Voda je preprost prvi korak.",
          "Izogibajte se prekomernemu kofeinu, če veste, da vam poslabša simptome.",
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
      "Hladna terapija in tema sta hitra pristopa ob prvih znakih migrene.",
      "Hidracija in dihanje sta varna izhodišča skoraj za vsakogar.",
      "Naravni pripomočki ne nadomeščajo zdravljenja – pri pogostih migrenah k zdravniku.",
    ],
  },
  {
    slug: "hladna-ali-topla-terapija",
    title: "Hladna ali topla terapija – kdaj uporabiti katero?",
    description:
      "Vodnik po termoterapiji: kdaj hladna terapija pri migreni in kdaj toplotna terapija pri napetosti vratu ali hrbta.",
    directAnswer:
      "Hlad je običajno primernejši za akutno migreno, vnetni občutek in sveže nelagodje; toplota bolj ustreza kronični mišični napetosti v vratu ali hrbtu. Vedno preverite temperaturo na koži in prekinite, če se nelagodje poslabša.",
    datePublished: "2026-06-18",
    readingMinutes: 5,
    tags: ["hladna terapija", "toplotna terapija", "migrena", "vrat"],
    topic: "terapija",
    sections: [
      {
        heading: "Kdaj izbrati hlad",
        body: [
          "Akutna migrena ali utripajoč glavobol, občutek »vročine« na čelu, sveža napetost po naporu.",
          "Hlad uporabljajte kratek čas (približno 15–20 minut naenkrat).",
        ],
      },
      {
        heading: "Kdaj izbrati toploto",
        body: [
          "Trdovratna napetost v vratu, ramenih ali spodnjem hrbtu, občutek »zakrčenosti« brez akutnega vnetja.",
          "Toplota naj bo prijetno topla, ne pekoča.",
        ],
      },
      {
        heading: "Varnost pri termoterapiji",
        body: [
          "Nikoli ne zaspite z zelo vročim pripomočkom na koži. Po segrevanju v mikrovalovni pečici vedno preverite temperaturo.",
          "Pripomočki so namenjeni udobju – niso nadomestilo za diagnozo ali terapijo.",
        ],
      },
    ],
    takeaways: [
      "Hlad izberite pri akutni migreni in svežem nelagodju.",
      "Toploto izberite pri kronični mišični napetosti.",
      "Če niste prepričani, začnite s hladom za krajši čas.",
    ],
  },
  {
    slug: "kako-magnetna-zapestnica-lahko-pripomore",
    title: "Kako magnetna zapestnica lahko pripomore k udobju zapestja",
    description:
      "Kaj je magnetna zapestnica, kako jo pravilno nositi in kaj realno pričakovati pri bolečinah v zapestju od tipkanja.",
    directAnswer:
      "Magnetna zapestnica je dodatek za vsakodnevno nošenje, ki lahko nudi občutek lokalne opore in sproščenosti v zapestju. Ni zdravilo in ne zdravi bolezni; učinek je subjektiven. Pravilna nastavitev velikosti in redno nošenje sta ključna za udobje.",
    datePublished: "2026-05-22",
    readingMinutes: 5,
    tags: ["magnetna zapestnica", "zapestje", "sklepi", "pisarna"],
    topic: "sklepi",
    sections: [
      {
        heading: "Kaj lahko pričakujete",
        body: [
          "Mnogi uporabniki opisujejo manj »utrujenosti« zapestja po tipkanju – kot občutek opore, ne kot takojšnje ozdravitve.",
          "Rezultati se razlikujejo. Če imate diagnosticirano bolezen sklepov, sledite nasvetu zdravnika.",
        ],
      },
      {
        heading: "Kako jo pravilno nositi",
        body: [
          "Nastavite zaponko tako, da se zapestnica rahlo premika, a ne drsi.",
          "Nosite jo čez dan. Snemite jo pred tuširanjem, če želite ohraniti sijaj kovine.",
        ],
      },
      {
        heading: "Materiali in varnost",
        body: [
          "Tipično: nerjaveče jeklo in trajni magneti (približno 1200–2000 gaussov).",
          "Osebe s srčnim spodbujevalnikom naj se pred uporabo magnetnih izdelkov posvetujejo z zdravnikom.",
        ],
      },
    ],
    takeaways: [
      "Gre za udobje in oporo – ne za zdravljenje.",
      "Pravilna velikost pomeni udobje skozi ves dan.",
      "V 14 dneh lahko odstopite od pogodbe; strošek vračila krije kupec.",
    ],
  },
  {
    slug: "kako-uporabiti-gel-kapo-za-migreno",
    title: "Kako pravilno uporabiti gel kapo za migreno",
    description:
      "Korak za korakom: zamrzovanje gel kape, namestitev in čas uporabe za lajšanje migrene in glavobola.",
    directAnswer:
      "Gel kapo za migreno najprej zamrznite (običajno okoli 30 minut), nato jo namestite na čelo in sence za 15–20 minut v mirnem, po možnosti zatemnjenem prostoru. Za toplotno terapijo jo lahko kratko segrejete – vedno preverite temperaturo pred stikom s kožo.",
    datePublished: "2026-04-09",
    readingMinutes: 4,
    tags: ["gel kapa", "migrena", "hladna terapija", "navodila"],
    topic: "migrena",
    sections: [
      {
        heading: "Priprava kape",
        body: [
          "Shranjujte kapo v zamrzovalniku v čisti vrečki, da ostane higienična.",
          "Pred prvo uporabo preberite navodila proizvajalca – časi se lahko rahlo razlikujejo.",
        ],
      },
      {
        heading: "Med napadom",
        body: [
          "Namestite kapo takoj ob prvih znakih aure ali pritiska.",
          "Lezite ali sedite, zmanjšajte svetlobo in ne silite v delo za zaslonom.",
        ],
      },
      {
        heading: "Pogoste napake",
        body: [
          "Predolga uporaba zelo mrzle kape lahko draži kožo – uporabljajte jo krajši čas.",
          "Gel kapa ni nadomestilo za zdravila, ki vam jih predpiše zdravnik.",
        ],
      },
    ],
    takeaways: [
      "Kapo zamrznite, namestite in počivajte 15–20 minut.",
      "Začnite zgodaj, ne na vrhuncu napada.",
      "Pri pogostih migrenah poiščite medicinski nasvet.",
    ],
  },
  {
    slug: "bolecine-v-vratu-od-racunalnika",
    title: "Bolečine v vratu od računalnika: kaj lahko storite danes",
    description:
      "Zakaj sedenje pred zaslonom povzroča napetost vratu in ramena ter kako jo lajšati z ergonomijo in lokalno podporo.",
    directAnswer:
      "Bolečine v vratu od računalnika pogosto izvirajo iz naprej nagnjene glave, dvignjenih ramen in dolgega sedenja brez premora. Pomagajo višina zaslona, kratki odmori, raztezanje in lokalna podpora (npr. pas za vrat). Pri akutni poškodbi ali nevroloških simptomih poiščite zdravnika.",
    datePublished: "2026-03-14",
    readingMinutes: 7,
    tags: ["bolečine v vratu", "pisarna", "ergonomija", "ramena"],
    topic: "vrat",
    sections: [
      {
        heading: "Zakaj boli vrat pri delu za računalnikom",
        body: [
          "Vsak centimeter, ko glava gre naprej, poveča obremenitev vratnih mišic.",
          "Dolgi klici s telefonom, stisnjenim med ramo in uho, mišice dodatno zakrčijo.",
        ],
      },
      {
        heading: "Hitri popravki ergonomije",
        body: [
          "Zaslon naj bo približno v višini oči; tipkovnica blizu telesa.",
          "Vsakih 30–45 minut vstanite ali vsaj spremenite položaj.",
        ],
      },
      {
        heading: "Lokalna podpora",
        body: [
          "Blaga toplota ali magnetni pas za vrat lahko pripomoreta k občutku sproščenosti med odmorom.",
          "Ne zategujte pasu premočno – dihanje mora ostati prosto.",
        ],
      },
    ],
    takeaways: [
      "Višina zaslona in odmori so prvi korak.",
      "Lokalna podpora dopolnjuje, ne nadomešča, gibanja.",
      "Ob otrplosti v rokah ali omotici pojdite k zdravniku.",
    ],
  },
  {
    slug: "lajsanje-bolecin-v-hrbtu-doma",
    title: "Lajšanje bolečin v hrbtu doma: varni prvi koraki",
    description:
      "Kako varno lajšati bolečine v hrbtu doma s premikanjem, toploto in podporo – in kdaj je nujen zdravnik.",
    directAnswer:
      "Blage, mehanske bolečine v hrbtu pogosto olajšajo kratko gibanje, pravilna drža in lokalna toplota. Počitek v postelji več dni redko pomaga. Opozorilni znaki (nenadna šibkost, težave z mehurjem, huda nočna bolečina) zahtevajo takojšnjo zdravniško pomoč.",
    datePublished: "2026-02-27",
    readingMinutes: 6,
    tags: ["bolečine v hrbtu", "hrbet", "toplotna terapija", "doma"],
    topic: "hrbet",
    sections: [
      {
        heading: "Premikajte se – zmerno",
        body: [
          "Kratke sprehode in rahlo gibanje pogosto prenašamo bolje kot popoln počitek.",
          "Izogibajte se težkemu dviganju v akutni fazi.",
        ],
      },
      {
        heading: "Toplota in udobje",
        body: [
          "Lokalna toplota lahko sprosti napete mišice spodnjega hrbta.",
          "Podlaga za spanje naj podpira hrbtenico – ni nujno, da je vzmetnica najtrša.",
        ],
      },
      {
        heading: "Kdaj k zdravniku",
        body: [
          "Če bolečina seva pod koleno, spremlja vročino ali se poslabšuje več tednov.",
          "Pripomočki za udobje niso zdravljenje hernije ali vnetja.",
        ],
      },
    ],
    takeaways: [
      "Pri večini mehanskih bolečin gibanje pomaga bolj kot dolgotrajen počitek.",
      "Toplota za napetost, ne za sveže vnetje.",
      "Ob opozorilnih znakih takoj poiščite zdravniško pomoč.",
    ],
  },
  {
    slug: "sprozilci-migrene-ki-jih-lahko-nadzorujete",
    title: "Sprožilci migrene, ki jih lahko (delno) nadzorujete",
    description:
      "Najpogostejši sprožilci migrene: spanec, hidracija, stres, zasloni in hrana – ter kako jih sistematično beležiti.",
    directAnswer:
      "Pogosti sprožilci migrene so pomanjkanje spanja, dehidracija, stres, svetlobni dražljaji in pri nekaterih določena hrana ali alkohol. Beležite napade 2–4 tedne, da prepoznate vzorce. Hladna terapija in počitek pomagata pri simptomih, ne pa pri odpravi vzroka.",
    datePublished: "2026-01-19",
    readingMinutes: 6,
    tags: ["migrena", "sprožilci", "glavobol", "preventiva"],
    topic: "migrena",
    sections: [
      {
        heading: "Spanec in ritem",
        body: [
          "Preveč ali premalo spanja lahko sproži napad – ciljajte na enak urnik.",
          "Vikendi z velikim zamikom spanja so pogost sprožilec.",
        ],
      },
      {
        heading: "Zasloni in svetloba",
        body: [
          "Modra svetloba in utripanje zaslonov dražita občutljive posameznike.",
          "Ob prvih znakih zmanjšajte svetlost ali uporabite gel kapo v temi.",
        ],
      },
      {
        heading: "Dnevnik migrene",
        body: [
          "Zapišite uro, hrano, spanec in stres – vzorci se pokažejo šele po več napadih.",
          "Dnevnik odnesite k zdravniku, če iščete preventivno terapijo.",
        ],
      },
    ],
    takeaways: [
      "Enak spanec in hidracija sta poceni preventiva.",
      "Beležite, ne ugibajte.",
      "Lajšanje simptomov ni zdravljenje vzroka.",
    ],
  },
  {
    slug: "napetost-v-ramenih-po-dolgem-dnevu",
    title: "Napetost v ramenih po dolgem dnevu: kaj pomaga",
    description:
      "Kako sprostiti napetost v ramenih in zgornjem hrbtu po pisarniškem dnevu – brez pretiranih vaj.",
    directAnswer:
      "Napetost v ramenih pogosto pride od dvignjenih ramen, stresa in sedenja. Pomagajo zavestno spuščanje ramen, kratki raztegi, toplota in odmor od zaslona. Če bolečina seva v roko ali je povezana s poškodbo, poiščite strokovno oceno.",
    datePublished: "2025-12-11",
    readingMinutes: 5,
    tags: ["ramena", "napetost", "stres", "vrat in ramena"],
    topic: "vrat",
    sections: [
      {
        heading: "Preverite držo zdaj",
        body: [
          "Ali so ramena bližje ušesom? Spustite jih in naredite 3 počasne vdihe.",
          "Tipkovnica naj ne sili komolcev stran od telesa.",
        ],
      },
      {
        heading: "Večerna sprostitev mišic",
        body: [
          "Blaga toplota na zgornjem hrbtu 10–15 minut lahko pripomore k sprostitvi.",
          "Vratu ne »pokajte« na silo.",
        ],
      },
    ],
    takeaways: [
      "Spuščena ramena in umirjeno dihanje sta takojšen kratek odmor.",
      "Toplota za kronično napetost.",
      "Bolečino, ki seva v roko, naj pregleda strokovnjak.",
    ],
  },
  {
    slug: "kaj-je-hladna-terapija",
    title: "Kaj je hladna terapija in kako deluje pri bolečinah",
    description:
      "Razlaga hladne terapije (krioterapija lokalno): učinek na občutek bolečine, migrene in varna uporaba doma.",
    directAnswer:
      "Hladna terapija lokalno ohladi tkivo, kar lahko zmanjša občutek bolečine in nelagodja – pogosto pri migreni, sveži napetosti ali po naporu. Doma jo izvajate z gel kapo ali hladilnimi blazinami, vsakič za krajši čas. Ni primerna kot edino zdravljenje hudih stanj.",
    datePublished: "2025-11-03",
    readingMinutes: 5,
    tags: ["hladna terapija", "krioterapija", "migrena", "bolečina"],
    topic: "terapija",
    sections: [
      {
        heading: "Kako jo občutite",
        body: [
          "Hlad lahko »zamaskira« utripajoč občutek in omogoči počitek.",
          "Učinek je začasen – zato je rutina ob prvih znakih pomembna.",
        ],
      },
      {
        heading: "Domača uporaba",
        body: [
          "Gel kapa za migreno je praktična, ker se prilega glavi in blokira svetlobo.",
          "Ne polagajte ledu neposredno na kožo brez zaščite.",
        ],
      },
    ],
    takeaways: [
      "Hlad uporabite lokalno, kratek čas in ob prvih znakih.",
      "Gel kapa združuje hlad in temo.",
      "Ni nadomestilo za diagnozo.",
    ],
  },
  {
    slug: "magnetna-terapija-za-sklepe-kaj-vedeti",
    title: "Magnetna terapija za sklepe: kaj vedeti pred nakupom",
    description:
      "Realna pričakovanja o magnetni podpori za sklepe in zapestje – kaj lahko pripomore in česa ne obljublja.",
    directAnswer:
      "Magnetni dodatki (npr. zapestnica) so namenjeni občutku lokalne opore in vsakodnevnemu udobju. Znanstveni dokazi o »zdravljenju« sklepnih bolezni so omejeni, zato ne nadomeščajo fizioterapije ali zdravil. Izberite nastavljivo velikost in možnost vračila.",
    datePublished: "2025-10-16",
    readingMinutes: 5,
    tags: ["magnetna terapija", "sklepi", "zapestnica", "nakup"],
    topic: "sklepi",
    sections: [
      {
        heading: "Kaj magneti niso",
        body: [
          "Niso zdravilo za artrozo ali poškodbe vezi.",
          "Ne uporabljajte obljub tipa »odpravi bolečino v 24 urah« kot merilo.",
        ],
      },
      {
        heading: "Kaj preveriti pred nakupom",
        body: [
          "Material (nerjaveče jeklo), nastavljivost in jasni pogoji vračila.",
          "Če imate srčni spodbujevalnik ali drug vsadek, vprašajte zdravnika.",
        ],
      },
    ],
    takeaways: [
      "Pričakujte udobje in oporo, ne zdravljenja.",
      "Možnost vračila je vredna več kot oglaševalske obljube.",
      "Pri zdravstvenih težavah se posvetujte z zdravnikom.",
    ],
  },
  {
    slug: "ergonomija-pisarne-za-manj-bolecin",
    title: "Ergonomija pisarne za manj bolečin v vratu in hrbtu",
    description:
      "Preprosta ergonomija delovnega mesta: stol, zaslon, miška – da zmanjšate bolečine v vratu, ramenih in hrbtu.",
    directAnswer:
      "Dobra ergonomija zmanjša obremenitev vratu in hrbta: zaslon v višini oči, podprta ledvena krivina, miška blizu telesa in redni odmori. Pripomočki za lajšanje bolečin dopolnjujejo postavitev, ne pa je nadomeščajo.",
    datePublished: "2025-09-08",
    readingMinutes: 6,
    tags: ["ergonomija", "pisarna", "vrat", "hrbet", "delo od doma"],
    topic: "ergonomija",
    sections: [
      {
        heading: "Stol in ledvena podpora",
        body: [
          "Stopala na tleh, kolena približno v pravem kotu.",
          "Majhna blazina v ledvenem delu pogosto zadošča.",
        ],
      },
      {
        heading: "Zaslon in glava",
        body: [
          "Zgornji rob zaslona približno v višini oči – prenosnik na stojalu in zunanja tipkovnica.",
          "Dokumenti naj bodo blizu zaslona, da ne vrtite vratu.",
        ],
      },
      {
        heading: "Ritem dela",
        body: [
          "Pravilo 20-20-20 za oči: vsakih 20 minut za 20 sekund poglejte 6 metrov (20 čevljev) daleč. Vsako uro minuta hoje.",
          "Ob napetosti vratu uporabite kratek odmor z lokalno podporo.",
        ],
      },
    ],
    takeaways: [
      "Zaslon dvignite, miško imejte blizu.",
      "Odmori so del ergonomije.",
      "Pripomoček in dobra postavitev skupaj dasta boljši rezultat.",
    ],
  },
  {
    slug: "glavobol-od-stresa-kaj-pomaga",
    title: "Glavobol od stresa: kaj lahko pomaga naravno",
    description:
      "Kako prepoznati napetostni glavobol od stresa in katere nefarmakološke metode lahko pripomorejo k olajšanju.",
    directAnswer:
      "Napetostni glavobol od stresa pogosto čutite kot stiskajoč »obroč« okoli glave, brez močne slabosti. Pomagajo odmor, dihanje, hidracija, sproščanje čeljusti in včasih blaga toplota ali hlad. Če so napadi novi, zelo hudi ali drugačni kot običajno, poiščite zdravnika.",
    datePublished: "2025-08-21",
    readingMinutes: 5,
    tags: ["glavobol", "stres", "napetost", "sproščanje"],
    topic: "migrena",
    sections: [
      {
        heading: "Je to migrena ali napetost?",
        body: [
          "Migrena je pogosto enostranska, utripajoča, s svetlobno občutljivostjo.",
          "Napetostni glavobol je bolj top, dvostranski, povezan s stresom.",
        ],
      },
      {
        heading: "Hitri koraki",
        body: [
          "5 minut počasnega dihanja, kozarec vode, odmik od zaslona.",
          "Če čutite vročino na čelu, poskusite kratko hladno terapijo.",
        ],
      },
    ],
    takeaways: [
      "Prepoznajte tip glavobola.",
      "Najprej dihanje in voda.",
      "Ob novem vzorcu bolečine pojdite k zdravniku.",
    ],
  },
  {
    slug: "kako-izbrati-pas-za-vrat",
    title: "Kako izbrati pas za vrat pri napetosti",
    description:
      "Na kaj paziti pri nakupu magnetnega ali podpornega pasu za vrat: velikost, materiali, čas nošenja.",
    directAnswer:
      "Pas za vrat izberite po nastavljivosti, mehkem stiku s kožo in jasnih navodilih za čas uporabe. Namenjen je lokalni podpori pri napetosti, ne imobilizaciji po poškodbi. Na začetku ga nosite krajši čas in ga ne zategujte premočno.",
    datePublished: "2025-07-30",
    readingMinutes: 4,
    tags: ["pas za vrat", "vrat", "magnetni pas", "nakup"],
    topic: "vrat",
    sections: [
      {
        heading: "Velikost in prileganje",
        body: [
          "Pas naj leži udobno – če ovira požiranje ali dihanje, je pretesen.",
          "Nastavljiv model ustreza več ljudem.",
        ],
      },
      {
        heading: "Kdaj ga ne uporabljati",
        body: [
          "Po sveži poškodbi vratu ali ob sumu na zlome – najprej zdravnik.",
          "Pri omotici, šibkosti rok ali težavah z ravnotežjem poiščite nujno oceno.",
        ],
      },
    ],
    takeaways: [
      "Udobje je pomembnejše od največje »moči«.",
      "Na začetku ga nosite krajši čas.",
      "Po poškodbi vratu pasu ne uporabljajte na svojo roko.",
    ],
  },
  {
    slug: "spanec-in-bolecine-v-vratu",
    title: "Spanec in bolečine v vratu: položaj blazine",
    description:
      "Kako blazina in položaj spanja vplivata na jutranje bolečine v vratu ter kaj lahko spremenite nocoj.",
    directAnswer:
      "Previsoka ali prenizka blazina pogosto pusti vrat v nenaravnem kotu čez noč. Cilj je nevtralna hrbtenica: glava poravnana s hrbtom. Če zjutraj boli vrat, najprej prilagodite višino blazine, šele nato iščite dodatne pripomočke.",
    datePublished: "2025-06-12",
    readingMinutes: 4,
    tags: ["spanec", "vrat", "blazina", "jutranja bolečina"],
    topic: "vrat",
    sections: [
      {
        heading: "Spanje na boku ali na hrbtu",
        body: [
          "Pri spanju na boku potrebujete nekoliko višjo blazino, da zapolni prostor med ramo in glavo.",
          "Na hrbtu pogosto zadošča nižja, podporna blazina.",
        ],
      },
      {
        heading: "Jutranja rutina",
        body: [
          "Preden sežete po telefonu, naredite 3 počasne obrate ramen nazaj.",
          "Lokalna toplota zjutraj lahko pripomore k sprostitvi, če gre za napetost.",
        ],
      },
    ],
    takeaways: [
      "Najprej blazina, potem pripomočki.",
      "Nevtralni vrat čez noč.",
      "Kronično nočno bolečino naj pregleda zdravnik.",
    ],
  },
  {
    slug: "naravno-lajsanje-bolecin-brez-tablet",
    title: "Naravno lajšanje bolečin brez tablet: realen okvir",
    description:
      "Kaj pomeni naravno lajšanje bolečin brez zdravil – hlad, toplota, gibanje, podpora – in kje so meje.",
    directAnswer:
      "Naravno lajšanje bolečin brez tablet običajno pomeni lokalne metode (hlad/toplota), gibanje, ergonomijo in podporne pripomočke. Lahko pripomorejo k udobju, a ne zdravijo bolezni. Pri hudih, nenadnih ali nepojasnjenih bolečinah ostanejo zdravila in zdravnik del odgovorne oskrbe.",
    datePublished: "2025-05-05",
    readingMinutes: 6,
    tags: [
      "naravno lajšanje bolečin",
      "brez zdravil",
      "termoterapija",
      "udobje",
    ],
    topic: "terapija",
    sections: [
      {
        heading: "Orodja, ki jih imate doma",
        body: [
          "Hladna terapija pri migreni, toplota pri mišični napetosti, hoja pri blagih bolečinah v hrbtu.",
          "Doslednost (dnevna rutina) pogosto premaga »enkratni čudež«.",
        ],
      },
      {
        heading: "Poštene meje",
        body: [
          "Če bolečina onemogoča spanec ali delo več tednov, poiščite diagnozo.",
          "Izdelki Magu Shop so namenjeni podpori vsakdana – z jasnimi, previdnimi trditvami.",
        ],
      },
    ],
    takeaways: [
      "Preverjene metode in rutina so vredne več kot oglaševalske obljube.",
      "Brez zdravil ne pomeni brez zdravnika.",
      "Izberite metodo glede na vrsto bolečine.",
    ],
  },
];

export function getAllGuides() {
  return [...guideArticles].sort(
    (a, b) =>
      new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime(),
  );
}

export function getGuideBySlug(slug: string) {
  return guideArticles.find((article) => article.slug === slug) ?? null;
}

export function getRelatedGuides(slug: string, limit = 3) {
  const current = getGuideBySlug(slug);
  if (!current) return getAllGuides().slice(0, limit);

  const sameTopic = getAllGuides().filter(
    (g) => g.slug !== slug && g.topic === current.topic,
  );
  const rest = getAllGuides().filter(
    (g) => g.slug !== slug && g.topic !== current.topic,
  );
  return [...sameTopic, ...rest].slice(0, limit);
}

export const guideTopics: Array<{
  id: GuideArticle["topic"] | "all";
  label: string;
}> = [
  { id: "all", label: "Vse" },
  { id: "migrena", label: "Migrena" },
  { id: "vrat", label: "Vrat" },
  { id: "hrbet", label: "Hrbet" },
  { id: "sklepi", label: "Sklepi" },
  { id: "terapija", label: "Terapija" },
  { id: "ergonomija", label: "Ergonomija" },
];
