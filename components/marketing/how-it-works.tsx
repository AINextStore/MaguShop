import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";

const steps = [
  {
    title: "Hladna terapija",
    text: "Gel kapa zniža lokalno temperaturo na čelu in sencih. Hlad lahko zmanjša občutek utripajočega nelagodja pri migreni – brez tablet.",
    icon: "cold" as const,
  },
  {
    title: "Toplotna podpora",
    text: "Blaga toplota sprošča zakrčene mišice v vratu in hrbtu. Primerna za kronično napetost, ne za sveže vnetje.",
    icon: "heat" as const,
  },
  {
    title: "Magnetna opora",
    text: "Trajni magneti v zapestnici ali pasu nudijo lokalni občutek opore med vsakodnevnim nošenjem – namenjeni udobju, ne zdravljenju.",
    icon: "magnet" as const,
  },
];

export function HowItWorks() {
  return (
    <Section id="kako-deluje" variant="default">
      <SectionHeader
        label="Kako deluje"
        title="Naravni pristopi, ki ciljajo na mesto bolečine"
        description="Tri preverjene metode – hlad, toplota in magnetna podpora – brez zdravil. Učinek je individualen."
      />
      <ol className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="relative rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 md:p-7"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
              <StepIcon name={step.icon} />
            </span>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-accent)]">
              Korak {index + 1}
            </p>
            <h3 className="mt-1.5 text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
              {step.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-[var(--color-text-secondary)]">
        Izdelki so namenjeni vsakodnevnemu udobju. Niso zdravila in ne nadomeščajo
        zdravniškega nasveta.
      </p>
    </Section>
  );
}

function StepIcon({ name }: { name: "cold" | "heat" | "magnet" }) {
  if (name === "cold") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 2v20M4.9 6.5l14.2 11M4.9 17.5l14.2-11"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
    );
  }
  if (name === "heat") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3c2.2 3.2 3.5 5.5 3.5 8a3.5 3.5 0 1 1-7 0c0-2.5 1.3-4.8 3.5-8z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M12 14.5v3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 7c0-1.7 1.3-3 3-3h2c2.2 0 4 1.8 4 4v8c0 2.2-1.8 4-4 4h-2c-1.7 0-3-1.3-3-3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <path
        d="M7 10.5h2.5M7 13.5h2.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
