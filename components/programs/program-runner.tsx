"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  breathPatternFromStep,
  breathPhase,
  breathPhaseSeconds,
  formatClock,
  formatDuration,
  type Program,
} from "@/lib/programs";
import { ProgramDisclaimer } from "./disclaimer";

type Phase = "idle" | "run" | "done";

export function ProgramRunner({ program }: { program: Program }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [stepIndex, setStepIndex] = useState(0);
  const [remaining, setRemaining] = useState<number | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const liveId = useId();
  const step = program.steps[stepIndex];
  const breath = step ? breathPatternFromStep(step) : null;
  const elapsed =
    step?.seconds != null && remaining != null ? step.seconds - remaining : 0;

  const stepSeconds = phase === "run" ? step?.seconds : undefined;

  useEffect(() => {
    if (phase !== "run" || stepSeconds == null) return;
    const endsAt = Date.now() + stepSeconds * 1000;
    const timer = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setRemaining(next);
      if (next === 0) window.clearInterval(timer);
    }, 200);
    return () => window.clearInterval(timer);
  }, [phase, stepIndex, stepSeconds]);

  useEffect(() => {
    if (phase === "idle") return;
    headingRef.current?.focus();
  }, [phase, stepIndex]);

  useEffect(() => {
    if (phase === "idle") return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setPhase("idle");
      }
      if (event.key === "ArrowRight" && phase === "run") {
        event.preventDefault();
        goNext();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function start() {
    const first = program.steps[0];
    setStepIndex(0);
    setRemaining(first?.seconds ?? null);
    setPhase("run");
  }

  function goNext() {
    const nextIndex = stepIndex + 1;
    if (nextIndex >= program.steps.length) {
      setPhase("done");
      setRemaining(null);
      return;
    }
    setStepIndex(nextIndex);
    setRemaining(program.steps[nextIndex]?.seconds ?? null);
  }

  function stop() {
    setPhase("idle");
    setRemaining(null);
  }

  return (
    <div>
      <p className="section-label text-[var(--color-accent)]">
        {formatDuration(program.durationMinutes)}
      </p>
      <h1
        ref={phase === "idle" ? undefined : headingRef}
        tabIndex={phase === "idle" ? undefined : -1}
        className="mt-3 text-4xl font-bold tracking-[-0.03em] text-[var(--color-text-primary)] outline-none md:text-5xl"
      >
        {phase === "done" ? "Končano" : program.title}
      </h1>
      {phase === "idle" && (
        <p className="mt-4 max-w-xl text-base leading-[1.7] text-[var(--color-text-secondary)]">
          {program.summary}
        </p>
      )}
      <div className="mt-6">
        <ProgramDisclaimer />
      </div>

      {phase === "idle" && (
        <>
          <ol className="mt-10 space-y-4">
            {program.steps.map((item, index) => (
              <li key={item.text} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/10 text-sm font-bold text-[var(--color-accent)]">
                  {index + 1}
                </span>
                <p className="pt-1 text-base leading-relaxed text-[var(--color-text-primary)]">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
          {program.note && (
            <p className="mt-6 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {program.note}
            </p>
          )}
          <button
            type="button"
            onClick={start}
            className="mt-10 inline-flex h-12 min-w-12 items-center justify-center rounded-xl bg-[var(--color-accent)] px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            Začni
          </button>
        </>
      )}

      {phase === "run" && step && (
        <div className="mt-10" aria-live="polite" aria-atomic="true" id={liveId}>
          <p className="text-sm font-semibold text-[var(--color-text-secondary)]">
            Korak {stepIndex + 1} od {program.steps.length}
          </p>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mt-3 text-2xl font-bold tracking-[-0.03em] text-[var(--color-text-primary)] outline-none"
          >
            {step.text}
          </h2>

          {remaining != null && (
            <p className="mt-8 font-bold tabular-nums tracking-[-0.04em] text-[var(--color-text-primary)] text-6xl md:text-7xl">
              {formatClock(remaining)}
            </p>
          )}

          {breath && (
            <BreathMark
              label={breathPhase(Math.max(0, elapsed), breath)}
              durationSeconds={breathPhaseSeconds(Math.max(0, elapsed), breath)}
            />
          )}

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={goNext}
              aria-keyshortcuts="ArrowRight"
              className="inline-flex h-12 min-w-12 items-center justify-center rounded-xl bg-[var(--color-accent)] px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              Naprej
            </button>
            <button
              type="button"
              onClick={stop}
              aria-keyshortcuts="Escape"
              className="inline-flex h-12 min-w-12 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white px-6 text-[0.9375rem] font-semibold text-[var(--color-text-primary)]"
            >
              Prekini
            </button>
          </div>
        </div>
      )}

      {phase === "done" && (
        <div className="mt-10" aria-live="polite">
          <button
            type="button"
            onClick={stop}
            className="inline-flex h-12 min-w-12 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white px-6 text-[0.9375rem] font-semibold text-[var(--color-text-primary)]"
          >
            Prekini
          </button>
        </div>
      )}

      <style>{`
        @keyframes magu-inhale {
          from { transform: scale(0.72); }
          to { transform: scale(1); }
        }
        @keyframes magu-exhale {
          from { transform: scale(1); }
          to { transform: scale(0.72); }
        }
        @media (prefers-reduced-motion: reduce) {
          .magu-breath-orb { animation: none !important; }
        }
      `}</style>
    </div>
  );
}

function BreathMark({
  label,
  durationSeconds,
}: {
  label: "Vdih" | "Izdih";
  durationSeconds: number;
}) {
  const animation =
    label === "Vdih"
      ? `magu-inhale ${durationSeconds}s ease-in-out forwards`
      : `magu-exhale ${durationSeconds}s ease-in-out forwards`;

  return (
    <div className="mt-8 flex items-center gap-4">
      <span
        key={`${label}-${durationSeconds}`}
        aria-hidden
        className="magu-breath-orb block h-16 w-16 rounded-full bg-[var(--color-accent)]/20 motion-reduce:transform-none"
        style={{ animation }}
      />
      <p className="text-lg font-semibold text-[var(--color-text-primary)]">{label}</p>
    </div>
  );
}
