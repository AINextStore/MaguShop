"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  guideTopics,
  type GuideArticle,
} from "@/content/guides/articles";
import { cn } from "@/lib/utils/cn";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("sl-SI", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function GuidesIndex({ guides }: { guides: GuideArticle[] }) {
  const [topic, setTopic] = useState<(typeof guideTopics)[number]["id"]>("all");

  const filtered = useMemo(() => {
    if (topic === "all") return guides;
    return guides.filter((g) => g.topic === topic);
  }, [guides, topic]);

  const [featured, ...rest] = filtered;

  return (
    <div>
      <div className="relative overflow-hidden rounded-[28px] border-[0.5px] border-[var(--color-border)] bg-[var(--color-text-primary)] px-6 py-10 text-white md:px-12 md:py-14">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(61,107,92,0.45),transparent_55%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[var(--color-accent)]/20 blur-3xl"
          aria-hidden
        />
        <div className="relative max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
            Magu nasveti
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] md:text-5xl">
            Jasni odgovori za dneve, ko boli
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">
            {guides.length} vodnikov o migreni, vratu, hrbtu in naravnem
            lajšanju – najprej kratek odgovor, nato razlaga. Informativno, ne
            kot nadomestilo za zdravnika.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {guideTopics.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTopic(t.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              topic === t.id
                ? "bg-[var(--color-accent)] text-white"
                : "bg-white text-[var(--color-text-secondary)] ring-1 ring-[var(--color-border)] hover:text-[var(--color-text-primary)]",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {featured && (
        <Link
          href={`/nasveti/${featured.slug}/`}
          className="group mt-10 grid overflow-hidden rounded-[24px] border-[0.5px] border-[var(--color-border)] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="relative min-h-[220px] bg-[linear-gradient(145deg,var(--color-accent)_0%,#1c332c_100%)] p-8 text-white md:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60">
              Izpostavljeno
            </p>
            <h2 className="mt-4 text-2xl font-bold tracking-[-0.02em] md:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-white/75 md:text-base">
              {featured.directAnswer}
            </p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white">
              Preberi vodnik
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </span>
          </div>
          <div className="flex flex-col justify-between bg-[var(--color-background-subtle)] p-8 md:p-10">
            <div className="flex flex-wrap gap-2">
              {featured.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[var(--color-accent)] ring-1 ring-[var(--color-border)]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-[var(--color-text-secondary)]">Objavljeno</dt>
                <dd className="mt-1 font-semibold text-[var(--color-text-primary)]">
                  {formatDate(featured.datePublished)}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--color-text-secondary)]">Branje</dt>
                <dd className="mt-1 font-semibold text-[var(--color-text-primary)]">
                  {featured.readingMinutes} min
                </dd>
              </div>
            </dl>
          </div>
        </Link>
      )}

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {rest.map((guide) => (
          <li key={guide.slug}>
            <GuideCard guide={guide} />
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-[var(--color-text-secondary)]">
          V tej temi še ni vodnikov.
        </p>
      )}
    </div>
  );
}

export function GuideCard({ guide }: { guide: GuideArticle }) {
  return (
    <Link
      href={`/nasveti/${guide.slug}/`}
      className="group flex h-full flex-col overflow-hidden rounded-[20px] border-[0.5px] border-[var(--color-border)] bg-white transition-all hover:-translate-y-0.5 hover:border-[var(--color-accent)]/35 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
    >
      <div className="h-1.5 w-full bg-[var(--color-accent)]/80" aria-hidden />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
          <span>{guide.topic}</span>
          <span>{guide.readingMinutes} min</span>
        </div>
        <h2 className="mt-3 text-lg font-bold leading-snug tracking-[-0.015em] text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-accent)]">
          {guide.title}
        </h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)] line-clamp-3">
          {guide.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
          <time
            dateTime={guide.datePublished}
            className="text-xs text-[var(--color-text-secondary)]"
          >
            {formatDate(guide.datePublished)}
          </time>
          <span className="text-sm font-semibold text-[var(--color-accent)]">
            Preberi →
          </span>
        </div>
      </div>
    </Link>
  );
}
