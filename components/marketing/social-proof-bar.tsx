import { siteConfig } from "@/config/site";

const stats = [
  { value: siteConfig.stats.customers, label: "Zadovoljnih kupcev" },
  { value: `${siteConfig.stats.rating}★`, label: "Povprečna ocena" },
  { value: siteConfig.stats.countries, label: "Držav dostave" },
  { value: "1–2 dni", label: "Čas pošiljanja" },
];

export function SocialProofBar() {
  return (
    <div className="border-y border-stone-200/70 bg-gradient-to-r from-surface via-sage-50/40 to-copper-50/30 backdrop-blur-sm">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 sm:grid-cols-4 sm:px-6 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-2xl font-bold tracking-tight text-brand-800 md:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-widest text-copper-600/80">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
