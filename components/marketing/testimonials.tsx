import { fallbackTestimonials } from "@/lib/woocommerce/fallback";
import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";

export function Testimonials() {
  return (
    <Section variant="sage">
      <SectionHeader
        label="Mnenja"
        title="Kaj pravijo naši kupci"
        description="Resnične izkušnje ljudi, ki so našli olajšanje z našimi izdelki."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {fallbackTestimonials.map((t) => (
          <blockquote
            key={t.id}
            className="card-premium flex flex-col rounded-2xl p-7"
          >
            <div className="flex gap-0.5 text-copper-400" aria-hidden>
              {"★".repeat(t.rating)}
            </div>
            <p className="mt-5 flex-1 text-sm leading-relaxed text-brand-600">
              &ldquo;{t.text}&rdquo;
            </p>
            <footer className="mt-6 border-t border-brand-100 pt-5">
              <cite className="not-italic font-display font-bold text-brand-900">
                {t.name}
              </cite>
              <p className="mt-0.5 text-xs text-brand-400">{t.product}</p>
            </footer>
          </blockquote>
        ))}
      </div>
    </Section>
  );
}
