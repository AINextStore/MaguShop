export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  category: string;
  content: string;
}

export const articles: Article[] = [
  {
    slug: "zakaj-nas-boli-glava",
    title: "Zakaj nas boli glava?",
    excerpt:
      "Razumevanje vzrokov glavobolov – od napetosti do migren – in kako jih lajšati naravno.",
    readTime: "4 min branja",
    category: "Glavobol",
    content: `
      <p>Glavobol je eden najpogostejših zdravstvenih težav. Večina ljudi ga doživi vsaj občasno, mnogi pa se spopadajo z migrenami ali tenzijskimi glavoboli, ki vplivajo na vsakdanje življenje.</p>
      <h3>Pogosti vzroki</h3>
      <ul>
        <li><strong>Tenzijski glavobol</strong> – pogosto posledica stresa, napetosti v vratu in ramenih ter dolgega sedenja.</li>
        <li><strong>Migrena</strong> – intenzivna bolečina, pogosto spremljana z občutljivostjo na svetlobo in zvok.</li>
        <li><strong>Dehidracija in pomanjkanje spanja</strong> – enostavni dejavniki, ki jih pogosto spregledamo.</li>
      </ul>
      <h3>Naravne rešitve</h3>
      <p>Hladna terapija je ena najbolj preverjenih metod za lajšanje migren in glavobolov. Hladen občutek zoži krvne žile, zmanjša vnetje in pomaga telesu sprostiti se brez zdravil.</p>
      <p>Pri Magu Shop izberemo izdelke, ki podpirajo te naravne metode – od gel kap za migreno do rešitev za sprostitev vratu in ramen.</p>
    `,
  },
  {
    slug: "kako-deluje-hladna-terapija",
    title: "Kako deluje hladna terapija?",
    excerpt:
      "Znanost za hlajenjem: zakaj hlad pomaga pri bolečinah, vnetjih in regeneraciji.",
    readTime: "5 min branja",
    category: "Terapija",
    content: `
      <p>Hladna terapija (krioterapija) se uporablja že stoletja. Danes jo poznamo v obliki gel kap, hladilnih oblog in termo izdelkov, ki lajšajo bolečine na naraven način.</p>
      <h3>Kako deluje?</h3>
      <p>Hlad zmanjša pretok krvi v prizadeto območje, kar pomaga zmanjšati vnetje in otekline. Hkrati upočasni prenos bolečinskih signalov do možganov – zato občutite olajšanje že po nekaj minutah.</p>
      <h3>Kdaj jo uporabiti?</h3>
      <ul>
        <li>Pri migrenah in glavobolih – gel kapa blokira svetlobo in hladi čelo.</li>
        <li>Po športni aktivnosti – za zmanjšanje vnetja in pospešitev okrevanja.</li>
        <li>Pri akutnih bolečinah v sklepih in mišicah.</li>
      </ul>
      <p>Priporočamo 15–20 minut hladne terapije naenkrat. Naši izdelki so zasnovani za varno in udobno uporabo doma.</p>
    `,
  },
  {
    slug: "kako-pomagati-misicam-po-napori",
    title: "Kako pomagati mišicam po naporu?",
    excerpt:
      "Praktični nasveti za regeneracijo mišic po vadbi, delu ali dolgem dnevu.",
    readTime: "4 min branja",
    category: "Regeneracija",
    content: `
      <p>Mišice potrebujejo čas in pravo skrb po naporu – ne glede na to, ali ste končali trening, delali v vrtu ali preživeli naporen dan za računalnikom.</p>
      <h3>Koraki za hitrejšo regeneracijo</h3>
      <ul>
        <li><strong>Raztegovanje</strong> – 5–10 minut nežnega raztegovanja po aktivnosti.</li>
        <li><strong>Hidratacija</strong> – mišice potrebujejo vodo za okrevanje.</li>
        <li><strong>Termoterapija</strong> – hladno za akutne bolečine, toploto za kronično napetost.</li>
        <li><strong>Počitek</strong> – dovolite telesu čas za obnovo.</li>
      </ul>
      <h3>Pripomočki, ki pomagajo</h3>
      <p>Terapevtski pripomočki – kot so zapestnice, obloge in masažni izdelki – podpirajo naravno okrevanje. Izberite rešitev, ki ustreza vašemu telesu in načinu življenja.</p>
    `,
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
