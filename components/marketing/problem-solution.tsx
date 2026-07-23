import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";
import { InlineIcon, type InlineIconName } from "@/components/ui/inline-icons";

const journey: Array<{
  icon: InlineIconName;
  phase: string;
  title: string;
  text: string;
}> = [
  {
    icon: "clock",
    phase: "Poznate ta dan",
    title: "Bolečina vodi vaš urnik",
    text: "Migrena tik pred pomembnim sestankom. Vrat, ki po službi ne popusti. Odpovedan trening, prekinjen spanec – in tablete, ki samo odložijo problem na jutri.",
  },
  {
    icon: "leaf",
    phase: "Obstaja druga pot",
    title: "Naravno, ciljano, brez recepta",
    text: "Hladna in toplotna terapija, ergonomska podpora in preverjeni pripomočki delujejo tam, kjer boli – brez kemije in brez čakanja na recept.",
  },
  {
    icon: "heart",
    phase: "Novi vsakdan",
    title: "Rutina, ki vrača nadzor",
    text: "Nekaj minut na dan. Kapa iz zamrzovalnika ob prvih znakih migrene, opora za vrat med delom. Majhne navade, ki spremenijo teden.",
  },
];

export function ProblemSolution() {
  return (
    <Section variant="muted">
      <SectionHeader
        label="Od bolečine do olajšanja"
        title="Zgodba, ki jo verjetno poznate"
        description="Nismo začeli s katalogom izdelkov, ampak z vprašanjem: kaj resnično pomaga, ko boli?"
      />

      <ol className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
        {journey.map((step, i) => (
          <li
            key={step.title}
            className="relative flex flex-col rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                <InlineIcon name={step.icon} size={20} />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-secondary)]">
                {i + 1}. {step.phase}
              </span>
            </div>
            <h3 className="mt-4 text-base font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-[1.7] text-[var(--color-text-secondary)]">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
