import Link from "next/link";
import type { GuideArticle } from "@/content/guides/articles";
import { GuideCard } from "@/components/guides/guides-index";
import { Button } from "@/components/ui/button";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("sl-SI", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function GuideArticleView({
  guide,
  related,
}: {
  guide: GuideArticle;
  related: GuideArticle[];
}) {
  return (
    <div>
      <div className="relative overflow-hidden rounded-[28px] border-[0.5px] border-[var(--color-border)] bg-[linear-gradient(160deg,#f3f6f5_0%,#ffffff_45%,#e4ece9_100%)] px-6 py-10 md:px-12 md:py-14">
        <div
          className="pointer-events-none absolute -right-10 top-0 h-48 w-48 rounded-full bg-[var(--color-accent)]/10 blur-2xl"
          aria-hidden
        />
        <nav className="relative text-sm text-[var(--color-text-secondary)]">
          <Link
            href="/nasveti/"
            className="font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
          >
            Nasveti
          </Link>
          <span aria-hidden> / </span>
          <span className="line-clamp-1">{guide.title}</span>
        </nav>

        <div className="relative mt-8 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--color-accent)]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)]">
              Vodnik
            </span>
            <span className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)] ring-1 ring-[var(--color-border)]">
              {guide.topic}
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--color-text-primary)] md:text-5xl md:leading-[1.1]">
            {guide.title}
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--color-text-secondary)]">
            <time dateTime={guide.datePublished}>
              {formatDate(guide.datePublished)}
            </time>
            <span aria-hidden>·</span>
            <span>{guide.readingMinutes} min branja</span>
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {guide.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[var(--color-text-secondary)] ring-1 ring-[var(--color-border)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14">
        <div>
          <div className="relative overflow-hidden rounded-[22px] border-[0.5px] border-[var(--color-accent)]/25 bg-[var(--color-accent)]/[0.06] p-6 md:p-8">
            <div
              className="absolute left-0 top-0 h-full w-1 bg-[var(--color-accent)]"
              aria-hidden
            />
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
              Kratek odgovor
            </p>
            <p className="mt-3 text-lg font-medium leading-relaxed tracking-[-0.01em] text-[var(--color-text-primary)] md:text-xl">
              {guide.directAnswer}
            </p>
          </div>

          <div className="mt-12 space-y-12">
            {guide.sections.map((section, index) => (
              <section
                key={section.heading}
                className="scroll-mt-28"
                id={`section-${index + 1}`}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-3xl font-bold text-[var(--color-accent)]/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-2xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
                    {section.heading}
                  </h2>
                </div>
                <div className="mt-4 space-y-4 border-l-[0.5px] border-[var(--color-border)] pl-6 md:pl-8">
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 48)}
                      className="text-base leading-[1.75] text-[var(--color-text-secondary)]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside className="mt-14 rounded-[22px] border-[0.5px] border-[var(--color-border)] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:p-8">
            <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
              Ključni poudarki
            </h2>
            <ul className="mt-5 space-y-3">
              {guide.takeaways.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/10 text-[11px] font-bold text-[var(--color-accent)]"
                    aria-hidden
                  >
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </aside>

          <p className="mt-8 text-xs leading-relaxed text-[var(--color-text-secondary)]">
            Vsebina je informativna in ne nadomešča individualnega zdravniškega
            nasveta. Izdelki Magu Shop so namenjeni vsakodnevnemu udobju, ne
            zdravljenju bolezni.
          </p>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[20px] border-[0.5px] border-[var(--color-border)] bg-white p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-secondary)]">
              V tem vodniku
            </p>
            <ol className="mt-4 space-y-2">
              {guide.sections.map((section, index) => (
                <li key={section.heading}>
                  <a
                    href={`#section-${index + 1}`}
                    className="block rounded-xl px-2 py-1.5 text-sm text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-background-subtle)] hover:text-[var(--color-accent)]"
                  >
                    {index + 1}. {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-[20px] bg-[var(--color-text-primary)] p-6 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/50">
              Naprej
            </p>
            <p className="mt-2 text-lg font-bold tracking-[-0.02em]">
              Poiščite pripomoček za svojo bolečino
            </p>
            <p className="mt-2 text-sm text-white/65">
              Gel kape, podpora za vrat, zapestnice – z 14-dnevnim vračilom.
            </p>
            <Link href="/trgovina/" className="mt-5 block">
              <Button
                fullWidth
                className="border-0 bg-white text-[var(--color-text-primary)] hover:bg-white/90"
              >
                V trgovino
              </Button>
            </Link>
          </div>

          <Link
            href="/nasveti/"
            className="inline-flex text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
          >
            ← Vsi nasveti
          </Link>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-20 border-t border-[var(--color-border)] pt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="section-label text-[var(--color-accent)]">
                Nadaljujte z branjem
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
                Podobni vodniki
              </h2>
            </div>
            <Link
              href="/nasveti/"
              className="hidden text-sm font-semibold text-[var(--color-accent)] sm:inline"
            >
              Vsi →
            </Link>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <GuideCard guide={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
