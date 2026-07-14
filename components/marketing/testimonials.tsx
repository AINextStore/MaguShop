import { fallbackTestimonials } from "@/lib/woocommerce/fallback";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";

export function Testimonials() {
  return (
    <Section variant="sage" id="mnenja">
      <SectionHeader
        label="Zaupanje kupcev"
        title="Resnične izkušnje, resnično olajšanje"
        description="Naši kupci delijo, kako so našli rešitev za svoje vsakodnevne bolečine."
      />

      <div className="mx-auto mt-12 max-w-3xl rounded-[1.75rem] bg-white/80 px-8 py-10 text-center ring-1 ring-brand-100/80 backdrop-blur-sm">
        <div className="flex items-center justify-center gap-1 text-2xl text-copper-400" aria-hidden>
          {"★".repeat(5)}
        </div>
        <p className="mt-3 font-display text-4xl font-bold tracking-tight text-brand-900">
          {siteConfig.stats.rating}
          <span className="text-lg font-medium text-brand-400"> / 5</span>
        </p>
        <p className="mt-2 text-sm text-ink-muted">
          Povprečna ocena · {siteConfig.stats.customers} zadovoljnih kupcev
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {fallbackTestimonials.map((t) => (
          <blockquote
            key={t.id}
            className="flex flex-col rounded-[1.35rem] bg-white p-7 ring-1 ring-stone-200/70"
          >
            <div className="flex gap-0.5 text-copper-400" aria-hidden>
              {"★".repeat(t.rating)}
            </div>
            <p className="mt-5 flex-1 text-sm leading-relaxed text-brand-700">
              &ldquo;{t.text}&rdquo;
            </p>
            <footer className="mt-6 border-t border-brand-100 pt-5">
              <cite className="not-italic font-display font-bold text-brand-900">
                {t.name}
              </cite>
              <p className="mt-1 text-xs font-medium text-brand-500">
                Rešeno: {t.problem}
              </p>
              <p className="mt-0.5 text-xs text-brand-400">{t.product}</p>
            </footer>
          </blockquote>
        ))}
      </div>
    </Section>
  );
}
