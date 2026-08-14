import {
  defineStory,
  guaranteeFor,
  notMedicineFaq,
  sharedShippingFaq,
  type MaguProductStoryContent,
} from "./types";

/**
 * Hematit zapestnica MAGU — distinct from steel & copper bracelet stories.
 * Focus: natural stone, everyday elegance, desk/wrist comfort — not medical claims.
 */
export const hematiteBraceletStory: MaguProductStoryContent = defineStory({
  displayName: "Hematit zapestnica MAGU",
  subtitle:
    "Naraven hematit, tradicionalno povezan z občutkom stabilnosti in ravnotežja – v magnetni izvedbi, na isti osnovi kot naša najbolj priljubljena zapestnica, le v naravnem kamnu.",
  socialProofLabel: "Naraven kamen · magnetna izvedba",
  benefits: [
    {
      icon: "star",
      title: "Občutek stabilnosti",
      text: "V tradiciji nošenja kamnov velja hematit za enega od t. i. »grounding« kamnov – povezan z občutkom zasidranosti in prisotnosti v telesu.",
    },
    {
      icon: "heart",
      title: "Umirjenost v vsakdanu",
      text: "Mnogi ga nosijo za splošen občutek ravnotežja čez dan – diskretno, brez ceremonije in brez pretiranih obljub.",
    },
    {
      icon: "bolt",
      title: "Magnetna izvedba",
      text: "Pogosto v magnetni izvedbi – enaka osnova kot naša najbolj priljubljena terapevtska zapestnica, le v naravnem kamnu. Lokalni občutek opore, ne zdravljenje.",
    },
    {
      icon: "leaf",
      title: "Naraven hematit",
      text: "Gladko brušen kamen z značilno težo in temnim sijajem – drugačen občutek kot jeklo ali baker.",
    },
    {
      icon: "check",
      title: "Za tipkanje, vožnjo, pisarno",
      text: "Ostane na mestu, ne štrli v manšeto. Zjutraj jo nataknete – ni aplikacije, ni polnjenja.",
    },
  ],
  materials: [
    {
      name: "Hematit (kamen)",
      specs:
        "Brušeni hematitni členi – temno siv do skoraj črn sijaj, značilna teža kamna.",
      origin:
        "Hematit se v nakitu uporablja že dolgo; izbran zaradi videza, gostote in tradicionalne povezave z magnetnim nakitom.",
    },
    {
      name: "Magnetni členi",
      specs:
        "Vključeni trajni magnetni elementi za lokalni občutek opore ob nošenju.",
      origin: "Namenjeni udobju in občutku, ne kot medicinski pripomoček.",
    },
    {
      name: "Elastična vrvica / povezava",
      specs:
        "Prožna notranja povezava, da zapestnica sledi gibu zapestja brez ostrih robov.",
    },
    {
      name: "Zaključek členov",
      specs:
        "Gladko brušenje robov, da se ob daljšem nošenju ne zatika v kožo ali manšeto.",
    },
  ],
  timeline: [
    {
      period: "Prvih 5 minut",
      title: "Občutek teže",
      text: "Hematit je gostejši od lahkega nakita – večina takoj opazi »prisotnost« na zapestju, ki pa hitro postane privajena.",
    },
    {
      period: "Prvi dan",
      title: "Preizkus v realnosti",
      text: "Nosite jo med tipkanjem, vožnjo ali kuhanjem. Če se kje zatika, preverite, ali ste jo potisnili previsoko proti dlani.",
    },
    {
      period: "Prvi teden",
      title: "Rutina, ne eksperiment",
      text: "Takrat se pokaže, ali vam sedi kot vsakodnevni kos – ne kot »poseben dan z zapestnico«.",
    },
    {
      period: "Po 2–3 tednih",
      title: "Ali jo pogrešate",
      text: "Najboljši test: če jo snamete in zapestje »pogreša« težo, ste našli svoj ritem. Če ne, jo v 14 dneh mirno vrnete.",
    },
  ],
  howTo: [
    {
      title: "Potisnite čez dlan",
      text: "Zapestnico rahlo raztegnete in potisnete čez dlan na zapestje – kot pri klasični elastični zapestnici.",
    },
    {
      title: "Namestite na delovno zapestje",
      text: "Večina izbere dominantno stran (miš / tipkovnica). Če nosite uro, dajte hematit na drugo zapestje, da se ne grebeta.",
    },
    {
      title: "Preverite prostor",
      text: "Med členi in kožo naj bo malo zraka – ne sme vrezati, a tudi ne plavati do dlani.",
    },
    {
      title: "Negujte na suho",
      text: "Obrišite z mehko krpo. Pred tušem ali bazenom jo snemite – voda in mila skrajšajo življenjsko dobo elastične povezave.",
    },
  ],
  comparison: {
    maguLabel: "Hematit MAGU",
    ordinaryLabel: "Poceni »magnetna« zapestnica iz trgovine",
    rows: [
      {
        label: "Pravi hematitni členi",
        magu: true,
        ordinary: "Pogosto plastika / barvana steklena masa",
      },
      {
        label: "Teža in občutek kamna",
        magu: "Gost, prepoznaven",
        ordinary: "Lahka, »votla«",
      },
      {
        label: "Magnetna osnova (kot priljubljena zapestnica)",
        magu: "Da – v kamnu",
        ordinary: "Pogosto prazna trditev",
      },
      {
        label: "Tradicionalna povezava s stabilnostjo",
        magu: true,
        ordinary: false,
      },
      {
        label: "Slovenska podpora in 14-dnevno vračilo",
        magu: true,
        ordinary: false,
      },
      {
        label: "Jasna razlaga (brez lažnih obljub)",
        magu: true,
        ordinary: "Pogosto pretirane trditve",
      },
      {
        label: "Ujemanje z uro / manšeto",
        magu: "Diskretna, temna",
        ordinary: "Pogosto bleščeča ali preveč obsežna",
      },
    ],
  },
  reviews: [
    {
      name: "Maja K.",
      meta: "Ljubljana · preverjen nakup",
      rating: 5,
      text: "Iskala sem nekaj temnega, ne srebrnega. Hematit se poda k črni uri in ne izgleda kot »zdravilni« pripomoček – kar je bil zame plus.",
      images: [
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80",
      ],
    },
    {
      name: "Andrej T.",
      meta: "Maribor · preverjen nakup",
      rating: 5,
      text: "Veliko tipkam. Po treh dneh sem pozabil, da jo imam – to je dober znak. Teža je prijetna, ne moti tipkovnice.",
      images: [
        "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80",
      ],
    },
    {
      name: "Petra N.",
      meta: "Celje · preverjen nakup",
      rating: 4,
      text: "Lep kamen, lepo brušen. Edino opozorilo: snemite pred tušem – elastična vrvica bo dlje zdržala. Sicer sem zadovoljna.",
      images: [
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",
      ],
    },
    {
      name: "Sara V.",
      meta: "Koper · preverjen nakup",
      rating: 5,
      text: "Kupila sem jo možu, ker noče bakrene. Rekel je, da je »moška« in da jo nosi v službo. Dostava je bila v dveh dneh.",
    },
    {
      name: "Gregor H.",
      meta: "Ljubljana · preverjen nakup",
      rating: 5,
      text: "Delam 8+ ur za računalnikom. Zapestje mi je zvečer pogosto »težko« od miške. Z hematitom imam občutek, da je zapestje bolj »podprto« čez dan – ni čudež, ampak rutina, ki mi paše.",
    },
    {
      name: "Tina M.",
      meta: "Kranj · preverjen nakup",
      rating: 5,
      text: "Imam občutljivo zapestje od tipkanja in telefona. Iskala sem nekaj, kar lahko nosim ves dan, ne pa opornico. Ta je diskretna, temna, in mi daje občutek mirnejšega zapestja pri dolgem delu.",
    },
    {
      name: "Boštjan P.",
      meta: "Novo mesto · preverjen nakup",
      rating: 5,
      text: "Vozim veliko. Desno zapestje me je po daljših vožnjah zbadalo. Zapestnico nosim na tej strani – teža hematita me spomni, da ne stiskam volana premočno. Zvok »pomaga« je pretiran, ampak meni res koristi kot opomnik + občutek opore.",
    },
    {
      name: "Ana L.",
      meta: "Maribor · preverjen nakup",
      rating: 4,
      text: "Pričakovala sem lažji nakit, hematit je težji – na začetku me je to zmotilo, po dveh dneh pa mi je bilo všeč. Občutek »prisotnosti« na zapestju mi pri stresnem dnevu nekako umiri roko.",
    },
    {
      name: "Matej R.",
      meta: "Ptuj · preverjen nakup",
      rating: 5,
      text: "Prej sem imel poceni magnetno z AliExpressa – plastika. Ta je pravi kamen, brušen, zares težak. Za zapestje po telovadbi / tipkanju mi bolj paše kot jeklena veriga, ker se ne zatika v manšeto.",
    },
    {
      name: "Urška D.",
      meta: "Domžale · preverjen nakup",
      rating: 5,
      text: "Uporabljam jo predvsem, ko me peče baza palca od telefona. Ni zdravilo – to vem – ampak lokalni občutek toplote/teže mi zvečer pomaga, da ne »ščipam« zapestja naprej. Nosim jo namesto druge zapestnice.",
    },
    {
      name: "Igor S.",
      meta: "Celje · preverjen nakup",
      rating: 5,
      text: "Kupil sem zaradi magnetne podpore in ker ne želim bakrene. Po tednu: manj »mravljincev« v zapestju ob večernem mailu. Morda placebo, a ostaja na roki vsak dan – to pove dovolj.",
    },
    {
      name: "Katja B.",
      meta: "Koper · preverjen nakup",
      rating: 4,
      text: "Všeč mi je, da izgleda elegantno v pisarni. Kolegi niso vprašali »kaj je to za terapijo«, kar se mi je zgodilo pri srebrni. Pri dolgotrajnem tipkanju čutim manj napetosti v zapestju – subjektivno, a dovolj, da bi jo kupila še enkrat.",
    },
    {
      name: "David K.",
      meta: "Trbovlje · preverjen nakup",
      rating: 5,
      text: "Imam rahlo nestabilnost v zapestju od stare poškodbe. Zdravnik je rekel: počitek, ne čudeži. Zapestnica mi da občutek stabilnosti pri delu z orodjem – kot blaga opora, ne opornica. To sem hotel.",
    },
    {
      name: "Nina F.",
      meta: "Škofja Loka · preverjen nakup",
      rating: 5,
      text: "Za mamo, ki veliko plete. Rekla je, da ji zapestje manj »teži« po dolgem večeru. Meni je všeč, da je naročilo v slovenščini in da lahko vrneš v 14 dneh – zato sem upala naročiti.",
    },
  ],
  value: {
    componentsLabel: "Podoben hematitni nakit + ločeni magnetni členi",
    componentsPrice: 39.9,
    maguLabel: "Cena hematit zapestnice MAGU",
    note: "V ceni je kombinacija kamna, magnetne podpore, preverjene velikosti za vsakdan in 14-dnevnega vračila – brez naročanja iz tujine.",
  },
  faq: [
    {
      question: "Ali je hematit pravi kamen ali umetna masa?",
      answer:
        "Gre za brušen hematitni nakit z magnetnimi členi. Če vam material ali teža ne ustreza, izdelek v 14 dneh vrnete.",
    },
    {
      question: "Kako se razlikuje od terapevtske jeklene zapestnice MAGU?",
      answer:
        "Jeklena je kovinska veriga z zaponko; hematitna je kamnita, temna in elastična. Izbira je predvsem estetika in občutek na zapestju – ne »močnejše zdravljenje«.",
    },
    {
      question: "Ali lahko hodim z njo pod tuš?",
      answer:
        "Odsvetujemo. Voda, milo in klor oslabijo elastično povezavo. Snemite jo pred umivanjem rok z agresivnimi čistili, če jo želite dolgo ohraniti.",
    },
    {
      question: "Ali bo praskala uro ali steklo telefona?",
      answer:
        "Hematit je razmeroma trd. Če nosite fino uro, priporočamo nošenje na nasprotnem zapestju ali medsebojni razmik.",
    },
    {
      question: "Za koga velikost ne bo primerna?",
      answer:
        "Zelo majhna ali zelo široka zapestja so lahko izziv pri elastičnih izvedbah. Zato imate 14 dni za preizkus doma.",
    },
    notMedicineFaq("hematit zapestnica"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("hematit zapestnica"),
});
