"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { DemoStep, DemoVisualId, ProductDemo } from "@/config/product-demos";
import { cn } from "@/lib/utils/cn";

const STEP_MS = 3200;

export function ProductUsagePresentation({
  demo,
  productImage,
}: {
  demo: ProductDemo;
  /** Fallback product photo for media-less frames */
  productImage?: string;
}) {
  return (
    <div className="mt-16 space-y-16 md:mt-20">
      <UsageSequence demo={demo} productImage={productImage} />
      <BeforeAfterSection demo={demo} />
    </div>
  );
}

function UsageSequence({
  demo,
  productImage,
}: {
  demo: ProductDemo;
  productImage?: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const step = demo.sequence[index];

  useEffect(() => {
    if (paused || demo.media?.type === "video") return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % demo.sequence.length);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [paused, demo.sequence.length, demo.media?.type]);

  return (
    <section aria-labelledby="usage-demo-title">
      <header className="max-w-2xl">
        <p className="section-label text-[var(--color-accent)]">Demo uporabe</p>
        <h2
          id="usage-demo-title"
          className="section-title mt-2 text-[var(--color-text-primary)]"
        >
          {demo.title}
        </h2>
        <p className="mt-3 text-base leading-[1.7] text-[var(--color-text-secondary)]">
          {demo.subtitle}
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div
          className="relative overflow-hidden rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-[var(--color-background-subtle)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {demo.media?.type === "video" ? (
            <video
              className="aspect-[4/3] w-full object-cover"
              controls
              playsInline
              poster={demo.media.poster}
              src={demo.media.src}
            />
          ) : demo.media?.type === "gif" || demo.media?.type === "image" ? (
            <div className="relative aspect-[4/3]">
              <Image
                src={demo.media.src}
                alt={demo.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                unoptimized={demo.media.type === "gif"}
              />
            </div>
          ) : (
            <div className="relative aspect-[4/3]">
              <DemoFrame
                step={step}
                productImage={step.imageSrc ?? productImage}
                active
              />
              <div className="absolute bottom-0 left-0 right-0 flex gap-1 p-3">
                {demo.sequence.map((s, i) => (
                  <button
                    key={s.label}
                    type="button"
                    aria-label={`Korak ${i + 1}: ${s.title}`}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "h-1 flex-1 rounded-full transition-colors",
                      i === index
                        ? "bg-[var(--color-accent)]"
                        : "bg-[var(--color-text-primary)]/15",
                    )}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <ol className="space-y-3">
          {demo.sequence.map((s, i) => {
            const active = i === index;
            return (
              <li key={s.label}>
                <button
                  type="button"
                  onClick={() => {
                    setIndex(i);
                    setPaused(true);
                  }}
                  className={cn(
                    "w-full rounded-[16px] border-[0.5px] p-4 text-left transition-colors",
                    active
                      ? "border-[var(--color-accent)] bg-[var(--color-accent)]/5"
                      : "border-[var(--color-border)] bg-white hover:border-[var(--color-accent)]/35",
                  )}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold",
                        active
                          ? "bg-[var(--color-accent)] text-white"
                          : "bg-[var(--color-background-subtle)] text-[var(--color-accent)]",
                      )}
                    >
                      {s.label}
                    </span>
                    <div>
                      <h3 className="font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                        {s.text}
                      </p>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {!demo.media && (
        <p className="mt-4 text-xs text-[var(--color-text-secondary)]">
          Premaknite miško nad predogled, da ustavite samodejno predvajanje
          korakov.
        </p>
      )}
    </section>
  );
}

function BeforeAfterSection({ demo }: { demo: ProductDemo }) {
  const { before, after } = demo.beforeAfter;

  return (
    <section aria-labelledby="before-after-title">
      <header className="max-w-2xl">
        <p className="section-label text-[var(--color-accent)]">
          Pred / po
        </p>
        <h2
          id="before-after-title"
          className="section-title mt-2 text-[var(--color-text-primary)]"
        >
          Kaj se spremeni v rutini
        </h2>
        <p className="mt-3 text-base leading-[1.7] text-[var(--color-text-secondary)]">
          Ni obljuba ozdravitve – gre za jasen kontrast med stanjem brez pripomočka
          in uporabo v vsakdanu.
        </p>
      </header>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <JourneyCard
          tone="before"
          title={before.title}
          points={before.points}
        />
        <JourneyCard
          tone="after"
          title={after.title}
          points={after.points}
        />
      </div>
    </section>
  );
}

function JourneyCard({
  tone,
  title,
  points,
}: {
  tone: "before" | "after";
  title: string;
  points: string[];
}) {
  const isAfter = tone === "after";
  return (
    <div
      className={cn(
        "rounded-[18px] border-[0.5px] p-6 md:p-8",
        isAfter
          ? "border-[var(--color-accent)]/30 bg-[var(--color-accent)]/5"
          : "border-[var(--color-border)] bg-white",
      )}
    >
      <p
        className={cn(
          "text-[11px] font-semibold uppercase tracking-wider",
          isAfter
            ? "text-[var(--color-accent)]"
            : "text-[var(--color-text-secondary)]",
        )}
      >
        {isAfter ? "Z izdelkom" : "Brez izdelka"}
      </p>
      <h3 className="mt-2 text-xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">
        {points.map((point) => (
          <li
            key={point}
            className="flex gap-3 text-sm leading-relaxed text-[var(--color-text-secondary)]"
          >
            <span
              className={cn(
                "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                isAfter
                  ? "bg-[var(--color-accent)]"
                  : "bg-[var(--color-text-secondary)]/40",
              )}
              aria-hidden
            />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DemoFrame({
  step,
  productImage,
  active,
}: {
  step: DemoStep;
  productImage?: string;
  active?: boolean;
}) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(61,107,92,0.08),transparent_65%)] p-8 transition-opacity duration-500",
        active ? "opacity-100" : "opacity-0",
      )}
    >
      <div className="relative mb-6 flex h-44 w-full max-w-sm items-center justify-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-[28px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] ring-1 ring-[var(--color-border)]">
          <VisualIcon id={step.visual} />
        </div>
        {productImage && (
          <div className="absolute -bottom-1 -right-1 h-16 w-16 overflow-hidden rounded-2xl border-[0.5px] border-[var(--color-border)] bg-white shadow-md sm:right-8">
            <Image
              src={productImage}
              alt=""
              fill
              className="object-contain p-1.5"
              sizes="64px"
            />
          </div>
        )}
      </div>
      <p className="text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
        Korak {step.label}
      </p>
      <p className="mt-2 text-center text-lg font-bold text-[var(--color-text-primary)]">
        {step.title}
      </p>
    </div>
  );
}

function VisualIcon({ id }: { id: DemoVisualId }) {
  const common = "text-[var(--color-accent)]";
  switch (id) {
    case "freeze":
      return (
        <svg width="72" height="72" viewBox="0 0 24 24" className={common} aria-hidden>
          <path
            d="M12 2v20M5 6.5l14 11M5 17.5l14-11"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "wear-cap":
      return (
        <svg width="72" height="72" viewBox="0 0 24 24" className={common} aria-hidden>
          <path
            d="M4 14c1.5-4 4-6 8-6s6.5 2 8 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M3 15.5h18"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "rest-dark":
      return (
        <svg width="72" height="72" viewBox="0 0 24 24" className={common} aria-hidden>
          <path
            d="M12 3a9 9 0 1 0 9 9c0-4-4-5-5.5-8A6 6 0 0 1 12 3z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "open-clasp":
      return (
        <svg width="72" height="72" viewBox="0 0 24 24" className={common} aria-hidden>
          <path
            d="M7 8h7a4 4 0 0 1 0 8H7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="17" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case "fit-wrist":
      return (
        <svg width="72" height="72" viewBox="0 0 24 24" className={common} aria-hidden>
          <rect
            x="7"
            y="4"
            width="10"
            height="16"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
    case "wear-day":
      return (
        <svg width="72" height="72" viewBox="0 0 24 24" className={common} aria-hidden>
          <circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "wrap-neck":
      return (
        <svg width="72" height="72" viewBox="0 0 24 24" className={common} aria-hidden>
          <circle cx="12" cy="6" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M7 14c1.5-2.5 3.2-3.5 5-3.5s3.5 1 5 3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M6 16.5h12"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "adjust-fit":
      return (
        <svg width="72" height="72" viewBox="0 0 24 24" className={common} aria-hidden>
          <path
            d="M8 12h8M12 8v8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "ease":
    default:
      return (
        <svg width="72" height="72" viewBox="0 0 24 24" className={common} aria-hidden>
          <path
            d="M4 14c2-4 5-6 8-6s6 2 8 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M8 17h8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
