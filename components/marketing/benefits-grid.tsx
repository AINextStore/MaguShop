import type { IconName } from "@/components/ui/icon";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";

const benefits: Array<{ icon: IconName; title: string; description: string }> =
  [
    {
      icon: "leaf",
      title: "Naravno lajšanje",
      description: "Brez zdravil in kemikalij – varna uporaba doma.",
    },
    {
      icon: "zap",
      title: "Hitro delovanje",
      description: "Olajšanje že po prvih minutah uporabe.",
    },
    {
      icon: "check",
      title: "Preverjeno",
      description: "Na tisoče zadovoljnih kupcev po Evropi.",
    },
    {
      icon: "truck",
      title: "Hitra dostava",
      description: "Pošiljamo v 1–2 delovnih dneh po Sloveniji.",
    },
  ];

export function BenefitsGrid() {
  return (
    <Section variant="muted">
      <SectionHeader
        label="Zakaj Magu Shop"
        title="Razumemo vaš problem – in imamo rešitev"
        description="Nismo tržnica z naključnimi izdelki. Vsak pripomoček izberemo, ker pomaga pri resničnih telesnih težavah."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit) => (
          <div
            key={benefit.title}
            className="card-premium group rounded-2xl p-7 text-center transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon name={benefit.icon} size={20} />
            </span>
            <h3 className="mt-5 font-display text-base font-bold text-brand-900">
              {benefit.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
