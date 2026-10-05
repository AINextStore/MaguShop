"use client";

import { useEffect, useState } from "react";
import { NEWSLETTER_OPEN_EVENT, NEWSLETTER_STORAGE_KEY } from "@/config/newsletter";
import { Button } from "@/components/ui/button";

type StoredState = {
  dismissedAt?: string;
  subscribedAt?: string;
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

  useEffect(() => {
    function onOpen() {
      if (readState().subscribedAt) return;
      setOpen(true);
    }

    window.addEventListener(NEWSLETTER_OPEN_EVENT, onOpen);

    const state = readState();
    let timer: number | undefined;
    if (!state.subscribedAt && !state.dismissedAt) {
      timer = window.setTimeout(() => setOpen(true), 18000);
    }

    return () => {
      window.removeEventListener(NEWSLETTER_OPEN_EVENT, onOpen);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  function dismiss() {
    if (status !== "done") {
      writeState({ ...readState(), dismissedAt: new Date().toISOString() });
    }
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
      const data = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) throw new Error(data.error ?? "Napaka pri prijavi.");

      writeState({ subscribedAt: new Date().toISOString() });
      setMessage(
        data.message ?? "Hvala. Kodo smo poslali na vaš e-naslov.",
      );
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Poskusite znova.");
    }
  }

  if (!open) return null;

  return (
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
            <p className="section-label text-[var(--color-accent)]">Novice</p>
            <h2
              id="newsletter-title"
              className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]"
            >
              Preverite e-pošto
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {message}
            </p>
            <Button fullWidth className="mt-5" onClick={dismiss}>
              Nadaljuj z nakupovanjem
            </Button>
          </div>
        ) : (
          <div className="pr-6">
            <p className="section-label text-[var(--color-accent)]">Novice</p>
            <h2
              id="newsletter-title"
              className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]"
            >
              Prijavite se na novice
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Vpišite e-pošto. Kodo prejmete po e-pošti, na strani je ne
              prikažemo.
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
                <p className="text-sm text-[var(--color-warning)]">{message}</p>
              )}
              <Button type="submit" fullWidth disabled={status === "loading"}>
                {status === "loading" ? "Pošiljam…" : "Prijavi me"}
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
  );
}
