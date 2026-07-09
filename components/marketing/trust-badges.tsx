const badges = [
  { icon: "🔒", label: "Varno plačilo" },
  { icon: "📦", label: "Hitra dostava" },
  { icon: "↩️", label: "Enostavno vračilo" },
  { icon: "💬", label: "Podpora strankam" },
];

export function TrustBadges() {
  return (
    <div className="border-y border-stone-200/60 bg-gradient-to-r from-brand-50/30 via-surface to-copper-50/25 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-4 py-8 sm:gap-12 sm:px-6 lg:px-8">
        {badges.map((badge) => (
          <div
            key={badge.label}
            className="flex items-center gap-2.5 text-sm text-brand-500"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-base"
              aria-hidden
            >
              {badge.icon}
            </span>
            <span className="font-medium">{badge.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
