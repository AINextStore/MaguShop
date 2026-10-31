import { Container } from "@/components/ui/container";
import { InlineIcon } from "@/components/ui/inline-icons";

const chapters = [
  {
    step: "01",
    title: "Začelo se je z bolečino",
    text: "Magu Shop se je rodil iz lastne izkušnje – migrene in napetosti, ki ju tablete niso rešile, samo utišale. Iskali smo nekaj, kar deluje brez recepta in brez stranskih učinkov.",
  },
  {
    step: "02",
    title: "Preizkusili smo vse",
    text: "Naročili, testirali in zavrgli na desetine izdelkov. Obdržali smo le tiste, ki so prestali test vsakdana: dovolj enostavni za vsakodnevno uporabo in dovolj učinkoviti, da jih pogrešate, ko jih ni.",
  },
  {
    step: "03",
    title: "Danes jih uporablja na tisoče ljudi",
    text: "Vsak izdelek v trgovini je tu z razlogom. Ne prodajamo polic – prodajamo rešitve, ki jih sami uporabljamo in za katerimi stojimo s 14-dnevnim vračilom.",
  },
];

export function BrandStory() {
  return (
    <section className="bg-[var(--color-background)] py-16 md:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="section-label text-[var(--color-accent)]">
              Naša zgodba
            </p>
            <h2 className="section-title mt-3">
              Nismo še ena spletna trgovina
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[var(--color-text-secondary)]">
              Smo ljudje, ki so bolečino poznali od blizu – in so se odločili
              najti boljšo pot. Vse, kar prodajamo, smo najprej preizkusili
              sami.
            </p>

            <blockquote className="mt-8 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-[var(--color-background-subtle)] p-6">
              <InlineIcon
                name="heart"
                size={20}
                className="text-[var(--color-accent)]"
              />
              <p className="mt-3 text-base font-medium leading-relaxed text-[var(--color-text-primary)]">
                &ldquo;Najboljši dan v našem delu je, ko nam kupec napiše:
                &lsquo;Prvič po letih sem spal brez bolečine.&rsquo;&rdquo;
              </p>
              <footer className="mt-3 text-sm text-[var(--color-text-secondary)]">
                — ekipa Magu Shop
              </footer>
            </blockquote>
          </div>

          <ol className="space-y-5">
            {chapters.map((chapter) => (
              <li
                key={chapter.step}
                className="flex gap-5 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:p-7"
              >
                <span className="text-2xl font-bold tracking-[-0.01em] text-[var(--color-accent)]/40">
                  {chapter.step}
                </span>
                <div>
                  <h3 className="text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.7] text-[var(--color-text-secondary)] md:text-base">
                    {chapter.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
