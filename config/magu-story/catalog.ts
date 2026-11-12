/**
 * Catalog of MAGU product storytelling content, keyed by product slug.
 * Careful language: "lahko pripomore", "tradicionalno uporabljano", "nudi oporo" —
 * never "zdravi" or "odpravi".
 */
import {
  defineStory,
  guaranteeFor,
  notMedicineFaq,
  sharedShippingFaq,
  type MaguProductStoryContent,
} from "./types";
import { hematiteBraceletStory } from "./hematite-bracelet";

const braceletStory: MaguProductStoryContent = defineStory({
  displayName: "Terapevtska zapestnica MAGU",
  subtitle:
    "Diskretna vsakodnevna opora za zapestje – zasnovana za udobje, ki ga lahko nosite ves dan.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Nerjaveče jeklo z nastavljivo zaponko",
    "Namestite na zapestje in nosite čez dan",
    "Mnogi poročajo o sproščenosti zapestja",
    "Nastavljiva, brez orodja",
  ],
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
      text: "Minimalistična zasnova, ki se ujema z vsakodnevnim videzom – v pisarni, doma ali na poti.",
    },
  ],
  materials: [
    {
      name: "Nerjaveče jeklo",
      specs: "Kakovostno nerjaveče jeklo, odporno na vsakodnevno nošenje in vlago.",
      origin: "Izbrano zaradi vzdržljivosti in diskretnega, sodobnega videza.",
    },
    {
      name: "Neodimijevi magneti",
      specs: "Trajni magneti z močjo približno 1200–2000 gaussov (glede na model).",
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
      text: "Lahko začnete opažati občutek večje sproščenosti v zapestju, zlasti če veliko tipkate ali dvigujete težke predmete.",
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
      {
        label: "Kakovostno nerjaveče jeklo",
        magu: true,
        ordinary: "Pogosto plastika / poceni kovina",
      },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
      { label: "Namenjena vsakodnevnemu udobju", magu: true, ordinary: "Predvsem okras" },
      { label: "Pomoč pri izbiri", magu: true, ordinary: false },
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
        "Iz kakovostnega nerjavečega jekla z vgrajenimi trajnimi (neodimijevimi) magneti. Površina je gladka in primerna za vsakodnevno nošenje.",
    },
    {
      question: "Kako močni so magneti?",
      answer:
        "Magneti imajo moč v razponu približno 1200–2000 gaussov (odvisno od modela). Namenjeni so lokalni podpori in udobju – niso medicinski pripomoček.",
    },
    {
      question: "Ali jo lahko nosim ves dan?",
      answer:
        "Da, zasnovana je za celodnevno nošenje. Priporočamo, da jo snamete pred tuširanjem ali plavanjem, da ohranite sijaj.",
    },
    {
      question: "Kaj, če imam občutljivo kožo ali alergijo na kovine?",
      answer:
        "Nerjaveče jeklo je na splošno dobro prenašano, a občutljivost je individualna. Če veste, da ste občutljivi na kovine, najprej preizkusite krajše nošenje. V 14 dneh lahko izdelek vrnete.",
    },
    notMedicineFaq("zapestnica"),
    ...sharedShippingFaq,
    {
      question: "Ali je velikost univerzalna?",
      answer:
        "Zaponka je nastavljiva in ustreza večini zapestij. Če vam velikost vseeno ne ustreza, izkoristite 14-dnevno vračilo.",
    },
  ],
  guarantee: guaranteeFor("zapestnica"),
});

const copperBraceletStory: MaguProductStoryContent = defineStory({
  displayName: "Bakrena magnetna zapestnica MAGU",
  subtitle:
    "Klasična kombinacija bakra in magnetov v elegantni zapestnici, ki jo lahko nosite vsak dan.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Bakrena zlitina s toplim sijajem",
    "Odprite, namestite, prilagodite obseg",
    "Klasična kombinacija bakra in magnetov",
    "Nastavljiva, nosite jo vsak dan",
  ],
  benefits: [
    {
      icon: "heart",
      title: "Tradicionalna kombinacija",
      text: "Baker je material, ki se tradicionalno uporablja v zapestnicah že desetletja – tokrat v sodobni, diskretni izvedbi.",
    },
    {
      icon: "bolt",
      title: "Vgrajeni magneti",
      text: "Neodimijevi magneti so nameščeni ob zapestju za lokalno podporo in občutek ravnotežja skozi dan.",
    },
    {
      icon: "leaf",
      title: "Brez zdravil",
      text: "Nošenje brez tablet in receptov – enostaven dodatek k vsakodnevni rutini.",
    },
    {
      icon: "check",
      title: "Nastavljiv obseg",
      text: "Prilagodljiva zapestnica, ki se prilega različnim obsegom zapestja brez orodja.",
    },
    {
      icon: "star",
      title: "Topel bakren sijaj",
      text: "Topel, bakren odtenek, ki se poda tako k poslovnim kot k sproščenim oblačilom.",
    },
  ],
  materials: [
    {
      name: "Bakrena zlitina",
      specs: "Kakovostna bakrena zlitina s toplim, medenim sijajem.",
      origin: "Baker se tradicionalno uporablja v zapestnicah zaradi teže, občutka in videza.",
    },
    {
      name: "Neodimijevi magneti",
      specs: "Trajni magneti, vgrajeni ob notranji strani zapestnice.",
      origin: "Namenjeni lokalni podpori pri vsakodnevnem nošenju.",
    },
    {
      name: "Nastavljiv obroč/zaponka",
      specs: "Prilagodljiva izvedba, enostavna za namestitev brez orodja.",
    },
    {
      name: "Zaščitna prevleka",
      specs: "Tanka zaščitna prevleka upočasni naravno temnenje bakra pri stiku s kožo.",
    },
  ],
  timeline: [
    {
      period: "Prvi dan",
      title: "Namestitev",
      text: "Nastavite zapestnico na udoben obseg – ne pretesno, ne preohlapno.",
    },
    {
      period: "Prvi teden",
      title: "Navajanje",
      text: "Baker se ogreje na temperaturo kože in postane skoraj neopazen pri nošenju.",
    },
    {
      period: "2–4 tedne",
      title: "Patina",
      text: "Pri nekaterih se pojavi rahlo temnenje bakra – to je naraven proces, ne napaka izdelka.",
    },
    {
      period: "1–2 meseca",
      title: "Del vsakdana",
      text: "Zapestnica postane stalen spremljevalec – diskretna, a s karakterjem, ki ga navadna zapestnica nima.",
    },
  ],
  howTo: [
    {
      title: "Odprite zapestnico",
      text: "Nežno razprite obroč ali odpnite zaponko za lažje nameščanje.",
    },
    {
      title: "Namestite na zapestje",
      text: "Namestite jo na zapestje po izbiri – levo ali desno, kar vam je udobneje.",
    },
    {
      title: "Prilagodite obseg",
      text: "Nastavite tako, da se rahlo premika, a se ne zatika ali tišči.",
    },
    {
      title: "Negujte redno",
      text: "Občasno obrišite z mehko krpo, da ohranite sijaj bakra dlje časa.",
    },
  ],
  comparison: {
    maguLabel: "MAGU bakrena zapestnica",
    ordinaryLabel: "Navadna bakrena zapestnica",
    rows: [
      { label: "Vgrajeni magneti", magu: true, ordinary: "Redko" },
      { label: "Kakovostna bakrena zlitina", magu: true, ordinary: "Pogosto tanek prevlečen kovinski sloj" },
      { label: "Nastavljiv obseg", magu: true, ordinary: "Fiksna velikost" },
      { label: "Zaščita pred hitrim temnenjem", magu: true, ordinary: false },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
      { label: "Pomoč pri izbiri", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Barbara J.",
      rating: 5,
      text: "Všeč mi je topel bakren odtenek – ne izgleda kot poceni okras. Nosim jo skupaj z uro in se lepo ujameta.",
    },
    {
      name: "Robert L.",
      rating: 5,
      text: "Že leta nosim bakrene zapestnice, ta je ena boljših – nastavljiva, ne draži kože, dostava je bila hitra.",
    },
    {
      name: "Nika P.",
      rating: 4,
      text: "Po nekaj tednih je baker rahlo potemnel, kar sem prebrala, da je normalno. Zapestnico obrišem in je spet lepa.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 44.9,
    maguLabel: "Cena bakrene zapestnice MAGU",
    note: "V ceni je preverjena kombinacija bakra in magnetov, nastavljivost ter garancija vračila.",
  },
  faq: [
    {
      question: "Zakaj baker sčasoma potemni?",
      answer:
        "To je naraven proces oksidacije bakra ob stiku s kožo in zrakom, ne napaka izdelka. Zapestnico lahko občasno obrišete z mehko krpo, da ohranite sijaj.",
    },
    {
      question: "Ali lahko baker obarva kožo?",
      answer:
        "Pri nekaterih ljudeh lahko pride do rahlega, začasnega obarvanja kože zaradi naravnih lastnosti bakra – to je neškodljivo in izgine z umivanjem.",
    },
    {
      question: "Kako močni so vgrajeni magneti?",
      answer:
        "Magneti so trajni (neodimijevi) in namenjeni lokalni podpori ter udobju – niso medicinski pripomoček.",
    },
    {
      question: "Ali je zapestnica primerna za občutljivo kožo?",
      answer:
        "Baker je na splošno dobro prenašan, a občutljivost kože je individualna. Če veste, da ste občutljivi na kovine, najprej preizkusite krajše nošenje.",
    },
    notMedicineFaq("bakrena zapestnica"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("bakrena zapestnica"),
});

const gelCapStory: MaguProductStoryContent = defineStory({
  displayName: "Gel kapa za migreno MAGU",
  subtitle:
    "Hladilna (in po želji topla) gel kapa za trenutke, ko potrebujete premor za glavo.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Elastičen tekstil z gel polnilom",
    "Zamrznite, namestite in počivajte",
    "Za lokalno hladno ali toplo terapijo",
    "Elastična, za večino velikosti glave",
  ],
  benefits: [
    {
      icon: "leaf",
      title: "Hladna terapija brez zdravil",
      text: "Zamrznjena gel kapa lahko pripomore k občutku lokalnega olajšanja na čelu in sencih – brez tablet.",
    },
    {
      icon: "shield",
      title: "Zatemni pogled",
      text: "Elastična kapa prekrije oči in blokira svetlobo, ki pri marsikom poslabša občutek med napadom.",
    },
    {
      icon: "bolt",
      title: "Dvojna uporaba",
      text: "Gel je primeren tako za zamrzovanje kot za kratko segrevanje v mikrovalovni pečici, glede na to, kaj vam bolj ustreza.",
    },
    {
      icon: "check",
      title: "Ponovna uporaba",
      text: "Ni potrebe po vrečkah ledu – kapo preprosto znova zamrznete za naslednjo uporabo.",
    },
    {
      icon: "star",
      title: "Enostavno prileganje",
      text: "Elastičen material se prilagodi večini oblik glave, brez zapenjanja ali nastavljanja.",
    },
  ],
  materials: [
    {
      name: "Elastičen zunanji tekstil",
      specs: "Mehak, raztegljiv material, ki se prilega glavi in obrazu.",
    },
    {
      name: "Gel polnilo",
      specs: "Nestrupeno gel polnilo, primerno za zamrzovanje in kratko segrevanje.",
      origin: "Enakomerno zašito v žepke, da gel med uporabo ne drsi na eno stran.",
    },
    {
      name: "Šivi po žepkih",
      specs: "Prešiti odseki ohranjajo gel razporejen po celotni kapi.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Zamrznitev",
      text: "Kapo daste v zamrzovalnik približno 30 minut, nato jo namestite na čelo in sence za 15–20 minut.",
    },
    {
      period: "Prvi teden",
      title: "Prepoznavanje znakov",
      text: "Mnogi se naučijo posegati po kapi že ob prvih znakih glavobola, ne šele ko postane hujši.",
    },
    {
      period: "2–4 tedne",
      title: "Rutina",
      text: "Kapa postane del rutine ob napornih dneh – vedno pripravljena v zamrzovalniku.",
    },
    {
      period: "1–2 meseca",
      title: "Del vsakdana",
      text: "Uporabniki pogosto poročajo, da jim krajši, redni premori s hladom pomagajo lažje prebroditi napete dni.",
    },
  ],
  howTo: [
    {
      title: "Zamrznite",
      text: "Kapo dajte v zamrzovalnik približno 30 minut (ali po navodilih na embalaži).",
    },
    {
      title: "Namestite",
      text: "Nataknite kapo na čelo in sence – naj se prilega, a ne boli.",
    },
    {
      title: "Počivajte",
      text: "15–20 minut v zatemnjenem prostoru. Hladen občutek traja približno 20–30 minut.",
    },
    {
      title: "Shranite za naslednjič",
      text: "Po uporabi kapo posušite in znova zamrznite, da je pripravljena za naslednjič.",
    },
  ],
  comparison: {
    maguLabel: "MAGU gel kapa",
    ordinaryLabel: "Navadna hladilna obloga",
    rows: [
      { label: "Prekrije čelo in sence hkrati", magu: true, ordinary: "Redko" },
      { label: "Blokira svetlobo", magu: true, ordinary: false },
      { label: "Primerna za hladno in toplo uporabo", magu: true, ordinary: "Redko" },
      { label: "Ponovno zamrznljiva", magu: true, ordinary: "Odvisno" },
      { label: "Elastično prileganje brez zapenjanja", magu: true, ordinary: false },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Sara V.",
      rating: 5,
      text: "Imam migrene enkrat na teden. Kapa mi je stalno v zamrzovalniku – v temni sobi 20 minut in počutje je opazno boljše.",
    },
    {
      name: "Damjan H.",
      rating: 5,
      text: "Všeč mi je, da prekrije oči in čelo hkrati. Nočem več nazaj na navadno gel vrečko, ki drsi stran.",
    },
    {
      name: "Petra Z.",
      rating: 4,
      text: "Deluje dobro za napetostne glavobole po dolgem delu za zaslonom. Občasno jo tudi rahlo segrejem, kar mi bolj ustreza zvečer.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 39.9,
    maguLabel: "Cena gel kape MAGU",
    note: "Vključuje elastično kapo, gel polnilo za hladno in toplo uporabo ter garancijo vračila.",
  },
  faq: [
    {
      question: "Kako dolgo naj kapo zamrzujem?",
      answer:
        "Priporočamo približno 30 minut v zamrzovalniku za polno hladilno učinkovitost. Kapo lahko med sejami hranite v zamrzovalniku, da je vedno pripravljena.",
    },
    {
      question: "Ali jo lahko tudi segrejem?",
      answer:
        "Da, gel je primeren za kratko segrevanje v mikrovalovni pečici (približno 10 sekund) – pred uporabo vedno preverite temperaturo na notranji strani zapestja.",
    },
    {
      question: "Ali je kapa primerna za vse velikosti glave?",
      answer:
        "Elastičen material se prilagodi večini velikosti glave. Če vam prileganje kljub temu ne ustreza, izkoristite 14-dnevno vračilo.",
    },
    {
      question: "Kako pogosto jo lahko uporabljam?",
      answer:
        "Kapo lahko uporabljate po potrebi, večkrat na dan ali teden – med sejami naj se popolnoma ponovno ohladi v zamrzovalniku.",
    },
    notMedicineFaq("gel kapa"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("gel kapa"),
});

const eyeMaskStory: MaguProductStoryContent = defineStory({
  displayName: "Senčilna maska za oči z gel obkladkom MAGU",
  subtitle: "Zatemni pogled in ohladi predel oči – za mirnejši spanec in počitek utrujenih oči.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Mehka maska z odstranljivim gelom",
    "Ohladite vložek in namestite masko",
    "Zatemni pogled, za počitek oči",
    "Nastavljiv trak za obseg glave",
  ],
  benefits: [
    {
      icon: "shield",
      title: "Popolna zatemnitev",
      text: "Oblikovana maska blokira svetlobo za lažji počitek zvečer ali kratek premor podnevi.",
    },
    {
      icon: "leaf",
      title: "Hladilni gel vložek",
      text: "Odstranljiv gel vložek lahko pripomore k občutku sprostitve in manj otečenega predela okoli oči zjutraj.",
    },
    {
      icon: "bolt",
      title: "Hladno ali toplo",
      text: "Gel vložek je primeren tako za zamrzovanje kot za rahlo segrevanje – izberite glede na trenutek.",
    },
    {
      icon: "check",
      title: "Nastavljiv trak",
      text: "Elastičen trak brez pretiranega pritiska na obraz, primeren za spanje na boku.",
    },
    {
      icon: "star",
      title: "Za pot in dom",
      text: "Kompaktna, lahka maska, ki jo lahko vzamete s seboj na let ali daljšo vožnjo.",
    },
  ],
  materials: [
    {
      name: "Mehka tekstilna prevleka",
      specs: "Mehka, dihajoča tkanina, prijazna do občutljive kože okoli oči.",
    },
    {
      name: "Odstranljiv gel vložek",
      specs: "Gel vložek, primeren za zamrzovanje ali kratko segrevanje, vstavljen v notranji žep.",
    },
    {
      name: "Elastičen trak",
      specs: "Nastavljiv trak, ki se prilagodi obsegu glave brez zategovanja las.",
    },
    {
      name: "Oblikovan nosni del",
      specs: "Rahlo oblikovan prostor za nos za boljše prileganje in manj uhajanja svetlobe.",
    },
  ],
  timeline: [
    {
      period: "Prva noč",
      title: "Prileganje",
      text: "Nastavite trak, da maska tesno, a udobno prekrije oči brez pritiska na veke.",
    },
    {
      period: "Prvi teden",
      title: "Večerna rutina",
      text: "Vključite masko v rutino pred spanjem – hlajen ali topel vložek po želji.",
    },
    {
      period: "2–4 tedne",
      title: "Boljši ritem",
      text: "Redna uporaba lahko pripomore k lažjemu uspavanju v popolnoma zatemnjenem prostoru.",
    },
    {
      period: "1–2 meseca",
      title: "Stalni spremljevalec",
      text: "Maska postane del večerne ali potovalne rutine – vedno pri roki za hiter počitek oči.",
    },
  ],
  howTo: [
    {
      title: "Ohladite ali segrejte vložek",
      text: "Gel vložek za 15–20 minut dajte v zamrzovalnik ali ga kratko segrejte, če želite toplino.",
    },
    {
      title: "Vstavite vložek",
      text: "Vstavite pripravljen vložek v notranji žep maske.",
    },
    {
      title: "Namestite masko",
      text: "Namestite masko čez oči in prilagodite elastičen trak za udobno prileganje.",
    },
    {
      title: "Sprostite se",
      text: "Ležite ali se namestite v mirnem položaju za 15–20 minut oziroma do uspavanja.",
    },
  ],
  comparison: {
    maguLabel: "MAGU maska za oči",
    ordinaryLabel: "Navadna maska za spanje",
    rows: [
      { label: "Odstranljiv gel vložek", magu: true, ordinary: false },
      { label: "Hladno in toplo delovanje", magu: true, ordinary: false },
      { label: "Popolna zatemnitev", magu: true, ordinary: "Odvisno" },
      { label: "Oblikovan nosni del", magu: true, ordinary: "Redko" },
      { label: "Primerna za spanje na boku", magu: true, ordinary: "Odvisno" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Maja R.",
      rating: 5,
      text: "Uporabljam jo na letalih – popolnoma zatemni in hladen gel prijetno umiri oči po dolgem delu za zaslonom.",
    },
    {
      name: "Luka B.",
      rating: 5,
      text: "Zjutraj imam manj otečene oči, odkar masko čez noč hranim v hladilniku in jo uporabim pred spanjem.",
    },
    {
      name: "Ines K.",
      rating: 4,
      text: "Trak je res nastavljiv, kar cenim, ker spim na boku. Vložek bi lahko bil malo večji, sicer sem zadovoljna.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 35.9,
    maguLabel: "Cena maske za oči MAGU",
    note: "Vključuje masko, odstranljiv gel vložek za hladno/toplo uporabo in garancijo vračila.",
  },
  faq: [
    {
      question: "Ali lahko gel vložek operem?",
      answer:
        "Gel vložek obrišite z vlažno krpo; ne perite ga v pralnem stroju. Tekstilno prevleko lahko po potrebi operete ročno v mrzli vodi.",
    },
    {
      question: "Ali je primerna za spanje na boku?",
      answer:
        "Da, elastičen trak in mehak material sta zasnovana tako, da masko lahko udobno nosite tudi pri spanju na boku.",
    },
    {
      question: "Ali lahko masko uporabim tudi podnevi?",
      answer:
        "Vsekakor – mnogi jo uporabljajo za kratek počitek oči med delovnim dnem ali pred/med potovanjem.",
    },
    {
      question: "Ali vložek lahko samo zamrznem, brez segrevanja?",
      answer:
        "Da, uporaba je popolnoma prilagodljiva – vložek lahko uporabljate samo za hlajenje, samo za segrevanje ali izmenično, glede na trenutek.",
    },
    notMedicineFaq("maska za oči"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("maska za oči"),
});

const icePackStory: MaguProductStoryContent = defineStory({
  displayName: "Univerzalen ledeni obkladek MAGU",
  subtitle:
    "Prilagodljiv gel obkladek za hitro hlajenje po športu, aktivnostih ali napornem dnevu.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Gel, ki ostane mehak tudi zamrznjen",
    "Zamrznite in položite na mesto",
    "Za hlajenje po športu ali naporu",
    "Univerzalna velikost, večkratna raba",
  ],
  benefits: [
    {
      icon: "bolt",
      title: "Ostane prilagodljiv",
      text: "Gel jedro tudi zamrznjeno ostane mehko in se prilagodi obliki telesa – ne postane trd kot led.",
    },
    {
      icon: "leaf",
      title: "Ponovna uporaba",
      text: "Brez kemičnih vrečk za enkratno uporabo – obkladek preprosto znova zamrznete.",
    },
    {
      icon: "check",
      title: "Univerzalna velikost",
      text: "Dovolj velik, da ga ovijete okoli kolena, komolca, gležnja ali hrbta.",
    },
    {
      icon: "shield",
      title: "Hiter dostop",
      text: "Vedno pripravljen v zamrzovalniku za trenutek, ko ga potrebujete.",
    },
    {
      icon: "star",
      title: "Brez kemikalij",
      text: "Deluje zgolj na osnovi hladu – brez vrečk, ki bi lahko počile, ali kemičnega hlajenja.",
    },
  ],
  materials: [
    {
      name: "Gel jedro",
      specs: "Nestrupen gel, ki tudi po zamrzovanju ostane prilagodljiv in mehak.",
    },
    {
      name: "Zunanja prevleka",
      specs: "Odporna prevleka, ki jo lahko obrišete in ščiti pred neposrednim stikom z zelo mrzlim jedrom.",
    },
    {
      name: "Prilagodljiv obliki telesa",
      specs: "Dovolj velik in prožen kos, ki se ovije okoli sklepov ali položi na ravne dele telesa.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Priprava",
      text: "Obkladek zamrznite vsaj 2 uri, nato ga ovijte v tanko krpo, preden ga položite na kožo.",
    },
    {
      period: "Prvi teden",
      title: "Po aktivnosti",
      text: "Mnogi ga uporabijo po treningu ali daljši hoji za občutek lokalne osvežitve.",
    },
    {
      period: "2–4 tedne",
      title: "Stalna prisotnost",
      text: "Obkladek ostane shranjen v zamrzovalniku, pripravljen za nepričakovane trenutke – udarnino ali napet mišični predel.",
    },
    {
      period: "1–2 meseca",
      title: "Del prve pomoči doma",
      text: "Postane del domače opreme za prvo pomoč pri manjših vsakodnevnih nevšečnostih.",
    },
  ],
  howTo: [
    {
      title: "Zamrznite",
      text: "Obkladek za vsaj 2 uri položite v zamrzovalnik, da doseže polno hladilno učinkovitost.",
    },
    {
      title: "Zaščitite kožo",
      text: "Ovijte ga v tanko krpo ali brisačo – ne nanašajte neposredno na golo kožo.",
    },
    {
      title: "Namestite na mesto",
      text: "Ovijte ali položite na predel, ki ga želite ohladiti – koleno, gleženj, komolec ali hrbet.",
    },
    {
      title: "Zamrznite znova",
      text: "Po 15–20 minutah odstranite in obkladek posušite ter ponovno zamrznite za naslednjič.",
    },
  ],
  comparison: {
    maguLabel: "MAGU ledeni obkladek",
    ordinaryLabel: "Vrečka ledu / enkratna obloga",
    rows: [
      { label: "Ostane prilagodljiv zamrznjen", magu: true, ordinary: false },
      { label: "Ponovna uporaba", magu: true, ordinary: "Redko" },
      { label: "Univerzalna oblika za sklepe", magu: true, ordinary: "Redko" },
      { label: "Brez uhajanja vode/kemikalij", magu: true, ordinary: false },
      { label: "Ekonomično na dolgi rok", magu: true, ordinary: false },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Jure T.",
      rating: 5,
      text: "Igram nogomet ob koncih tedna – obkladek je vedno v zamrzovalniku za koleno ali gleženj po tekmi.",
    },
    {
      name: "Mojca D.",
      rating: 5,
      text: "Super za otroške udarnine. Ostane mehak tudi zamrznjen, zato se lepo prilega in otroci ga bolje prenašajo kot trd led.",
    },
    {
      name: "Aleš N.",
      rating: 4,
      text: "Uporabljam ga tudi za napet vrat po dolgem sedenju. Priročen je, edino krpo je treba vedno imeti pri roki.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 36.9,
    maguLabel: "Cena ledenega obkladka MAGU",
    note: "Vključuje prilagodljiv gel obkladek za večkratno uporabo in garancijo vračila.",
  },
  faq: [
    {
      question: "Ali obkladek lahko dam neposredno na kožo?",
      answer:
        "Ne priporočamo neposrednega stika z zelo mrzlim obkladkom – vedno ga ovijte v tanko krpo ali brisačo, da zaščitite kožo.",
    },
    {
      question: "Kako dolgo naj ga zamrzujem?",
      answer:
        "Priporočamo vsaj 2 uri v zamrzovalniku za polno hladilno učinkovitost. Med sejami naj se popolnoma ponovno ohladi.",
    },
    {
      question: "Kolikokrat ga lahko uporabim?",
      answer:
        "Obkladek je zasnovan za večkratno uporabo – po vsaki uporabi ga preprosto posušite in znova zamrznete.",
    },
    {
      question: "Ali je primeren tudi za segrevanje?",
      answer:
        "Ta model je namenjen predvsem hladni terapiji. Za toplotno terapijo priporočamo naš izdelek z gel polnilom za mikrovalovno pečico.",
    },
    notMedicineFaq("ledeni obkladek"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("ledeni obkladek"),
});

const neckMagnetBeltStory: MaguProductStoryContent = defineStory({
  displayName: "Magnetni pas za vrat MAGU",
  subtitle: "Podpora pri napetosti in nelagodju v vratu – naravna, nefarmakološka pomoč.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Tekstilni pas z vgrajenimi magneti",
    "Ovijte okoli vratu in prilagodite",
    "Za lokalno podporo pri napetosti vratu",
    "Nastavljiv obseg, mehak ob koži",
  ],
  benefits: [
    {
      icon: "heart",
      title: "Lokalna podpora vratu",
      text: "Vgrajeni magneti so nameščeni po pasu za lokalno podporo predelu vratu med delom ali počitkom.",
    },
    {
      icon: "leaf",
      title: "Brez zdravil",
      text: "Naravna, nefarmakološka pomoč, ki jo lahko vključite v vsakodnevno rutino brez tablet.",
    },
    {
      icon: "check",
      title: "Nastavljiv obseg",
      text: "Prilagodljiv pas, primeren za večino velikosti vratu – brez pretiranega zatezanja.",
    },
    {
      icon: "star",
      title: "Mehak stik s kožo",
      text: "Tekstilna izvedba je zasnovana tako, da je prijetna za nošenje tudi dlje časa.",
    },
  ],
  materials: [
    {
      name: "Tekstilni pas",
      specs: "Mehak, dihajoč tekstil z mehkim stikom s kožo.",
    },
    {
      name: "Vgrajeni magneti",
      specs: "Magneti, razporejeni po dolžini pasu za lokalno podporo.",
    },
    {
      name: "Nastavljivo zapenjanje",
      specs: "Ježek trak ali zaponka za hitro prilagoditev obsega.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Namestitev",
      text: "Ovijte pas okoli vratu in ga prilagodite tako, da je udobno, brez pritiska na dihanje.",
    },
    {
      period: "Prvi teden",
      title: "Krajša uporaba",
      text: "Uporabljajte v krajših intervalih med delom ali počitkom, da se telo navadi na pas.",
    },
    {
      period: "2–4 tedne",
      title: "Redna raba",
      text: "Mnogi vključijo pas v dnevno rutino ob dolgotrajnem sedenju ali delu za zaslonom.",
    },
    {
      period: "1–2 meseca",
      title: "Del rutine",
      text: "Pas postane priročen pripomoček, po katerem posežete ob prvih znakih napetosti v vratu.",
    },
  ],
  howTo: [
    {
      title: "Ovijte okoli vratu",
      text: "Namestite pas po navodilih – mehak stik s kožo, brez vlečenja las.",
    },
    {
      title: "Prilagodite",
      text: "Zategnite toliko, da je udobno. Ne pretesno – dihanje mora ostati prosto.",
    },
    {
      title: "Kratka vaja",
      text: "Uporabljajte v krajših intervalih med delom ali počitkom; učinek je individualen.",
    },
    {
      title: "Snemite in shranite",
      text: "Po uporabi pas snemite in ga shranite na suhem mestu za naslednjič.",
    },
  ],
  comparison: {
    maguLabel: "MAGU magnetni pas",
    ordinaryLabel: "Navaden pas za vrat",
    rows: [
      { label: "Vgrajeni magneti", magu: true, ordinary: false },
      { label: "Nastavljiv obseg", magu: true, ordinary: "Redko" },
      { label: "Mehak, dihajoč tekstil", magu: true, ordinary: "Odvisno" },
      { label: "Primeren za daljše nošenje", magu: true, ordinary: "Odvisno" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
      { label: "Pomoč pri izbiri", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Boštjan R.",
      rating: 5,
      text: "Delam veliko za računalnikom. Pas nosim v krajših sejah čez dan in vrat mi je manj otrdel proti večeru.",
    },
    {
      name: "Katja M.",
      rating: 4,
      text: "Nastavljiv je in ne draži kože. Uporabljam ga predvsem zvečer pred spanjem, ko je vrat najbolj napet.",
    },
    {
      name: "Igor S.",
      rating: 5,
      text: "Presenečen sem, kako priročen je za avto – nadenem ga na dolgih vožnjah in vrat je manj utrujen.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 42.9,
    maguLabel: "Cena magnetnega pasu MAGU",
    note: "Vključuje nastavljiv pas z vgrajenimi magneti in garancijo vračila.",
  },
  faq: [
    {
      question: "Kako dolgo naj nosim pas naenkrat?",
      answer:
        "Priporočamo krajše intervale, na primer 20–30 minut, večkrat na dan po potrebi – prilagodite glede na lastno udobje.",
    },
    {
      question: "Ali je primeren za nošenje pod oblačili?",
      answer:
        "Da, tanek tekstilni pas je zasnovan tako, da ga lahko diskretno nosite pod oblačili čez dan.",
    },
    {
      question: "Kako močni so vgrajeni magneti?",
      answer:
        "Magneti so namenjeni lokalni podpori in udobju predela vratu – niso medicinski pripomoček in ne nadomeščajo zdravniške oskrbe.",
    },
    {
      question: "Ali pas ustreza vsem velikostim vratu?",
      answer:
        "Nastavljivo zapenjanje pokrije večino velikosti. Če vam ne ustreza, izkoristite 14-dnevno vračilo.",
    },
    notMedicineFaq("pas za vrat"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("pas za vrat"),
});

const evaNeckPillowStory: MaguProductStoryContent = defineStory({
  displayName: "EVA masažna blazina za vrat MAGU",
  subtitle:
    "Oblikovana opora za vrat za trenutke počitka doma, v pisarni, avtu ali na poti.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "EVA pena z ergonomsko krivino",
    "Namestite pod vrat in se sprostite",
    "Za počitek doma, v pisarni ali avtu",
    "Snemljiva, pralna prevleka",
  ],
  benefits: [
    {
      icon: "heart",
      title: "Sledi krivini vratu",
      text: "Oblikovana krivina naj bi pripomogla k bolj sproščenemu položaju vratu med počitkom ali kratkim dremežem.",
    },
    {
      icon: "leaf",
      title: "Lahka za pot",
      text: "Lahka EVA pena je enostavna za prenašanje v torbi, avtu ali na letalu.",
    },
    {
      icon: "check",
      title: "Odporna na vlago",
      text: "Material dobro prenaša vlago in se ne deformira tako hitro kot klasična blazina.",
    },
    {
      icon: "shield",
      title: "Snemljiva prevleka",
      text: "Prevleko lahko snamete in operete, kar olajša vzdrževanje higiene.",
    },
    {
      icon: "star",
      title: "Vsestranska uporaba",
      text: "Primerna za uporabo doma na kavču, v avtu ob naslonjalu za glavo ali v pisarni med odmorom.",
    },
  ],
  materials: [
    {
      name: "EVA pena",
      specs: "Lahka, prožna pena, ki ohrani obliko dlje časa kot navadna blazina.",
    },
    {
      name: "Snemljiva tekstilna prevleka",
      specs: "Mehka, pralna prevleka za enostavno vzdrževanje.",
    },
    {
      name: "Oblikovana krivina",
      specs: "Ergonomsko oblikovana krivina, prilagojena naravni obliki vratu.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Iskanje položaja",
      text: "Poiščite položaj, kjer blazina najbolje podpira vrat – leže, sede ali ob naslonjalu.",
    },
    {
      period: "Prvi teden",
      title: "Kratki odmori",
      text: "Vključite kratke odmore s podprtim vratom med delom ali med vožnjo kot sopotnik.",
    },
    {
      period: "2–4 tedne",
      title: "Del rutine",
      text: "Blazina postane stalen spremljevalec za dremež, branje ali gledanje televizije.",
    },
    {
      period: "1–2 meseca",
      title: "Redna opora",
      text: "Mnogi jo vzamejo tudi na potovanja, saj je lahka in hitro na dosegu roke.",
    },
  ],
  howTo: [
    {
      title: "Namestite blazino",
      text: "Namestite jo pod vrat ali za tilnik – leže na hrbtu ali sede z naslonjeno glavo.",
    },
    {
      title: "Prilagodite položaj",
      text: "Rahlo premikajte, dokler krivina ne podpira naravne oblike vratu.",
    },
    {
      title: "Sprostite se",
      text: "Ostanite v položaju za kratek počitek ali dremež.",
    },
    {
      title: "Redno perite prevleko",
      text: "Snemite in operite tekstilno prevleko po navodilih za vzdrževanje higiene.",
    },
  ],
  comparison: {
    maguLabel: "MAGU EVA blazina za vrat",
    ordinaryLabel: "Navadna blazina za vrat",
    rows: [
      { label: "Ohrani obliko dlje časa", magu: true, ordinary: "Redko" },
      { label: "Odporna na vlago", magu: true, ordinary: false },
      { label: "Snemljiva pralna prevleka", magu: true, ordinary: "Odvisno" },
      { label: "Lahka za potovanje", magu: true, ordinary: "Odvisno" },
      { label: "Ergonomska krivina", magu: true, ordinary: "Redko" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Vesna K.",
      rating: 5,
      text: "Uporabljam jo v avtu na dolgih vožnjah kot sopotnica. Vrat je bolj podprt kot pri navadnem naslonjalu.",
    },
    {
      name: "Milan Č.",
      rating: 4,
      text: "V pisarni imam kratek odmor za oči vsak dan – blazina mi omogoča udobno naslonitev glave med tem.",
    },
    {
      name: "Nataša P.",
      rating: 5,
      text: "Presenetljivo lahka, obenem pa dobro drži obliko. Prevleko sem že oprala, hitro se posuši.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 46.9,
    maguLabel: "Cena EVA blazine za vrat MAGU",
    note: "Vključuje oblikovano EVA blazino, snemljivo prevleko in garancijo vračila.",
  },
  faq: [
    {
      question: "Ali je prevleka pralna?",
      answer:
        "Da, tekstilno prevleko lahko snamete in operete po navodilih na všitem listku – EVA jedro naj ostane suho.",
    },
    {
      question: "Ali je blazina primerna za spanje čez noč?",
      answer:
        "Zasnovana je predvsem za kratke počitke, dremež in podporo med sedenjem ali vožnjo, ne kot zamenjava za nočno blazino.",
    },
    {
      question: "Ali je primerna za uporabo v avtu?",
      answer:
        "Da, veliko uporabnikov jo uporablja kot dodatno oporo ob naslonjalu za glavo na daljših vožnjah.",
    },
    {
      question: "Ali EVA pena sčasoma izgubi obliko?",
      answer:
        "EVA pena je izbrana prav zato, ker ohrani obliko dlje časa kot klasična polnjena blazina, tudi ob pogosti uporabi.",
    },
    notMedicineFaq("blazina za vrat"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("blazina za vrat"),
});

const neckBackMassagerStory: MaguProductStoryContent = defineStory({
  displayName: "Masažer za vrat in hrbet MAGU",
  subtitle:
    "Gnetoč masažer z rotacijskimi glavami za sprostitev vratu, ramen in hrbta po napornem dnevu.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Gnetoče glave z dodatno toploto",
    "Pritrdite trakove in vklopite",
    "Za vrat, ramena in hrbet po dnevu",
    "Nastavljiva intenzivnost, na baterijo",
  ],
  benefits: [
    {
      icon: "bolt",
      title: "Gnetoča masaža",
      text: "Rotacijske masažne glave posnemajo gnetenje s prsti za bolj poglobljen občutek sprostitve.",
    },
    {
      icon: "heart",
      title: "Dodatna toplota",
      text: "Vgrajena funkcija segrevanja lahko pripomore k občutku dodatne sprostitve med masažo.",
    },
    {
      icon: "check",
      title: "Prilagodljivi trakovi",
      text: "Nastavljivi trakovi omogočajo uporabo na vratu, ramenih, hrbtu ali stegnih.",
    },
    {
      icon: "leaf",
      title: "Prenosen",
      text: "Vgrajena baterija in avtomobilski polnilec omogočata uporabo doma, v pisarni ali na poti.",
    },
    {
      icon: "star",
      title: "Nastavljiva intenzivnost",
      text: "Več stopenj hitrosti omogoča izbiro med nežnejšo in bolj intenzivno masažo.",
    },
  ],
  materials: [
    {
      name: "Masažne glave",
      specs: "Rotacijske gnetoče glave iz odpornega materiala z mehko prevleko.",
    },
    {
      name: "Grelni element",
      specs: "Vgrajen grelnik za dodatno toploto med masažo.",
    },
    {
      name: "Nastavljivi trakovi",
      specs: "Tekstilni trakovi za pritrditev na različne dele telesa.",
    },
    {
      name: "Baterija in polnjenje",
      specs: "Vgrajena polnilna baterija z možnostjo polnjenja tudi v avtomobilu.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Spoznavanje intenzivnosti",
      text: "Začnite z nižjo stopnjo intenzivnosti in po potrebi povečajte, da najdete udobno nastavitev.",
    },
    {
      period: "Prvi teden",
      title: "Večerna rutina",
      text: "Mnogi ga uporabijo zvečer po delu za sprostitev ramen in vratu pred spanjem.",
    },
    {
      period: "2–4 tedne",
      title: "Redna uporaba",
      text: "Redne kratke masaže (15–20 minut) postanejo del tedenske rutine sproščanja.",
    },
    {
      period: "1–2 meseca",
      title: "Stalni pripomoček",
      text: "Masažer je vedno pri roki – doma, v pisarni ali v avtu na daljših vožnjah.",
    },
  ],
  howTo: [
    {
      title: "Pritrdite trakove",
      text: "Namestite masažer na vrat, ramena ali hrbet in ga pritrdite s trakovi.",
    },
    {
      title: "Vklopite napravo",
      text: "Vklopite jo in izberite želeno stopnjo intenzivnosti ter po želji vklopite toploto.",
    },
    {
      title: "Sprostite se",
      text: "Uporabljajte v intervalih po 15–20 minut, osredotočeni na napete predele.",
    },
    {
      title: "Napolnite baterijo",
      text: "Po uporabi napravo izklopite in redno polnite baterijo za naslednjič.",
    },
  ],
  comparison: {
    maguLabel: "MAGU masažer",
    ordinaryLabel: "Navaden statičen pripomoček",
    rows: [
      { label: "Gnetoča rotacijska masaža", magu: true, ordinary: false },
      { label: "Funkcija segrevanja", magu: true, ordinary: "Redko" },
      { label: "Prenosen (baterija + avto polnilec)", magu: true, ordinary: false },
      { label: "Nastavljiva intenzivnost", magu: true, ordinary: false },
      { label: "Prilagodljivi trakovi za več predelov telesa", magu: true, ordinary: "Redko" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Tomaž V.",
      rating: 5,
      text: "Po dolgem dnevu za volanom ga uporabim v avtu na parkirišču – gnetenje z rahlo toploto res sprosti ramena.",
    },
    {
      name: "Simona L.",
      rating: 5,
      text: "Kupila sem ga za mamo, ki veliko sedi. Zdaj ga uporablja skoraj vsak večer, pravi, da ji pomaga umiriti napete rame.",
    },
    {
      name: "Denis F.",
      rating: 4,
      text: "Dobra jakost, baterija zdrži kar nekaj sej. Edino trakovi bi lahko bili malo daljši za širša ramena.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 69.9,
    maguLabel: "Cena masažerja MAGU",
    note: "Vključuje masažer z rotacijskimi glavami, funkcijo segrevanja, polnilno baterijo in garancijo vračila.",
  },
  faq: [
    {
      question: "Kako dolgo zdrži baterija?",
      answer:
        "Baterija običajno zdrži več sej masaže na eno polnjenje, odvisno od izbrane intenzivnosti in uporabe toplote.",
    },
    {
      question: "Ali ima naprava samodejni izklop?",
      answer:
        "Da, naprava ima varnostni samodejni izklop po določenem času neprekinjenega delovanja.",
    },
    {
      question: "Ali je toplota nastavljiva?",
      answer:
        "Funkcijo segrevanja lahko vklopite ali izklopite neodvisno od masažne funkcije, glede na trenutne želje.",
    },
    {
      question: "Ali ga lahko uporabljam vsak dan?",
      answer:
        "Da, priporočamo kratko uporabo, po 15–20 minut. Če imate zdravstvene omejitve, se pred uporabo posvetujte z zdravnikom.",
    },
    notMedicineFaq("masažer za vrat in hrbet"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("masažer za vrat in hrbet"),
});

const stretcherStory: MaguProductStoryContent = defineStory({
  displayName: "3D tiskan raztezalnik za vrat in hrbet MAGU",
  subtitle:
    "Oblikovan pripomoček z akupresurnimi točkami za razteg in sprostitev vratu ter zgornjega dela hrbta.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "3D tiskan, z akupresurnimi točkami",
    "Lezite nanj in sprostite vrat",
    "Za razteg vratu in zgornjega hrbta",
    "Brez elektrike, kompaktna oblika",
  ],
  benefits: [
    {
      icon: "leaf",
      title: "Brez elektrike",
      text: "Deluje povsem mehansko – ni baterij, ni polnjenja, vedno pripravljen za uporabo.",
    },
    {
      icon: "heart",
      title: "Nežen razteg",
      text: "Oblikovana krivina naj bi pripomogla k rahlemu raztezanju vratu v ležečem položaju.",
    },
    {
      icon: "bolt",
      title: "Akupresurne točke",
      text: "Zaobljene točke na površini naj bi nudile lokalno pritiskanje na napete predele.",
    },
    {
      icon: "check",
      title: "Kompakten in trpežen",
      text: "3D tiskan iz trpežnega materiala, dovolj majhen za shranjevanje v predalu ali torbi.",
    },
    {
      icon: "star",
      title: "Enostavna uporaba",
      text: "Preprosto ga položite na tla ali posteljo in se uležete – brez zapletenih navodil.",
    },
  ],
  materials: [
    {
      name: "3D tiskan trpežen material",
      specs: "Vzdržljiv material, natisnjen v natančno oblikovani krivini za podporo vratu.",
    },
    {
      name: "Akupresurne točke",
      specs: "Zaobljeni izrastki, razporejeni po površini za lokalno pritiskanje.",
    },
    {
      name: "Ergonomska krivina",
      specs: "Oblika sledi naravni krivini vratu in zgornjega dela hrbta.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Kratka uporaba",
      text: "Začnite z 5 minutami v ležečem položaju, da se telo navadi na pritisk točk.",
    },
    {
      period: "Prvi teden",
      title: "Postopno podaljševanje",
      text: "Postopoma podaljšujte čas uporabe na 8–10 minut, glede na lastno udobje.",
    },
    {
      period: "2–4 tedne",
      title: "Jutranja ali večerna rutina",
      text: "Mnogi ga vključijo v jutranje raztezanje ali večerno sproščanje pred spanjem.",
    },
    {
      period: "1–2 meseca",
      title: "Stalna navada",
      text: "Raztezalnik postane preprosto, ponovljivo orodje za kratek razteg vratu in zgornjega hrbta.",
    },
  ],
  howTo: [
    {
      title: "Položite na trdno podlago",
      text: "Postavite raztezalnik na tla, jogijsko podlogo ali posteljo.",
    },
    {
      title: "Namestite vrat/hrbet",
      text: "Previdno se uležite tako, da vrat ali zgornji del hrbta počiva na oblikovani krivini.",
    },
    {
      title: "Sprostite se",
      text: "Ostanite mirno 5–10 minut, globoko dihajte in se poskušajte sprostiti.",
    },
    {
      title: "Vstanite počasi",
      text: "Po uporabi se dvignite postopoma, brez nenadnih gibov.",
    },
  ],
  comparison: {
    maguLabel: "MAGU raztezalnik",
    ordinaryLabel: "Navaden pripomoček za razteg",
    rows: [
      { label: "Akupresurne točke", magu: true, ordinary: "Redko" },
      { label: "Brez baterij ali polnjenja", magu: true, ordinary: true },
      { label: "Ergonomska krivina za vrat", magu: true, ordinary: "Redko" },
      { label: "Kompakten za shranjevanje", magu: true, ordinary: "Odvisno" },
      { label: "Trpežen 3D tiskan material", magu: true, ordinary: "Redko" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Anže P.",
      rating: 5,
      text: "Sprva se je zdel nenavaden, po tednu uporabe pa je postal del jutranje rutine – 8 minut in vrat je bolj sproščen.",
    },
    {
      name: "Urška B.",
      rating: 4,
      text: "Pritisk je na začetku intenziven, a se telo hitro navadi. Uporabljam ga zvečer pred spanjem.",
    },
    {
      name: "Rok M.",
      rating: 5,
      text: "Majhen je in ga vzamem tudi na pot. Nobenih kablov, samo položim in se uležem.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 54.9,
    maguLabel: "Cena raztezalnika MAGU",
    note: "Vključuje trpežen 3D tiskan raztezalnik z akupresurnimi točkami in garancijo vračila.",
  },
  faq: [
    {
      question: "Ali je uporaba na začetku boleča?",
      answer:
        "Pritisk je lahko na začetku intenziven, kar je normalno pri akupresurnih pripomočkih. Na začetku priporočamo krajšo uporabo in postopno podaljševanje.",
    },
    {
      question: "Koliko časa naj ga uporabljam naenkrat?",
      answer:
        "Priporočamo 5–10 minut naenkrat, enkrat do dvakrat dnevno, glede na lastno udobje.",
    },
    {
      question: "Ali je primeren za začetnike?",
      answer:
        "Da, a priporočamo, da začnete previdno z manj intenzivnim pritiskom (na primer s podlogo pod raztezalnikom) in postopoma povečujete uporabo.",
    },
    {
      question: "Ali je material trpežen?",
      answer:
        "Da, izdelan je iz trpežnega 3D tiskanega materiala, zasnovanega za dolgotrajno vsakodnevno uporabo.",
    },
    notMedicineFaq("raztezalnik za vrat in hrbet"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("raztezalnik za vrat in hrbet"),
});

const postureBeltStory: MaguProductStoryContent = defineStory({
  displayName: "Pas za držo z vibracijo MAGU",
  subtitle:
    "Nosljiv opomnik, ki z rahlo vibracijo opozori, ko se sključite – za bolj vzravnano držo skozi dan.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Elastičen trak z vibracijskim opomnikom",
    "Namestite pas in kalibrirajte držo",
    "Opozori z vibracijo, ko se sključite",
    "Nastavljiva občutljivost, na baterijo",
  ],
  benefits: [
    {
      icon: "bolt",
      title: "Vibracijski opomnik",
      text: "Rahla vibracija vas opozori, ko odstopite od pokončne drže, tako da lahko sami popravite položaj.",
    },
    {
      icon: "leaf",
      title: "Gradi navado",
      text: "Redno opozarjanje lahko sčasoma pripomore k večji zavesti o lastni drži brez stalnega razmišljanja o njej.",
    },
    {
      icon: "check",
      title: "Diskreten pod oblačili",
      text: "Tanek, nastavljiv trak, ki ga lahko nosite pod majico ali srajco, ne da bi bil viden.",
    },
    {
      icon: "shield",
      title: "Nastavljiva občutljivost",
      text: "Prilagodite, kako hitro in močno naprava zazna sključenost, glede na lastne potrebe.",
    },
    {
      icon: "star",
      title: "Polnljiva baterija",
      text: "Vgrajena baterija se polni preko USB, brez potrebe po menjavi baterij.",
    },
  ],
  materials: [
    {
      name: "Elastičen trak",
      specs: "Nastavljiv, dihajoč tekstilni trak za nošenje čez ramena in hrbet.",
    },
    {
      name: "Modul za vibracijo",
      specs: "Kompakten senzor gibanja z vgrajenim vibracijskim motorjem.",
    },
    {
      name: "Nastavljive spojke",
      specs: "Ježek trakovi ali sponke za hitro prilagoditev na velikost telesa.",
    },
    {
      name: "Polnilna baterija",
      specs: "USB polnilna baterija z več urami delovanja na polnjenje.",
    },
  ],
  timeline: [
    {
      period: "Prvi dan",
      title: "Kalibracija",
      text: "Namestite pas, se postavite pokončno in nastavite to kot referenčni položaj za zaznavanje.",
    },
    {
      period: "Prvi teden",
      title: "Pogosti opomniki",
      text: "Sprva boste morda pogosto začutili vibracijo – to je normalno, dokler se ne izostri občutek za pravilno držo.",
    },
    {
      period: "2–4 tedne",
      title: "Manj opozoril",
      text: "Mnogi opazijo, da vibracija sproži redkeje, saj se telo začne samo pogosteje popravljati.",
    },
    {
      period: "1–2 meseca",
      title: "Bolj naravna drža",
      text: "Zavest o drži postane bolj samodejna, tudi ko pasu ne nosite.",
    },
  ],
  howTo: [
    {
      title: "Namestite pas",
      text: "Namestite trak čez ramena in zgornji del hrbta, po navodilih proizvajalca.",
    },
    {
      title: "Kalibrirajte položaj",
      text: "Postavite se pokončno in potrdite ta položaj kot izhodišče za zaznavanje sključenosti.",
    },
    {
      title: "Nastavite občutljivost",
      text: "Izberite stopnjo občutljivosti, ki vam najbolj ustreza – ne premočno, ne preveč ohlapno.",
    },
    {
      title: "Nosite čez dan",
      text: "Nosite ga med delom ali vsakodnevnimi opravili in redno polnite baterijo.",
    },
  ],
  comparison: {
    maguLabel: "MAGU pas za držo",
    ordinaryLabel: "Navaden pas za držo",
    rows: [
      { label: "Vibracijski opomnik sprotno med nošenjem", magu: true, ordinary: false },
      { label: "Nastavljiva občutljivost", magu: true, ordinary: false },
      { label: "Diskreten pod oblačili", magu: true, ordinary: "Odvisno" },
      { label: "Polnljiva baterija (USB)", magu: true, ordinary: false },
      { label: "Nastavljiv obseg", magu: true, ordinary: "Redko" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Klemen O.",
      rating: 5,
      text: "Prvi dan sem res veliko »brenčal«. Po dveh tednih opažam, da se sam hitreje vzravnam, še preden pas zavibrira.",
    },
    {
      name: "Ana T.",
      rating: 4,
      text: "Diskreten je pod majico, kolegice v pisarni ga sploh niso opazile. Vibracija je ravno prav opazna, ne moteča.",
    },
    {
      name: "Filip J.",
      rating: 5,
      text: "Kot programer sem cel dan pri računalniku – ta pas mi je pomagal zgraditi navado, da se pogosteje zravnam.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 59.9,
    maguLabel: "Cena pasu za držo MAGU",
    note: "Vključuje pas z vibracijskim senzorjem, polnilno baterijo in garancijo vračila.",
  },
  faq: [
    {
      question: "Kako močna je vibracija?",
      answer:
        "Vibracija je zasnovana kot rahel, a opazen opomnik. Jakost in občutljivost zaznavanja lahko prilagodite lastnim potrebam.",
    },
    {
      question: "Kako dolgo zdrži baterija?",
      answer:
        "Ob polni napolnjenosti baterija običajno zdrži cel dan običajne uporabe; točen čas je odvisen od pogostosti vibracij.",
    },
    {
      question: "Ali je trak pralen?",
      answer:
        "Elektronski modul odstranite pred pranjem; tekstilni trak lahko operete ročno po navodilih na izdelku.",
    },
    {
      question: "Ali deluje čez oblačila?",
      answer:
        "Da, zasnovan je za nošenje pod tanjšimi oblačili, kot so majica ali srajca, ne pa čez debelejše plasti oblačil.",
    },
    notMedicineFaq("pas za držo"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("pas za držo"),
});

const sciaticaBeltStory: MaguProductStoryContent = defineStory({
  displayName: "Pas za išias MAGU",
  subtitle:
    "Kompresijski pas za spodnji del hrbta in bok, namenjen dodatni opori pri občutku napetosti vzdolž išiasa.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Kompresijski pas z žepom za gel",
    "Namestite na hrbet in nastavite pritisk",
    "Za oporo pri občutku napetosti",
    "Nastavljivi trakovi, dihajoč material",
  ],
  benefits: [
    {
      icon: "shield",
      title: "Kompresijska opora",
      text: "Pas nudi rahel, enakomeren pritisk na spodnji del hrbta in bok za občutek dodatne stabilnosti.",
    },
    {
      icon: "leaf",
      title: "Prostor za gel vložek",
      text: "Notranji žep sprejme hladen ali topel gel vložek za dodatno lokalno udobje.",
    },
    {
      icon: "check",
      title: "Nastavljivi trakovi",
      text: "Ježek trakovi omogočajo natančno prilagoditev pritiska glede na dan in aktivnost.",
    },
    {
      icon: "star",
      title: "Diskreten pod oblačili",
      text: "Tanjši material omogoča nošenje pod hlačami ali krilom, ne da bi bil preveč opazen.",
    },
    {
      icon: "bolt",
      title: "Dihajoč material",
      text: "Prezračevan tekstil je zasnovan za daljše nošenje brez pretiranega potenja.",
    },
  ],
  materials: [
    {
      name: "Elastičen, dihajoč tekstil",
      specs: "Raztegljiv material z odprtinami za zračenje, primeren za daljše nošenje.",
    },
    {
      name: "Nastavljivi ježek trakovi",
      specs: "Dvojni ali trojni trakovi za natančno prilagoditev pritiska.",
    },
    {
      name: "Žep za gel vložek",
      specs: "Notranji žep, v katerega lahko vstavite hladen ali topel gel vložek (če je priložen).",
    },
    {
      name: "Ojačan šiv",
      specs: "Okrepljeni šivi za vzdržljivost pri vsakodnevni uporabi.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Prilagoditev pritiska",
      text: "Namestite pas okoli spodnjega dela hrbta in bokov ter nastavite pritisk, da je čvrst, a udoben.",
    },
    {
      period: "Prvi teden",
      title: "Uporaba pri opravilih",
      text: "Nosite ga pri vsakodnevnih opravilih, ki zahtevajo dlje časa stoje ali sedenja.",
    },
    {
      period: "2–4 tedne",
      title: "Prepoznavanje trenutkov",
      text: "Mnogi se naučijo, kdaj jim pas najbolj koristi – npr. pri dolgi vožnji ali fizičnem delu.",
    },
    {
      period: "1–2 meseca",
      title: "Del rutine",
      text: "Pas postane priročen del garderobe ob dnevih, ko pričakujete več telesne obremenitve.",
    },
  ],
  howTo: [
    {
      title: "Namestite pas",
      text: "Ovijte pas okoli spodnjega dela hrbta in bokov, tako da je sredina nad predelom nelagodja.",
    },
    {
      title: "Prilagodite pritisk",
      text: "Zategnite ježek trakove postopoma, dokler pritisk ni čvrst, a še vedno udoben.",
    },
    {
      title: "Vstavite vložek (neobvezno)",
      text: "Po želji vstavite hladen ali topel gel vložek v notranji žep za dodatno udobje.",
    },
    {
      title: "Nosite med aktivnostjo",
      text: "Nosite med hojo, stoje ali sedenjem in ga snemite, ko počivate leže.",
    },
  ],
  comparison: {
    maguLabel: "MAGU pas za išias",
    ordinaryLabel: "Navaden pas za hrbet",
    rows: [
      { label: "Žep za gel vložek", magu: true, ordinary: false },
      { label: "Večplastno nastavljanje pritiska", magu: true, ordinary: "Redko" },
      { label: "Dihajoč material", magu: true, ordinary: "Odvisno" },
      { label: "Diskreten pod oblačili", magu: true, ordinary: "Odvisno" },
      { label: "Ojačani šivi za vzdržljivost", magu: true, ordinary: "Redko" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Marko Š.",
      rating: 5,
      text: "Veliko stojim pri delu. Pas mi nudi dodatno oporo v spodnjem delu hrbta, posebej proti koncu izmene.",
    },
    {
      name: "Dragica H.",
      rating: 4,
      text: "Nastavljanje trakov je enostavno. Uporabljam ga pri daljših vožnjah z avtom, ko me bok najbolj obremenjuje.",
    },
    {
      name: "Peter G.",
      rating: 5,
      text: "Vstavil sem hladen gel vložek po vrtnarjenju – kombinacija pritiska in hladu je bila prijetna sprostitev.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 52.9,
    maguLabel: "Cena pasu za išias MAGU",
    note: "Vključuje nastavljiv kompresijski pas, žep za gel vložek in garancijo vračila.",
  },
  faq: [
    {
      question: "Ali je pas primeren za nošenje med vadbo?",
      answer:
        "Pas je zasnovan predvsem za vsakodnevne aktivnosti in lažje obremenitve. Pri intenzivni vadbi upoštevajte lastno udobje in po potrebi zmanjšajte pritisk.",
    },
    {
      question: "Ali je gel vložek priložen?",
      answer:
        "Preverite specifikacijo izdelka na strani – nekateri kompleti vključujejo gel vložek, pri drugih je žep zasnovan za dodatno, ločeno kupljen vložek.",
    },
    {
      question: "Kako naj nastavim pritisk pasu?",
      answer:
        "Pritisk naj bo čvrst, a udoben – ne sme oteževati dihanja ali povzročati mravljinčenja. Prilagajajte postopoma.",
    },
    {
      question: "Ali lahko pas nosim ves dan?",
      answer:
        "Priporočamo nošenje v intervalih, prilagojenih lastnemu udobju, z odmori. Pri vztrajni ali hudi bolečini se posvetujte z zdravnikom.",
    },
    notMedicineFaq("pas za išias"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("pas za išias"),
});

const wristBraceStory: MaguProductStoryContent = defineStory({
  displayName: "Opornica za zapestje MAGU",
  subtitle:
    "Stabilizacijska opornica za zapestje – za dodatno oporo pri vsakodnevnih obremenitvah ali po napornejšem dnevu.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Elastičen material z odstranljivo oporo",
    "Namestite in prilagodite trakove",
    "Za dodatno oporo zapestja čez dan",
    "Nastavljiv pritisk, univerzalna izvedba",
  ],
  benefits: [
    {
      icon: "shield",
      title: "Stabilizacija zapestja",
      text: "Odstranljiva opora (opornica) v notranjosti nudi dodatno stabilnost pri gibanju zapestja.",
    },
    {
      icon: "check",
      title: "Nastavljiv pritisk",
      text: "Ježek trakovi omogočajo natančno prilagoditev tesnosti glede na trenutne potrebe.",
    },
    {
      icon: "leaf",
      title: "Dihajoč material",
      text: "Prezračevan tekstil je zasnovan za nošenje tudi med tipkanjem ali lažjimi opravili.",
    },
    {
      icon: "star",
      title: "Univerzalna izvedba",
      text: "Prilagodljiva zasnova ustreza tako levemu kot desnemu zapestju.",
    },
  ],
  materials: [
    {
      name: "Elastičen neopren/tekstil",
      specs: "Raztegljiv, dihajoč material za udobno vsakodnevno nošenje.",
    },
    {
      name: "Odstranljiva opora",
      specs: "Toga vložna opora za dodatno stabilizacijo zapestja, ki jo je po potrebi mogoče odstraniti.",
    },
    {
      name: "Ježek trakovi",
      specs: "Nastavljivi trakovi za natančno prilagoditev pritiska.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Prilagoditev",
      text: "Namestite opornico in prilagodite trakove, da je tesna, a prsti ne otekajo.",
    },
    {
      period: "Prvi teden",
      title: "Uporaba pri opravilih",
      text: "Nosite jo med opravili, ki obremenjujejo zapestje – tipkanje, dvigovanje, šport.",
    },
    {
      period: "2–4 tedne",
      title: "Prepoznavanje trenutkov",
      text: "Naučite se, kdaj vam opornica najbolj koristi – morda predvsem med delovnim dnem.",
    },
    {
      period: "1–2 meseca",
      title: "Del rutine",
      text: "Opornica postane priročen pripomoček za dneve večje obremenitve zapestja.",
    },
  ],
  howTo: [
    {
      title: "Namestite opornico",
      text: "Nataknite jo na zapestje tako, da opora leži na dlančni strani.",
    },
    {
      title: "Prilagodite trakove",
      text: "Zategnite ježek trakove postopoma, dokler ni tesno, a udobno.",
    },
    {
      title: "Preverite gibljivost prstov",
      text: "Prsti naj ostanejo prosto gibljivi in brez mravljinčenja.",
    },
    {
      title: "Nosite po potrebi",
      text: "Nosite med aktivnostmi, ki obremenjujejo zapestje, in snemite med počitkom, če ni potrebna.",
    },
  ],
  comparison: {
    maguLabel: "MAGU opornica za zapestje",
    ordinaryLabel: "Navadna elastična opornica",
    rows: [
      { label: "Odstranljiva toga opora", magu: true, ordinary: false },
      { label: "Nastavljiv pritisk (ježek trakovi)", magu: true, ordinary: "Redko" },
      { label: "Dihajoč material", magu: true, ordinary: "Odvisno" },
      { label: "Primerna za levo in desno zapestje", magu: true, ordinary: "Odvisno" },
      { label: "Pralna", magu: true, ordinary: "Odvisno" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Nejc D.",
      rating: 5,
      text: "Po naporni vadbi v telovadnici mi opornica nudi dodatno oporo pri vsakodnevnih opravilih. Odstranljiva opora je odličen dodatek.",
    },
    {
      name: "Petra R.",
      rating: 4,
      text: "Uporabljam jo med delom za računalnikom, ko čutim, da je zapestje bolj obremenjeno. Dihajoč material je res prijeten.",
    },
    {
      name: "Miha K.",
      rating: 5,
      text: "Všeč mi je, da lahko togo oporo odstranim, če želim samo lažjo kompresijo. Zelo vsestransko.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 37.9,
    maguLabel: "Cena opornice za zapestje MAGU",
    note: "Vključuje opornico z odstranljivo oporo, nastavljive trakove in garancijo vračila.",
  },
  faq: [
    {
      question: "Ali opornica ustreza levemu in desnemu zapestju?",
      answer:
        "Da, zasnova je univerzalna in prilagodljiva za obe zapestji.",
    },
    {
      question: "Ali lahko togo oporo odstranim?",
      answer:
        "Da, notranja opora je odstranljiva, če želite le lažjo elastično kompresijo brez dodatne stabilizacije.",
    },
    {
      question: "Ali jo lahko nosim med spanjem?",
      answer:
        "Nekateri jo nosijo tudi ponoči za dodatno stabilnost, a priporočamo, da najprej preizkusite udobje čez dan. Pri občutku mravljinčenja jo snemite.",
    },
    {
      question: "Ali je opornica pralna?",
      answer:
        "Togo oporo pred pranjem odstranite; tekstilni del lahko operete ročno v mrzli vodi in posušite na zraku.",
    },
    notMedicineFaq("opornica za zapestje"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("opornica za zapestje"),
});

const ankleGelBraceStory: MaguProductStoryContent = defineStory({
  displayName: "Opornica za gleženj z gelom MAGU",
  subtitle:
    "Kompresijska opornica z gel vložkom za dodatno oporo in hlajenje gležnja.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Kompresijska pletenina z gel vložkom",
    "Navlecite in prilagodite trakove",
    "Za oporo in hlajenje gležnja",
    "Nedrseč rob, primerna za šport",
  ],
  benefits: [
    {
      icon: "shield",
      title: "Kompresijska podpora",
      text: "Elastična pletenina nudi enakomeren pritisk okoli gležnja za občutek dodatne stabilnosti.",
    },
    {
      icon: "leaf",
      title: "Vgrajen gel vložek",
      text: "Odstranljiv gel vložek lahko zamrznete za hladno terapijo po aktivnosti.",
    },
    {
      icon: "check",
      title: "Nastavljivi trakovi",
      text: "Dodatni trakovi omogočajo natančno prilagoditev tesnosti opornice.",
    },
    {
      icon: "star",
      title: "Nedrseča podloga",
      text: "Nedrseč silikonski trak na vrhu preprečuje zdrs opornice med gibanjem.",
    },
    {
      icon: "bolt",
      title: "Primerna za šport",
      text: "Nizek profil omogoča nošenje tudi v športnih copatih med rekreacijo.",
    },
  ],
  materials: [
    {
      name: "Elastična kompresijska pletenina",
      specs: "Dihajoč, raztegljiv material, ki se prilega obliki gležnja.",
    },
    {
      name: "Odstranljiv gel vložek",
      specs: "Gel vložek, primeren za zamrzovanje, vstavljen v notranji žep.",
    },
    {
      name: "Ježek trakovi",
      specs: "Dodatna nastavljiva trakova za natančno prilagoditev pritiska.",
    },
    {
      name: "Nedrseč silikonski rob",
      specs: "Silikonski trak na zgornjem robu preprečuje drsenje med hojo.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Prileganje",
      text: "Navlecite opornico na stopalo in gleženj ter prilagodite trakove za udoben pritisk.",
    },
    {
      period: "Prvi teden",
      title: "Uporaba po aktivnosti",
      text: "Vstavite ohlajen gel vložek po športu ali daljši hoji za občutek osvežitve.",
    },
    {
      period: "2–4 tedne",
      title: "Redna raba",
      text: "Mnogi jo nosijo preventivno pri športnih aktivnostih, ki bolj obremenijo gleženj.",
    },
    {
      period: "1–2 meseca",
      title: "Del športne rutine",
      text: "Opornica postane stalen del priprave na tek, pohod ali drugo rekreacijo.",
    },
  ],
  howTo: [
    {
      title: "Navlecite opornico",
      text: "Navlecite jo na stopalo, tako da je peta pravilno nameščena v ojačanem delu.",
    },
    {
      title: "Prilagodite trakove",
      text: "Zategnite dodatne trakove za želen pritisk okoli gležnja.",
    },
    {
      title: "Vstavite gel vložek",
      text: "Po želji vstavite predhodno ohlajen gel vložek v notranji žep.",
    },
    {
      title: "Uporabljajte med aktivnostjo",
      text: "Nosite med športom ali hojo in snemite, ko počivate.",
    },
  ],
  comparison: {
    maguLabel: "MAGU opornica za gleženj",
    ordinaryLabel: "Navadna elastična opornica",
    rows: [
      { label: "Vgrajen gel vložek", magu: true, ordinary: false },
      { label: "Nastavljivi dodatni trakovi", magu: true, ordinary: "Redko" },
      { label: "Nedrseč silikonski rob", magu: true, ordinary: "Redko" },
      { label: "Nizek profil za copate", magu: true, ordinary: "Odvisno" },
      { label: "Dihajoč material", magu: true, ordinary: "Odvisno" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Sabina F.",
      rating: 5,
      text: "Po teku vstavim ohlajen vložek in gleženj se hitreje počuti sproščeno. Opornica ne drsi med gibanjem.",
    },
    {
      name: "Domen R.",
      rating: 4,
      text: "Nosim jo pri nogometu za dodatno oporo gležnju. Gel vložek je prijeten dodatek po tekmi.",
    },
    {
      name: "Lucija N.",
      rating: 5,
      text: "Nizek profil mi omogoča, da jo nosim v športnih copatih, ne da bi bila preveč opazna.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 41.9,
    maguLabel: "Cena opornice za gleženj MAGU",
    note: "Vključuje kompresijsko opornico, odstranljiv gel vložek in garancijo vračila.",
  },
  faq: [
    {
      question: "Ali lahko gel vložek zamrznem ločeno?",
      answer:
        "Da, vložek lahko odstranite in zamrznete ločeno, nato ga vstavite nazaj v žep opornice pred uporabo.",
    },
    {
      question: "Katero velikost naj izberem?",
      answer:
        "Preverite tabelo velikosti na strani izdelka glede na obseg gležnja. Če velikost ne ustreza, izkoristite 14-dnevno vračilo.",
    },
    {
      question: "Ali jo lahko nosim v čevljih?",
      answer:
        "Da, nizek profil je zasnovan tako, da se prilega v večino športnih in vsakodnevnih čevljev.",
    },
    {
      question: "Kako naj opornico vzdržujem?",
      answer:
        "Gel vložek pred pranjem odstranite; tekstilni del operite ročno v mrzli vodi in posušite na zraku.",
    },
    notMedicineFaq("opornica za gleženj"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("opornica za gleženj"),
});

const kneeSupportStory: MaguProductStoryContent = defineStory({
  displayName: "Športni opornik za koleno MAGU",
  subtitle:
    "Kompresijski opornik za koleno z oporo za pogačico – za dodatno stabilnost pri športu in vsakodnevni aktivnosti.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Kompresijska pletenina z obročem",
    "Navlecite in preverite prileganje",
    "Za stabilnost pri športu in hoji",
    "Nedrseč rob, enostavno oblačenje",
  ],
  benefits: [
    {
      icon: "shield",
      title: "Obroč za pogačico",
      text: "Silikonski obroč okoli pogačice naj bi pripomogel k boljši stabilnosti kolena med gibanjem.",
    },
    {
      icon: "bolt",
      title: "Dihajoča pletenina",
      text: "Prezračevan material je zasnovan za uporabo med športom, brez pretiranega potenja.",
    },
    {
      icon: "check",
      title: "Nedrseč rob",
      text: "Silikonski trak na robovih preprečuje drsenje opornika med tekom ali vadbo.",
    },
    {
      icon: "leaf",
      title: "Enostavno oblačenje",
      text: "Elastična, brezšivna zasnova omogoča hitro nameščanje brez zapenjanja.",
    },
    {
      icon: "star",
      title: "Vsestranska uporaba",
      text: "Primeren za tek, kolesarjenje, nogomet ali vsakodnevno rekreacijo.",
    },
  ],
  materials: [
    {
      name: "Elastična kompresijska pletenina",
      specs: "Raztegljiv, dihajoč material z dobrim prileganjem.",
    },
    {
      name: "Silikonski obroč za pogačico",
      specs: "Mehak silikonski obroč, oblikovan okoli kolenskega sklepa.",
    },
    {
      name: "Nedrseč silikonski rob",
      specs: "Silikonski trakovi na zgornjem in spodnjem robu za stabilno prileganje.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Izbira velikosti",
      text: "Izberite velikost glede na obseg kolena in preverite, da opornik ne oteži gibanja.",
    },
    {
      period: "Prvi teden",
      title: "Uporaba pri vadbi",
      text: "Nosite ga med tekom, kolesarjenjem ali drugo aktivnostjo, ki obremenjuje koleno.",
    },
    {
      period: "2–4 tedne",
      title: "Prepoznavanje koristi",
      text: "Mnogi opazijo večji občutek stabilnosti pri daljših treningih ali tekmah.",
    },
    {
      period: "1–2 meseca",
      title: "Stalen del opreme",
      text: "Opornik postane stalen del športne opreme za aktivnosti, ki obremenijo kolena.",
    },
  ],
  howTo: [
    {
      title: "Navlecite opornik",
      text: "Navlecite ga na nogo tako, da je silikonski obroč poravnan s pogačico.",
    },
    {
      title: "Preverite prileganje",
      text: "Prepričajte se, da je tesno, a ne oteži krvnega obtoka ali gibanja.",
    },
    {
      title: "Ogrejte se pred aktivnostjo",
      text: "Pred intenzivnejšo vadbo naredite kratko ogrevanje za pripravo sklepa.",
    },
    {
      title: "Snemite po aktivnosti",
      text: "Po vadbi opornik snemite in ga po potrebi operite.",
    },
  ],
  comparison: {
    maguLabel: "MAGU opornik za koleno",
    ordinaryLabel: "Navaden elastičen opornik",
    rows: [
      { label: "Silikonski obroč za pogačico", magu: true, ordinary: "Redko" },
      { label: "Nedrseč silikonski rob", magu: true, ordinary: "Redko" },
      { label: "Dihajoča pletenina", magu: true, ordinary: "Odvisno" },
      { label: "Brezšivna hitra namestitev", magu: true, ordinary: "Odvisno" },
      { label: "Primeren za več športov", magu: true, ordinary: true },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Uroš L.",
      rating: 5,
      text: "Tečem že leta, koleno mi občasno zagode pri daljših progah. S tem opornikom se počutim bolj stabilnega.",
    },
    {
      name: "Nina S.",
      rating: 4,
      text: "Uporabljam ga pri kolesarjenju po hribih. Ne drsi navzdol, kar mi je bila prej stalna težava pri drugih opornikih.",
    },
    {
      name: "Matevž K.",
      rating: 5,
      text: "Igram rekreativni nogomet – po tekmah čutim manj utrujenosti v kolenu. Priporočam za rekreativce.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 44.9,
    maguLabel: "Cena opornika za koleno MAGU",
    note: "Vključuje kompresijski opornik s silikonskim obročem in garancijo vračila.",
  },
  faq: [
    {
      question: "Katero velikost naj izberem?",
      answer:
        "Izmerite obseg kolena približno 10 cm nad pogačico in preverite tabelo velikosti na strani izdelka.",
    },
    {
      question: "Ali je primeren za tek na daljše razdalje?",
      answer:
        "Da, dihajoč material in nedrseč rob sta zasnovana tudi za daljše aktivnosti, kot je tek.",
    },
    {
      question: "Ali ustreza levi in desni nogi?",
      answer:
        "Da, opornik je univerzalne zasnove in ustreza obema nogama.",
    },
    {
      question: "Kako naj ga vzdržujem?",
      answer:
        "Perite ročno v mrzli vodi in posušite na zraku, brez sušilnega stroja, da ohranite elastičnost.",
    },
    notMedicineFaq("opornik za koleno"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("opornik za koleno"),
});

const footMassagerStory: MaguProductStoryContent = defineStory({
  displayName: "3D tiskan masažer za stopala MAGU",
  subtitle:
    "Ročni valjčni masažer z akupresurnimi točkami za sprostitev stopal po dolgem dnevu na nogah.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "3D tiskan valjček z reliefnimi točkami",
    "Postavite na tla in kotalite stopalo",
    "Za sprostitev stopal po dnevu",
    "Brez baterij, kompaktna oblika",
  ],
  benefits: [
    {
      icon: "leaf",
      title: "Brez baterij",
      text: "Deluje na osnovi lastne teže in pritiska – ni polnjenja, vedno pripravljen za uporabo.",
    },
    {
      icon: "bolt",
      title: "Akupresurne točke",
      text: "Teksturirana površina naj bi pripomogla k lokalnemu pritisku na refleksne točke stopala.",
    },
    {
      icon: "check",
      title: "Kompakten",
      text: "Majhen in lahek – primeren za uporabo pod pisarniško mizo ali pred televizorjem.",
    },
    {
      icon: "shield",
      title: "Trpežen material",
      text: "3D tiskan iz vzdržljivega materiala, zasnovanega za dolgotrajno vsakodnevno uporabo.",
    },
    {
      icon: "star",
      title: "Ugodna cena",
      text: "Dostopen pripomoček za redno lastno nego stopal brez stroškov obiskov.",
    },
  ],
  materials: [
    {
      name: "3D tiskan trpežen material",
      specs: "Vzdržljiva plastika, natisnjena v obliki valjčka z reliefnimi točkami.",
    },
    {
      name: "Teksturirana površina",
      specs: "Izbočene točke, razporejene za pokrivanje različnih predelov podplata.",
    },
    {
      name: "Ergonomska osnova",
      specs: "Oblika, prilagojena za stabilno uporabo na tleh ali v rokah.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Nežen pritisk",
      text: "Postavite bos stopalo na masažer in začnite z rahlim pritiskom, da se noga navadi.",
    },
    {
      period: "Prvi teden",
      title: "Večerna rutina",
      text: "Uporabite ga zvečer po dolgem dnevu stoje ali hoje, po 5–10 minut na stopalo.",
    },
    {
      period: "2–4 tedne",
      title: "Redna raba",
      text: "Mnogi ga uporabljajo med gledanjem televizije ali delom za mizo, brez dodatnega časa v urniku.",
    },
    {
      period: "1–2 meseca",
      title: "Del lastne nege",
      text: "Masažer postane preprost, ponovljiv del vsakodnevne rutine sproščanja stopal.",
    },
  ],
  howTo: [
    {
      title: "Postavite masažer na tla",
      text: "Postavite ga na stabilno, ravno podlago.",
    },
    {
      title: "Namestite stopalo",
      text: "Postavite bos ali v tanki nogavici stopalo na teksturirano površino.",
    },
    {
      title: "Kotalite z nadzorovanim pritiskom",
      text: "Rahlo kotalite stopalo naprej in nazaj, prilagajajte pritisk lastni teži.",
    },
    {
      title: "Zamenjajte nogo",
      text: "Po 5–10 minutah zamenjajte nogo in ponovite postopek.",
    },
  ],
  comparison: {
    maguLabel: "MAGU masažer za stopala",
    ordinaryLabel: "Navaden valjček za stopala",
    rows: [
      { label: "Akupresurne točke", magu: true, ordinary: "Redko" },
      { label: "Brez baterij", magu: true, ordinary: true },
      { label: "Trpežen 3D tiskan material", magu: true, ordinary: "Redko" },
      { label: "Kompakten za shranjevanje", magu: true, ordinary: "Odvisno" },
      { label: "Dostopna cena", magu: true, ordinary: "Odvisno" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Alenka V.",
      rating: 5,
      text: "Delam v trgovini, cel dan sem na nogah. Zvečer si vzamem 10 minut z masažerjem pred televizorjem – prava sprostitev.",
    },
    {
      name: "Boris P.",
      rating: 4,
      text: "Enostaven pripomoček, a učinkovit. Uporabljam ga tudi za dlani, ko me roke bolj obremenjujejo.",
    },
    {
      name: "Katarina J.",
      rating: 5,
      text: "Majhen je in ga imam pod mizo v pisarni – med sestanki po telefonu si masiram stopala.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 48.9,
    maguLabel: "Cena masažerja za stopala MAGU",
    note: "Vključuje trpežen 3D tiskan masažer za stopala in garancijo vračila.",
  },
  faq: [
    {
      question: "Koliko pritiska naj uporabim?",
      answer:
        "Začnite z rahlim pritiskom in ga postopoma povečujte glede na lastno udobje – ne sme biti boleče.",
    },
    {
      question: "Ali je primeren tudi za dlani?",
      answer:
        "Da, mnogi ga uporabljajo tudi za nežno masažo dlani, ne le stopal.",
    },
    {
      question: "Ali je primeren za občutljiva stopala?",
      answer:
        "Pri občutljivih stopalih priporočamo krajšo uporabo z manj pritiska in nogavice kot blažilno plast med kožo in površino.",
    },
    {
      question: "Kako ga očistim?",
      answer:
        "Obrišite ga z vlažno krpo in blagim čistilom; ne potapljajte v vodo.",
    },
    notMedicineFaq("masažer za stopala"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("masažer za stopala"),
});

const archSupportStory: MaguProductStoryContent = defineStory({
  displayName: "Podpora za lok stopala MAGU",
  subtitle:
    "Oblikovan vložek, ki nudi oporo loku stopala za bolj udobno stojo in hojo skozi dan.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Vložek z oporo za lok stopala",
    "Vstavite v čevelj namesto vložka",
    "Za udobnejšo stojo in hojo",
    "Prilega se večini čevljev",
  ],
  benefits: [
    {
      icon: "shield",
      title: "Opora loku stopala",
      text: "Oblikovan lok naj bi pripomogel k bolj enakomerni razporeditvi teže med stojo in hojo.",
    },
    {
      icon: "leaf",
      title: "Blaženje udarcev",
      text: "Blažilni sloj lahko pripomore k občutku manjše obremenitve pri hoji po trdih tleh.",
    },
    {
      icon: "check",
      title: "Prilega se večini čevljev",
      text: "Tanka zasnova omogoča vstavitev v športne, delovne ali vsakdanje čevlje.",
    },
    {
      icon: "star",
      title: "Dihajoč material",
      text: "Zgornji sloj je zasnovan tako, da omogoča prezračevanje stopala med dnevom.",
    },
  ],
  materials: [
    {
      name: "Blažilno EVA/gel jedro",
      specs: "Prožno jedro, ki blaži pritisk pri vsakem koraku.",
    },
    {
      name: "Dihajoč zgornji sloj",
      specs: "Tekstilni sloj, ki omogoča prezračevanje in zmanjšuje potenje stopala.",
    },
    {
      name: "Nedrseča spodnja stran",
      specs: "Struktura spodnje strani preprečuje premikanje vložka znotraj čevlja.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Vstavitev",
      text: "Vstavite vložek v čevelj namesto originalnega, po potrebi ga prilagodite/obrežite po robu.",
    },
    {
      period: "Prvi teden",
      title: "Navajanje",
      text: "Prve dni nosite krajši čas, da se stopalo navadi na novo oporo loka.",
    },
    {
      period: "2–4 tedne",
      title: "Podaljšana uporaba",
      text: "Postopoma podaljšujte čas nošenja na cel delovni dan ali daljšo hojo.",
    },
    {
      period: "1–2 meseca",
      title: "Redna opora",
      text: "Vložek postane stalen del najpogosteje nošenih čevljev.",
    },
  ],
  howTo: [
    {
      title: "Odstranite originalni vložek",
      text: "Če je mogoče, odstranite originalni vložek iz čevlja za več prostora.",
    },
    {
      title: "Vstavite podporo",
      text: "Vstavite vložek za lok stopala tako, da se oblikovani del prilega loku.",
    },
    {
      title: "Preverite prileganje",
      text: "Preverite, da vložek ne moti prstov ali povzroča pritiska na pete.",
    },
    {
      title: "Nosite postopoma",
      text: "Sprva nosite krajši čas na dan in postopoma podaljšujte, da se stopalo navadi.",
    },
  ],
  comparison: {
    maguLabel: "MAGU podpora za lok stopala",
    ordinaryLabel: "Navaden vložek za čevlje",
    rows: [
      { label: "Oblikovana opora loku stopala", magu: true, ordinary: "Redko" },
      { label: "Blažilno jedro", magu: true, ordinary: "Odvisno" },
      { label: "Dihajoč zgornji sloj", magu: true, ordinary: "Odvisno" },
      { label: "Nedrseča spodnja stran", magu: true, ordinary: "Redko" },
      { label: "Primerna za večino čevljev", magu: true, ordinary: true },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Zdenka M.",
      rating: 5,
      text: "Delam kot natakarica, cel dan sem na nogah. Po vstavitvi vložkov mi je hoja proti koncu izmene bolj udobna.",
    },
    {
      name: "Tadej B.",
      rating: 4,
      text: "Uporabljam jih v delovnih čevljih. Prvi teden sem jih nosil le dopoldan, zdaj jih imam cel dan.",
    },
    {
      name: "Irena K.",
      rating: 5,
      text: "Imam ploska stopala in stalno iščem boljšo oporo. Ti vložki so mi prijetno presenečenje – tanki, a učinkoviti.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 36.9,
    maguLabel: "Cena podpore za lok stopala MAGU",
    note: "Vključuje par vložkov z oblikovano oporo loka in garancijo vračila.",
  },
  faq: [
    {
      question: "V katere čevlje jih lahko vstavim?",
      answer:
        "Tanka zasnova omogoča vstavitev v večino športnih, delovnih in vsakdanjih čevljev z odstranljivim originalnim vložkom.",
    },
    {
      question: "Ali jih je treba prirezati na mero?",
      answer:
        "Nekateri modeli imajo označene črte za obrezovanje po velikosti čevlja – preverite navodila na embalaži.",
    },
    {
      question: "Kako dolgo traja navajanje?",
      answer:
        "Priporočamo postopno uvajanje – prvih nekaj dni krajši čas, nato postopoma podaljšujte na cel dan.",
    },
    {
      question: "Ali so primerni za ravna stopala?",
      answer:
        "Oblikovana opora loka je namenjena prav dodatni podpori pri ravnih ali nižjih stopalnih lokih, a učinek je individualen.",
    },
    notMedicineFaq("podpora za lok stopala"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("podpora za lok stopala"),
});

const woodenFingerMassagerStory: MaguProductStoryContent = defineStory({
  displayName: "Lesen prstni masažer MAGU",
  subtitle:
    "Majhen leseni pripomoček za nežno masažo prstov in dlani – priročen spremljevalec za pisarno ali dom.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Poliran les z oblikovanimi utori",
    "Drsite počasi po prstih in dlani",
    "Za nežno masažo prstov in dlani",
    "Žepna velikost, brez elektrike",
  ],
  benefits: [
    {
      icon: "leaf",
      title: "Naraven material",
      text: "Izdelan iz naravnega lesa, prijeten na otip in brez umetnih materialov ob koži.",
    },
    {
      icon: "heart",
      title: "Nežna masaža prstov",
      text: "Oblikovani utori sledijo obliki prstov za nežno drsenje in pritisk.",
    },
    {
      icon: "check",
      title: "Žepna velikost",
      text: "Dovolj majhen, da ga vzamete s seboj v torbi ali imate v predalu pisalne mize.",
    },
    {
      icon: "star",
      title: "Brez elektrike",
      text: "Preprost, mehanski pripomoček – brez baterij, kadar koli pripravljen za uporabo.",
    },
    {
      icon: "bolt",
      title: "Trenutek za sebe",
      text: "Kratek, umirjujoč ritual za roke med odmorom pri delu ali sproščanjem doma.",
    },
  ],
  materials: [
    {
      name: "Naraven les",
      specs: "Gladko obdelan, poliran les, prijeten na otip.",
    },
    {
      name: "Oblikovani utori",
      specs: "Zaobljeni utori, prilagojeni obliki prstov za udobno drsenje.",
    },
    {
      name: "Kompaktna oblika",
      specs: "Majhna, ergonomska oblika za enostavno uporabo z eno roko.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Spoznavanje pritiska",
      text: "Preizkusite rahel pritisk, da ugotovite, kaj vam je najbolj prijetno.",
    },
    {
      period: "Prvi teden",
      title: "Kratki odmori",
      text: "Uporabite ga med odmori pri delu za roke, ki so bile obremenjene s tipkanjem ali ročnim delom.",
    },
    {
      period: "2–4 tedne",
      title: "Redna navada",
      text: "Masažer postane priročen spremljevalec za trenutke, ko roke potrebujejo kratek premor.",
    },
    {
      period: "1–2 meseca",
      title: "Del rutine",
      text: "Uporaba postane samodejna – med telefonskim klicem, gledanjem televizije ali med odmori.",
    },
  ],
  howTo: [
    {
      title: "Vzemite masažer v roko",
      text: "Primite ga tako, da lahko z drugo roko drsite prste po utorih.",
    },
    {
      title: "Drsite počasi",
      text: "Vsak prst počasi povlecite skozi ustrezen utor, od korena do konice.",
    },
    {
      title: "Prilagodite pritisk",
      text: "Uporabite blag do zmeren pritisk, glede na lastno udobje.",
    },
    {
      title: "Ponovite na obeh rokah",
      text: "Namenite nekaj minut vsaki roki za enakomerno sprostitev.",
    },
  ],
  comparison: {
    maguLabel: "MAGU lesen masažer",
    ordinaryLabel: "Navaden plastičen pripomoček",
    rows: [
      { label: "Naraven, topel material", magu: true, ordinary: false },
      { label: "Oblikovani utori za prste", magu: true, ordinary: "Redko" },
      { label: "Žepna velikost", magu: true, ordinary: "Odvisno" },
      { label: "Brez baterij", magu: true, ordinary: true },
      { label: "Prijeten na otip", magu: true, ordinary: "Odvisno" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Metka S.",
      rating: 5,
      text: "Rada pletem, roke mi včasih otrdijo. Ta majhen leseni pripomoček je postal del mojega večernega premora.",
    },
    {
      name: "Franc T.",
      rating: 4,
      text: "Imam ga na pisalni mizi. Med telefonskimi klici si masiram prste – preprosto, a res sproščujoče.",
    },
    {
      name: "Vida O.",
      rating: 5,
      text: "Podarila sem ga babici, ki ima občutljive prste. Uporablja ga nežno vsak dan in je zelo zadovoljna.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 35.9,
    maguLabel: "Cena lesenega masažerja MAGU",
    note: "Vključuje ročno izdelan leseni masažer za prste in garancijo vračila.",
  },
  faq: [
    {
      question: "Kako naj skrbim za les?",
      answer:
        "Les obrišite s suho ali rahlo vlažno krpo. Izogibajte se namakanju v vodi ali izpostavljanju neposredni sončni svetlobi dlje časa.",
    },
    {
      question: "Ali je primeren za občutljive ali otekle sklepe prstov?",
      answer:
        "Namenjen je nežni, blagi masaži. Pri občutljivih sklepih uporabljajte zelo rahel pritisk in prisluhnite lastnemu telesu.",
    },
    {
      question: "Kako pogosto ga lahko uporabljam?",
      answer:
        "Uporabljate ga lahko po potrebi, tudi večkrat dnevno – po nekaj minut na roko.",
    },
    {
      question: "Ali je primeren tudi za dlani?",
      answer:
        "Osnovno je zasnovan za prste, a ga mnogi uporabljajo tudi za nežno drsenje po dlani.",
    },
    notMedicineFaq("prstni masažer"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("prstni masažer"),
});

const triggerPointToolStory: MaguProductStoryContent = defineStory({
  displayName: "Orodje za sprožilne točke MAGU",
  subtitle:
    "Ergonomsko oblikovano orodje za samostojno pritiskanje na napete točke v mišicah hrbta, ramen in vratu.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Zaobljeni vrhovi in ergonomski ročaj",
    "Pritisnite na napeto točko in zadržite",
    "Za hrbet, ramena in vrat",
    "Brez baterij, trpežna izdelava",
  ],
  benefits: [
    {
      icon: "shield",
      title: "Doseže težko dostopna mesta",
      text: "Ukrivljena oblika omogoča pritisk na predele hrbta in ramen, ki jih s prsti težko dosežete sami.",
    },
    {
      icon: "bolt",
      title: "Ciljana uporaba",
      text: "Različno oblikovani vrhovi omogočajo natančnejši pritisk na specifično napet predel.",
    },
    {
      icon: "leaf",
      title: "Brez baterij",
      text: "Mehansko orodje, ki ne potrebuje polnjenja in je vedno pripravljeno na uporabo.",
    },
    {
      icon: "check",
      title: "Trpežna izdelava",
      text: "Zasnovano za dolgotrajno vsakodnevno uporabo brez izgube oblike ali trdnosti.",
    },
    {
      icon: "star",
      title: "Dopolnilo k raztezanju",
      text: "Odlično se poda k rednemu raztezanju ali vadbi za sprostitev mišic po treningu.",
    },
  ],
  materials: [
    {
      name: "Trden les/kompozit",
      specs: "Vzdržljiv material, obdelan za gladko površino brez ostrih robov.",
    },
    {
      name: "Zaobljeni pritiskovni vrhovi",
      specs: "Različno veliki zaobljeni vrhovi za prilagoditev pritiska glede na predel telesa.",
    },
    {
      name: "Ergonomski ročaj",
      specs: "Oblika ročaja omogoča boljši vzvod in nadzor nad pritiskom.",
    },
  ],
  timeline: [
    {
      period: "Prva uporaba",
      title: "Iskanje napetih točk",
      text: "Počasi raziščite predel ramen ali hrbta, da poiščete najbolj napete točke.",
    },
    {
      period: "Prvi teden",
      title: "Kratka uporaba",
      text: "Uporabljajte 1–2 minuti na točko, z odmori med predeli.",
    },
    {
      period: "2–4 tedne",
      title: "Vključitev v rutino",
      text: "Orodje postane del rutine po treningu ali ob koncu delovnega dneva.",
    },
    {
      period: "1–2 meseca",
      title: "Samostojna sprostitev",
      text: "Mnogi razvijejo občutek, katere točke redno potrebujejo pozornost, in orodje uporabljajo ciljano.",
    },
  ],
  howTo: [
    {
      title: "Poiščite napeto točko",
      text: "S prsti nežno poiščite predel, ki se zdi bolj napet ali občutljiv.",
    },
    {
      title: "Namestite orodje",
      text: "Postavite ustrezen zaobljen vrh orodja na najdeno točko.",
    },
    {
      title: "Pritisnite in zadržite",
      text: "Nežno pritisnite in zadržite pritisk 20–30 sekund, ob mirnem dihanju.",
    },
    {
      title: "Sprostite in ponovite",
      text: "Sprostite pritisk in po potrebi ponovite na drugih napetih točkah.",
    },
  ],
  comparison: {
    maguLabel: "MAGU orodje za sprožilne točke",
    ordinaryLabel: "Brez pripomočka (samo prsti/partner)",
    rows: [
      { label: "Doseže hrbet in ramena samostojno", magu: true, ordinary: false },
      { label: "Različni pritiskovni vrhovi", magu: true, ordinary: false },
      { label: "Brez baterij", magu: true, ordinary: true },
      { label: "Trpežna izdelava", magu: true, ordinary: "Ni relevantno" },
      { label: "Ni potreben partner za pomoč", magu: true, ordinary: false },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Sašo K.",
      rating: 5,
      text: "Po treningu v telovadnici mi to orodje pomaga doseči predele med lopaticami, ki jih sam nikoli nisem mogel dobro pomasirati.",
    },
    {
      name: "Bojana R.",
      rating: 4,
      text: "Uporabljam ga zvečer pred spanjem na ramenih. Rabi se malo časa, da najdeš pravi kot, ampak potem res deluje.",
    },
    {
      name: "Žiga M.",
      rating: 5,
      text: "Kot rekreativni kolesar imam pogosto napete rame. Orodje mi omogoča kratko samomasažo tudi brez partnerja.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 38.9,
    maguLabel: "Cena orodja za sprožilne točke MAGU",
    note: "Vključuje trpežno orodje za samomasažo in garancijo vračila.",
  },
  faq: [
    {
      question: "Koliko pritiska je varno uporabiti?",
      answer:
        "Začnite z blagim pritiskom in ga postopoma povečujte. Pritisk naj bo intenziven, a ne boleč – če čutite ostro bolečino, prenehajte.",
    },
    {
      question: "Kako pogosto ga lahko uporabljam?",
      answer:
        "Orodje lahko uporabljate dnevno, po potrebi, vendar priporočamo odmore med sejami na istem predelu.",
    },
    {
      question: "Ali je primerno za začetnike?",
      answer:
        "Da, a priporočamo, da začnete previdno in si po potrebi pomagate z ogledom kratkih navodil za pravilno tehniko uporabe.",
    },
    {
      question: "Kako naj orodje čistim?",
      answer:
        "Obrišite ga z rahlo vlažno krpo; izogibajte se namakanju v vodi, če je izdelano iz lesa.",
    },
    notMedicineFaq("orodje za sprožilne točke"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("orodje za sprožilne točke"),
});

const fidgetRingsStory: MaguProductStoryContent = defineStory({
  displayName: "Set vrtljivih prstanov MAGU",
  subtitle:
    "Komplet vrtljivih prstanov za mirnejše roke in bolj osredotočen um v trenutkih nemira ali stresa.",
  socialProofLabel: "2000+ zadovoljnih strank",
  highlights: [
    "Nerjaveče jeklo, vrtljiv zunanji obroč",
    "Nataknite prstan in ga zavrtite",
    "Za trenutke nemira, diskreten nakit",
    "Set več velikosti, hipoalergeno jeklo",
  ],
  benefits: [
    {
      icon: "leaf",
      title: "Umirjajoč gib",
      text: "Vrtenje zunanjega obroča lahko pripomore k občutku umirjenosti v stresnih ali nemirnih trenutkih.",
    },
    {
      icon: "star",
      title: "Diskreten nakit",
      text: "Videti je kot navaden prstan, zato ga lahko nosite kadarkoli, ne da bi izstopal.",
    },
    {
      icon: "check",
      title: "Set različnih velikosti",
      text: "V kompletu je več prstanov, da najdete popolno prileganje za svoj prst.",
    },
    {
      icon: "shield",
      title: "Hipoalergena izdelava",
      text: "Izdelano iz nerjavečega jekla, primernega tudi za občutljivo kožo.",
    },
    {
      icon: "bolt",
      title: "Nadomestna navada",
      text: "Mnogi ga uporabljajo kot alternativo grizenju nohtov ali drugim nemirnim navadam rok.",
    },
  ],
  materials: [
    {
      name: "Nerjaveče jeklo",
      specs: "Trpežno, hipoalergeno jeklo z gladko poliranim finišem.",
    },
    {
      name: "Vrtljiv zunanji obroč",
      specs: "Gladko tekoč mehanizem vrtenja okoli notranjega obroča.",
    },
    {
      name: "Set različnih velikosti",
      specs: "Komplet vsebuje več velikosti in/ali stilov prstanov za izbiro.",
    },
  ],
  timeline: [
    {
      period: "Prvi dan",
      title: "Iskanje prileganja",
      text: "Preizkusite prstane iz seta, da najdete tistega, ki se najbolje prilega prstu.",
    },
    {
      period: "Prvi teden",
      title: "Prve navade",
      text: "Posežete po prstanu v trenutkih čakanja, sestankov ali nemira.",
    },
    {
      period: "2–4 tedne",
      title: "Zamenjava navade",
      text: "Vrtenje prstana lahko postane samodejen nadomestek za druge nemirne gibe rok.",
    },
    {
      period: "1–2 meseca",
      title: "Vsakodnevni dodatek",
      text: "Prstan postane del vsakodnevnega videza – nakit, ki obenem nudi umirjajoč gib.",
    },
  ],
  howTo: [
    {
      title: "Izberite pravo velikost",
      text: "Iz seta izberite prstan, ki se udobno prilega izbranemu prstu.",
    },
    {
      title: "Nataknite prstan",
      text: "Nataknite ga na prst po izbiri – kazalec, sredinec ali palec.",
    },
    {
      title: "Vrtite z mislijo",
      text: "Z blazinico palca nežno vrtite zunanji obroč, kadar začutite nemir ali stres.",
    },
    {
      title: "Zamenjujte prstane",
      text: "Izmenjujte prstane iz seta glede na razpoloženje ali oblačila.",
    },
  ],
  comparison: {
    maguLabel: "MAGU set vrtljivih prstanov",
    ordinaryLabel: "Navaden nakit",
    rows: [
      { label: "Vrtljiv mehanizem za sprostitev", magu: true, ordinary: false },
      { label: "Set več velikosti/stilov", magu: true, ordinary: false },
      { label: "Hipoalergeno nerjaveče jeklo", magu: true, ordinary: "Odvisno" },
      { label: "Diskreten videz nakita", magu: true, ordinary: true },
      { label: "Brez baterij", magu: true, ordinary: true },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Eva P.",
      rating: 5,
      text: "Študij na faksu mi je bil poln stresa – prstan vrtim med predavanji namesto grizenja nohtov. Res pomaga pri osredotočenosti.",
    },
    {
      name: "Matej D.",
      rating: 5,
      text: "Na sestankih ga vrtim pod mizo namesto tapkanja s svinčnikom. Nihče ne opazi, da gre za pripomoček za nemirne prste.",
    },
    {
      name: "Sara R.",
      rating: 4,
      text: "V setu je bilo dovolj velikosti, da sem našla popolno prileganje. Kakovost jekla je boljša, kot sem pričakovala za ceno.",
    },
  ],
  value: {
    componentsLabel: "Če bi kupili podobne komponente posebej",
    componentsPrice: 35.9,
    maguLabel: "Cena seta vrtljivih prstanov MAGU",
    note: "Vključuje komplet prstanov različnih velikosti iz nerjavečega jekla in garancijo vračila.",
  },
  faq: [
    {
      question: "Koliko prstanov je v setu?",
      answer:
        "Preverite točno število in velikosti na strani izdelka – set je zasnovan tako, da omogoča izbiro najboljšega prileganja.",
    },
    {
      question: "Ali je primerno za občutljivo kožo?",
      answer:
        "Nerjaveče jeklo je na splošno dobro prenašano tudi pri občutljivi koži, a individualna občutljivost se lahko razlikuje.",
    },
    {
      question: "Ali jih lahko nosim pod tušem?",
      answer:
        "Nerjaveče jeklo prenese občasen stik z vodo, a priporočamo, da jih pred daljšim namakanjem (kopanje, plavanje) snamete, da ohranite sijaj.",
    },
    {
      question: "Ali je primerno za otroke?",
      answer:
        "Namenjeno je predvsem najstnikom in odraslim. Pri manjših otrocih upoštevajte tveganje, povezano z majhnimi predmeti.",
    },
    notMedicineFaq("set vrtljivih prstanov"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("set vrtljivih prstanov"),
});

/** Map of product slugs → MAGU story content. Includes known WC/canonical slug aliases. */
export const maguStories: Record<string, MaguProductStoryContent> = {
  "terapevtska-zapestnica-z-energijo": braceletStory,
  "terapevtska-zapestnica-magu": braceletStory,
  "bakrena-magnetna-zapestnica-magu": copperBraceletStory,
  "hematit-zapestnica-magu": hematiteBraceletStory,
  "hematit-zapestnica": hematiteBraceletStory,
  "gel-kapa-za-migreno": gelCapStory,
  "super-gel-kapa-za-migreno": gelCapStory,
  "sencilna-maska-za-oci-z-gel-obkladkom-magu": eyeMaskStory,
  "univerzalen-ledeni-obkladek-magu": icePackStory,
  "magnetni-pas-za-vrat": neckMagnetBeltStory,
  "eva-masazna-blazina-za-vrat-magu": evaNeckPillowStory,
  "masazer-za-vrat-in-hrbet-magu": neckBackMassagerStory,
  "3d-tiskan-raztezalnik-za-vrat-in-hrbet-magu": stretcherStory,
  "pas-za-drzo-z-vibracijo-magu": postureBeltStory,
  "pas-za-isias-magu": sciaticaBeltStory,
  "opornica-za-zapestje-magu": wristBraceStory,
  "opornica-za-glezenj-z-gelom-magu": ankleGelBraceStory,
  "sportni-opornik-za-koleno-magu": kneeSupportStory,
  "3d-tiskan-masazer-za-stopala-magu": footMassagerStory,
  "podpora-za-lok-stopala-magu": archSupportStory,
  "lesen-prstni-masazer-magu": woodenFingerMassagerStory,
  "orodje-za-sprozilne-tocke-magu": triggerPointToolStory,
  "set-fidget-prstanov-magu": fidgetRingsStory,
};
