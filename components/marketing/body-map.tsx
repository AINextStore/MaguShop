"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { BodyMapFigure } from "@/components/marketing/body-map-figure";
import { Icon, type IconName } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/ui/container";
import { bodyParts } from "@/config/body-parts";
import { cn } from "@/lib/utils/cn";

export function BodyMap() {
  const router = useRouter();
  const [active, setActive] = useState<string | null>(null);

  const labels = useMemo(
    () =>
      Object.fromEntries(
        bodyParts.map((p) => [p.id, { label: p.label, description: p.description }]),
      ),
    [],
  );

  const handleZoneClick = useCallback(
    (id: string) => {
      const part = bodyParts.find((p) => p.id === id);
      if (!part) return;
      setActive(id);
      router.push(part.href);
    },
    [router],
  );

  const handleZoneKeyDown = useCallback(
    (id: string, e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleZoneClick(id);
      }
    },
    [handleZoneClick],
  );

  return (
    <section id="body-map" className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 premium-page" aria-hidden />
      <Container className="relative">
        <SectionHeader
          label="Interaktivni vodnik"
          title="Kje vas boli?"
          description="Kliknite na del telesa in poiščite rešitve, prilagojene vaši telesni težavi."
        />

        <div className="mt-16 grid min-w-0 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto flex w-full min-w-0 max-w-md justify-center lg:sticky lg:top-28">
            <div className="card-premium relative w-full rounded-[2.5rem] p-6 md:p-10">
              <div
                className="pointer-events-none absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--sage-300)_14%,transparent),transparent_70%)]"
                aria-hidden
              />
              <BodyMapFigure
                activeId={active}
                onZoneEnter={setActive}
                onZoneClick={handleZoneClick}
                onZoneKeyDown={handleZoneKeyDown}
                ariaLabel={(_, label, description) => `${label} – ${description}`}
                labels={labels}
              />
              <p className="relative mt-2 text-center text-xs font-medium uppercase tracking-widest text-brand-400">
                Kliknite označeno območje
              </p>
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            {bodyParts.map((part) => {
              const isActive = active === part.id;
              return (
                <Link
                  key={part.id}
                  href={part.href}
                  onMouseEnter={() => setActive(part.id)}
                  onMouseLeave={() => setActive(null)}
                  className={cn(
                    "group flex min-w-0 items-center gap-4 rounded-2xl border p-5 transition-all duration-300",
                    isActive
                      ? "card-premium border-brand-300 md:scale-[1.02]"
                      : "border-brand-100/80 bg-white/70 hover:border-brand-200 hover:bg-white",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg transition-colors",
                      isActive
                        ? "bg-brand-700 text-white shadow-md shadow-brand-900/15"
                        : "bg-brand-50 text-brand-600 group-hover:bg-brand-100",
                    )}
                  >
                    <BodyIcon id={part.id} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-semibold text-brand-900">
                      {part.label}
                    </p>
                    <p className="mt-0.5 truncate text-sm text-brand-500">
                      {part.description}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "text-brand-400 transition-transform group-hover:translate-x-1",
                      isActive && "text-brand-700",
                    )}
                    aria-hidden
                  >
                    →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

function BodyIcon({ id }: { id: string }) {
  const icons: Record<string, IconName> = {
    head: "activity",
    neck: "activity",
    shoulders: "activity",
    stress: "moon",
    back: "activity",
    legs: "activity",
    general: "target",
  };
  const name = icons[id] ?? "target";
  return <Icon name={name} size={20} />;
}
