import {
  defineStory,
  guaranteeFor,
  notMedicineFaq,
  sharedShippingFaq,
  type MaguProductStoryContent,
} from "./types";

const amethystStory: MaguProductStoryContent = defineStory({
  displayName: "Ametist zapestnica MAGU",
  subtitle:
    "Vijolični ametist v zapestnici za večerni čas – tradicionalno povezan z umirjanjem, brez tablet in brez obljub o spanju.",
  socialProofLabel: "Za večerni ritual",
  highlights: [
    "Brušene kroglice naravnega ametista",
    "Nadenite jo zvečer na zapestje",
    "Tradicionalno povezan z umirjanjem",
    "Elastična nit za večino zapestij",
  ],
  benefits: [
    {
      icon: "star",
      title: "Kamen večera",
      text: "Ametist je v tradiciji nošenja kamnov povezan z umirjanjem ob koncu dneva. Zapestnica je opomnik na ta ritual, ne uspavalo.",
    },
    {
      icon: "heart",
      title: "Mehak vijolični ton",
      text: "Diskreten nakit, ki ga lahko nosite zvečer doma ali pod rokavom – brez ceremonije in brez dodatkov.",
    },
    {
      icon: "leaf",
      title: "Naraven kamen",
      text: "Brušene ametistne kroglice z značilno barvo. Vsaka zapestnica je malenkost drugačna, kot je naraven kamen.",
    },
    {
      icon: "check",
      title: "Enostavno nošenje",
      text: "Elastična nit, ki se prilega večini zapestij. Zjutraj jo snamete prav tako hitro, kot ste jo nadeli.",
    },
  ],
  materials: [
    {
      name: "Ametist",
      specs: "Brušene kroglice naravnega kamna",
    },
  ],
  timeline: [],
  howTo: [
    {
      title: "Nadenite jo zvečer",
      text: "Ko zaključite dan, zapestnico nadenite na zapestje, ki vam je udobnejše. Naj ne tišči.",
    },
    {
      title: "Pustite jo čez noč ali jo snemite",
      text: "Nekateri jo nosijo samo v večernem ritualu, drugi tudi med spanjem. Izberite, kar vam je prijetno.",
    },
    {
      title: "Zjutraj jo odložite",
      text: "Shranite jo na suho mesto, stran od parfumov in vode. Kamen občasno obrišite z mehko krpo.",
    },
  ],
  comparison: {
    maguLabel: "Ametist MAGU",
    ordinaryLabel: "Navaden nakit",
    rows: [
      { label: "Namenjena večeru", magu: true, ordinary: false },
      { label: "Naraven ametist", magu: true, ordinary: "Pogosto steklo" },
      { label: "Brez tablet", magu: true, ordinary: false },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Maja K.",
      rating: 5,
      meta: "Ljubljana",
      text: "Nadenem jo, ko ugasnem luči v dnevni sobi. Nič čarobnega — samo lep večerni obred, ki mi pomaga upočasniti.",
    },
    {
      name: "Petra S.",
      rating: 5,
      meta: "Koper",
      text: "Barva je globlja, kot je na fotografiji. Nosim jo pod puloverjem in je dovolj lahka, da je ne čutim.",
    },
    {
      name: "Nina R.",
      rating: 4,
      meta: "Maribor",
      text: "Pričakovala sem težji nakit. Ta je nežen in diskreten. Za zvečer mi ustreza bolj kot jeklene zapestnice.",
    },
    {
      name: "Sara B.",
      rating: 5,
      meta: "Celje",
      text: "Vzela sem jo kot darilo sebi za večere brez telefona. Lepo se poda k mirnemu zaključku dneva.",
    },
  ],
  value: {
    componentsLabel: "Ametistne kroglice in vrvica",
    componentsPrice: 14.99,
    maguLabel: "Ametist zapestnica MAGU",
    note: "Ena zapestnica, pripravljena za nošenje.",
  },
  faq: [
    notMedicineFaq("ametist zapestnica"),
    {
      question: "Ali zapestnica zagotavlja spanec?",
      answer:
        "Ne. Ni uspavalo in ne zdravi nespečnosti. Lahko je del večernega rituala umirjanja. Pri vztrajnih težavah s spanjem se posvetujte z zdravnikom.",
    },
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("ametist zapestnica"),
});

const labradoriteStory: MaguProductStoryContent = defineStory({
  displayName: "Labradorit zapestnica MAGU",
  subtitle:
    "Siv kamen z modro-zlatim prelivom, tradicionalno povezan z občutkom umirjenosti – tih nakit za dneve, ko želite manj hrupa.",
  socialProofLabel: "Tih spremljevalec dneva",
  highlights: [
    "Labradorit z modro-zlatim prelivom",
    "Nadenite zjutraj in nosite čez dan",
    "Tradicionalno povezan z umirjenostjo",
    "Elastična izvedba, lahka pod rokavom",
  ],
  benefits: [
    {
      icon: "star",
      title: "Preliv, ki se pokaže v svetlobi",
      text: "Labradorit je na prvi pogled siv, pod kotom pa zasveti modro ali zlato. Diskreten, dokler ga ne pogledate od blizu.",
    },
    {
      icon: "heart",
      title: "Občutek umirjenosti",
      text: "V tradiciji nošenja kamnov ga povezujejo z mirnostjo in zbranostjo. Zapestnica lahko pripomore k temu občutku, ne nadomesti počitka.",
    },
    {
      icon: "leaf",
      title: "Naraven kamen",
      text: "Vsaka kroglica ima svoj vzorec. Zato zapestnica ni serijski nakit z eno samo barvo.",
    },
    {
      icon: "check",
      title: "Lahka za ves dan",
      text: "Elastična izvedba, primerna pod rokav srajce. Snemite jo pred tuširanjem in športom.",
    },
  ],
  materials: [
    {
      name: "Labradorit",
      specs: "Brušene kroglice z značilnim prelivom",
    },
  ],
  timeline: [],
  howTo: [
    {
      title: "Nadenite jo zjutraj",
      text: "Izberite zapestje in jo nadenite tako, da se vrti prosto. Ne sme puščati odtisa.",
    },
    {
      title: "Pustite jo kot tih opomnik",
      text: "Skozi dan je dovolj, da je tam. Ni je treba premikati ali »aktivirati«.",
    },
    {
      title: "Zvečer jo odložite na suho",
      text: "Voda, parfumi in kreme kamen sčasoma zmatirajo. Obrišite ga z mehko krpo.",
    },
  ],
  comparison: {
    maguLabel: "Labradorit MAGU",
    ordinaryLabel: "Navaden nakit",
    rows: [
      { label: "Naraven preliv kamna", magu: true, ordinary: false },
      { label: "Namenjena umirjenosti", magu: true, ordinary: false },
      { label: "Lahka za ves dan", magu: true, ordinary: "Odvisno od modela" },
      { label: "14-dnevno vračilo", magu: true, ordinary: false },
    ],
  },
  reviews: [
    {
      name: "Eva M.",
      rating: 5,
      meta: "Ljubljana",
      text: "Na soncu se pokaže modri blisk, sicer je tiho siva. Točno tak nakit sem hotela za pisarno.",
    },
    {
      name: "Tjaša H.",
      rating: 5,
      meta: "Novo mesto",
      text: "Nosim jo, ko imam dan poln sestankov. Nič ne obljublja, samo lepo me spomni, naj upočasnimo.",
    },
    {
      name: "Ana P.",
      rating: 4,
      meta: "Kranj",
      text: "Kroglice niso vse enake — ena ima več zlatega preliva. Ravno to mi je všeč.",
    },
    {
      name: "Lea V.",
      rating: 5,
      meta: "Maribor",
      text: "Lahka je in ne zadene ob tipkovnico. Za vsak dan boljša izbira kot debelejše jeklene zapestnice.",
    },
  ],
  value: {
    componentsLabel: "Labradoritne kroglice in vrvica",
    componentsPrice: 14.99,
    maguLabel: "Labradorit zapestnica MAGU",
    note: "Ena zapestnica, pripravljena za nošenje.",
  },
  faq: [
    notMedicineFaq("labradorit zapestnica"),
    ...sharedShippingFaq,
  ],
  guarantee: guaranteeFor("labradorit zapestnica"),
});

export const stoneBraceletStories: Record<string, MaguProductStoryContent> = {
  "ametist-zapestnica": amethystStory,
  "ametist-zapestnica-magu": amethystStory,
  "labradorit-zapestnica": labradoriteStory,
  "labradorit-zapestnica-magu": labradoriteStory,
};
