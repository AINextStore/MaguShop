import Link from "next/link";
import { fallbackTestimonials } from "@/lib/woocommerce/fallback";
import { siteConfig } from "@/config/site";
import { StarRating } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";

export function Testimonials() {
  return (
    <Section variant="sage" id="mnenja" className="!py-14 md:!py-20">
      <SectionHeader
        label="Zaupanje kupcev"
        title={
          <span className="inline-flex flex-wrap items-center justify-center gap-2">
            <span>{siteConfig.stats.rating}</span>
            <StarRating rating={Number(siteConfig.stats.rating)} size={16} />
            <span>· Resnične izkušnje</span>
          </span>
        }
        description={`${siteConfig.stats.customers} kupcev je našlo olajšanje. Preberite, kako so rešili svoje vsakodnevne bolečine.`}
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
        {fallbackTestimonials.map((t) => (
          <blockquote
            key={t.id}
            className="flex flex-col rounded-2xl bg-white p-5 ring-1 ring-stone-200/70 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <StarRating rating={t.rating} size={13} />
              <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-brand-600">
                {t.problem}
              </span>
            </div>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-brand-700">
              &ldquo;{t.text}&rdquo;
            </p>
            <footer className="mt-5 border-t border-brand-100 pt-4">
              <cite className="not-italic font-display text-sm font-bold text-brand-900">
                {t.name}
              </cite>
              <p className="mt-0.5 text-xs text-brand-400">{t.product}</p>
            </footer>
          </blockquote>
        ))}
      </div>

      <p className="mt-8 text-center">
        <Link
          href="/trgovina/"
          className="text-sm font-semibold text-brand-700 transition-colors hover:text-brand-900"
        >
          Poglej rešitve, ki so pomagale drugim →
        </Link>
      </p>
    </Section>
  );
}
