import {
  factsToSchemaReviewsFriendlyList,
  type ProductFactSheet,
} from "@/config/product-facts";

export function ProductFacts({ facts }: { facts: ProductFactSheet }) {
  const rows = factsToSchemaReviewsFriendlyList(facts);

  return (
    <section
      className="mt-10 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 md:mt-16 md:p-10"
      aria-labelledby="product-facts-heading"
    >
      <p className="section-label text-[var(--color-accent)]">Dejstva</p>
      <h2
        id="product-facts-heading"
        className="section-title mt-2 text-[var(--color-text-primary)]"
      >
        Ključna dejstva o izdelku
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
        Strukturirani podatki za hitro razumevanje: materiali, uporaba, čas do
        olajšanja in velikost.
      </p>

      <dl className="mt-8 divide-y divide-[var(--color-border)]">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid gap-2 py-5 first:pt-0 last:pb-0 sm:grid-cols-[minmax(10rem,14rem)_1fr] sm:gap-6"
          >
            <dt className="text-sm font-semibold text-[var(--color-text-primary)]">
              {row.label}
            </dt>
            <dd className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 rounded-[14px] bg-[var(--color-background-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--color-text-secondary)]">
        {facts.disclaimer}
      </p>
    </section>
  );
}
