"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import {
  CONSENT_OPEN_EVENT,
  readConsent,
  saveConsent,
  subscribeConsent,
  type ConsentChoice,
} from "@/lib/consent";

/** Server render and first paint: treat the choice as made, so nothing flashes. */
const UNKNOWN = "unknown";

function consentSnapshot(): ConsentChoice | "none" {
  return readConsent() ?? "none";
}

export function CookieConsent() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    consentSnapshot,
    () => UNKNOWN,
  );
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(CONSENT_OPEN_EVENT, open);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open);
  }, []);

  if (consent === UNKNOWN) return null;
  if (consent !== "none" && !reopened) return null;

  function choose(choice: ConsentChoice) {
    saveConsent(choice);
    setReopened(false);
  }

  return (
    <section
      role="region"
      aria-label="Piškotki"
      className="fixed inset-x-0 bottom-0 z-[70] px-3 pb-3 sm:px-6 sm:pb-6"
    >
      <div className="mx-auto max-w-3xl rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.16)] sm:p-6">
        <h2 className="text-base font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
          Piškotki
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          Nujni piškotki skrbijo za košarico in oddajo naročila, zato so vedno
          vključeni. Z vašim dovoljenjem si v brskalniku zapomnimo še nazadnje
          ogledane izdelke. Analitičnih in oglaševalskih piškotkov ne
          uporabljamo.{" "}
          <Link
            href="/piskotki/"
            className="font-semibold text-[var(--color-accent)] underline-offset-2 hover:underline"
          >
            Več o piškotkih
          </Link>
        </p>
        {consent !== "none" && (
          <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
            Trenutna izbira:{" "}
            {consent === "all" ? "vsi piškotki" : "samo nujni piškotki"}.
          </p>
        )}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <Button variant="outline" onClick={() => choose("necessary")}>
            Samo nujni
          </Button>
          <Button onClick={() => choose("all")}>Sprejmi vse</Button>
        </div>
      </div>
    </section>
  );
}
