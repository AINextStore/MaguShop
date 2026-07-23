import { InlineIcon, type InlineIconName } from "@/components/ui/inline-icons";

const badges: Array<{ icon: InlineIconName; label: string }> = [
  { icon: "lock", label: "Varno plačilo" },
  { icon: "truck", label: "Hitra dostava" },
  { icon: "return", label: "14-dnevno vračilo" },
  { icon: "chat", label: "Podpora v slovenščini" },
];

export function TrustBadges() {
  return (
    <div className="border-y border-[var(--color-border)] bg-[var(--color-background-subtle)]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-4 py-8 sm:gap-12 sm:px-6 lg:px-8">
        {badges.map((badge) => (
          <div
            key={badge.label}
            className="flex items-center gap-2.5 text-sm text-[var(--color-text-secondary)]"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
              aria-hidden
            >
              <InlineIcon name={badge.icon} size={17} />
            </span>
            <span className="font-medium">{badge.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
