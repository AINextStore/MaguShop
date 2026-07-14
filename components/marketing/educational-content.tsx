import Link from "next/link";
import { articles } from "@/config/articles";
import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";

export function EducationalContent() {
  return (
    <Section variant="cream" className="!py-14 md:!py-20">
      <SectionHeader
        label="Strokovno znanje"
        title="Razumite svoje telo – in najdite pravo rešitev"
        description="Nasveti in razlage, ki vam pomagajo bolje razumeti bolečine in naravne metode lajšanja."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-12">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}/`}
            className="group flex flex-col rounded-[1.35rem] bg-white p-7 ring-1 ring-stone-200/80 transition-all duration-300 hover:-translate-y-1 hover:ring-brand-200/60 hover:shadow-[0_16px_40px_color-mix(in_srgb,var(--brand-950)_6%,transparent)]"
          >
            <p className="text-[11px] font-semibold uppercase tracking-widest text-copper-500">
              {article.category}
            </p>
            <h3 className="mt-3 font-display text-lg font-bold leading-snug text-brand-900 transition-colors group-hover:text-brand-600">
              {article.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
              {article.excerpt}
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-brand-100 pt-5 text-sm">
              <span className="text-brand-400">{article.readTime}</span>
              <span className="font-semibold text-brand-700 transition-transform group-hover:translate-x-0.5">
                Preberi več →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
