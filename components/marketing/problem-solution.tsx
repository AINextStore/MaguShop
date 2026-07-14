import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";

const problems = [
  {
    title: "Migrene in glavoboli",
    description: "Vsakdanje bolečine, ki vam jemljejo energijo in kakovost življenja.",
  },
  {
    title: "Bolečine v sklepih",
    description: "Nelagodje pri delu, športu ali vsakodnevnih opravilih.",
  },
  {
    title: "Odvisnost od zdravil",
    description: "Želite naravno rešitev brez stranskih učinkov tablet.",
  },
];

const solutions = [
  {
    title: "Termoterapija",
    description: "Hladna in vroča terapija za ciljano lajšanje bolečin.",
  },
  {
    title: "Naravne metode",
    description: "Brez zdravil – varna uporaba doma, kadarkoli jo potrebujete.",
  },
  {
    title: "Preverjena kakovost",
    description: "Na tisoče zadovoljnih kupcev in visoke ocene izdelkov.",
  },
];

export function ProblemSolution() {
  return (
    <Section variant="warm">
      <SectionHeader
        label="Naš pristop"
        title="Od bolečine do olajšanja"
        description="Ne prodajamo le izdelkov – pomagamo vam najti rešitev. Vsak pripomoček je izbran za konkretno telesno težavo."
      />

      <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="section-label mb-6 text-rose-muted">Problem</p>
          <ul className="space-y-4">
            {problems.map((item) => (
              <li key={item.title} className="card-warm rounded-2xl p-6">
                <h3 className="font-display font-bold text-brand-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="section-label mb-6 text-brand-500">Rešitev</p>
          <ul className="space-y-4">
            {solutions.map((item) => (
              <li key={item.title} className="card-cool rounded-2xl p-6">
                <h3 className="font-display font-bold text-brand-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
