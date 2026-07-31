"use client";

import { useEffect, useState } from "react";
import {
  NEWSLETTER_COUPON_CODE,
  NEWSLETTER_DISCOUNT_PERCENT,
  NEWSLETTER_STORAGE_KEY,
} from "@/config/newsletter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

type StoredState = {
  dismissedAt?: string;
  subscribedAt?: string;
  coupon?: string;
};

function readState(): StoredState {
  try {
    const raw = localStorage.getItem(NEWSLETTER_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredState) : {};
  } catch {
    return {};
  }
}

function writeState(state: StoredState) {
  localStorage.setItem(NEWSLETTER_STORAGE_KEY, JSON.stringify(state));
}

export function NewsletterCapture() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [coupon, setCoupon] = useState(NEWSLETTER_COUPON_CODE);

  useEffect(() => {
    const state = readState();
    if (state.subscribedAt || state.dismissedAt) return;

    const timer = window.setTimeout(() => setOpen(true), 18000);
    return () => window.clearTimeout(timer);
  }, []);

  function dismiss() {
    writeState({ ...readState(), dismissedAt: new Date().toISOString() });
    setOpen(false);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "popup" }),
      });
      const data = (await res.json()) as {
        error?: string;
        message?: string;
        coupon?: string;
      };
      if (!res.ok) throw new Error(data.error ?? "Napaka pri prijavi.");

      const code = data.coupon ?? NEWSLETTER_COUPON_CODE;
      setCoupon(code);
      setMessage(
        data.message ??
          `Hvala! Uporabite kodo ${code} za ${NEWSLETTER_DISCOUNT_PERCENT} % popust.`,
      );
      writeState({
        subscribedAt: new Date().toISOString(),
        coupon: code,
      });
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error ? err.message : "Poskusite znova.",
      );
    }
  }

  return (
    <>
      <NewsletterInline />

      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/40 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="newsletter-title"
        >
          <div className="relative w-full max-w-md overflow-hidden rounded-[20px] border-[0.5px] border-[var(--color-border)] bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.18)] md:p-8">
            <button
              type="button"
              onClick={dismiss}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-background-subtle)] hover:text-[var(--color-text-primary)]"
              aria-label="Zapri"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            {status === "done" ? (
              <div className="pr-6">
                <p className="section-label text-[var(--color-accent)]">
                  Uspešno
                </p>
                <h2
                  id="newsletter-title"
                  className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]"
                >
                  Vaša koda je pripravljena
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {message}
                </p>
                <p className="mt-5 rounded-[14px] bg-[var(--color-accent)]/10 px-4 py-3 text-center font-mono text-xl font-bold tracking-wide text-[var(--color-accent)]">
                  {coupon}
                </p>
                <Button fullWidth className="mt-5" onClick={dismiss}>
                  Nadaljuj z nakupovanjem
                </Button>
              </div>
            ) : (
              <div className="pr-6">
                <p className="section-label text-[var(--color-accent)]">
                  Prvi nakup
                </p>
                <h2
                  id="newsletter-title"
                  className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]"
                >
                  {NEWSLETTER_DISCOUNT_PERCENT} % popust za nove kupce
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  Vpišite e-pošto in prejmite kodo {NEWSLETTER_COUPON_CODE} za
                  prvi nakup – plus nasvete za lajšanje bolečin.
                </p>

                <form onSubmit={(e) => void submit(e)} className="mt-6 space-y-3">
                  <label className="block">
                    <span className="sr-only">E-pošta</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vas@email.si"
                      className="w-full rounded-[14px] border-[0.5px] border-[var(--color-border)] bg-[var(--color-background-subtle)] px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent)]"
                    />
                  </label>
                  {status === "error" && (
                    <p className="text-sm text-[var(--color-warning)]">
                      {message}
                    </p>
                  )}
                  <Button
                    type="submit"
                    fullWidth
                    disabled={status === "loading"}
                  >
                    {status === "loading"
                      ? "Pošiljam…"
                      : `Želim ${NEWSLETTER_DISCOUNT_PERCENT} % popust`}
                  </Button>
                </form>
                <button
                  type="button"
                  onClick={dismiss}
                  className="mt-3 w-full text-center text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                >
                  Ne zdaj
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function NewsletterInline() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "inline-footer" }),
      });
      const data = (await res.json()) as {
        error?: string;
        message?: string;
        coupon?: string;
      };
      if (!res.ok) throw new Error(data.error ?? "Napaka");
      writeState({
        subscribedAt: new Date().toISOString(),
        coupon: data.coupon ?? NEWSLETTER_COUPON_CODE,
      });
      setMessage(
        data.message ??
          `Koda ${data.coupon ?? NEWSLETTER_COUPON_CODE} je vaša.`,
      );
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Poskusite znova.");
    }
  }

  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-background-subtle)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
        <div className="max-w-md">
          <p className="section-label text-[var(--color-accent)]">Novice</p>
          <h2 className="mt-2 text-xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
            {NEWSLETTER_DISCOUNT_PERCENT} % ob prvem naročilu
          </h2>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            E-pošta + koda {NEWSLETTER_COUPON_CODE}. Brez vsiljive pošte.
          </p>
        </div>

        {status === "done" ? (
          <p className="text-sm font-medium text-[var(--color-accent)]">
            {message}
          </p>
        ) : (
          <form
            onSubmit={(e) => void submit(e)}
            className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vas@email.si"
              className={cn(
                "min-w-0 flex-1 rounded-[14px] border-[0.5px] border-[var(--color-border)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]",
              )}
            />
            <Button type="submit" disabled={status === "loading"}>
              {status === "loading" ? "…" : "Pridobi kodo"}
            </Button>
          </form>
        )}
        {status === "error" && (
          <p className="text-sm text-[var(--color-warning)]">{message}</p>
        )}
      </div>
    </section>
  );
}
