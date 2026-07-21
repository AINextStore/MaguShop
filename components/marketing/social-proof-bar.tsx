import { siteConfig } from "@/config/site";

const stats = [
  { value: siteConfig.stats.customers, suffix: "", label: "Zadovoljnih kupcev" },
  { value: siteConfig.stats.rating, suffix: "/ 5", label: "Povprečna ocena" },
  { value: "1–2", suffix: " dni", label: "Čas pošiljanja" },
  { value: "100", suffix: "%", label: "Naravne metode" },
];

export function SocialProofBar() {
  return (
    <div className="border-b border-stone-200/60 bg-brand-50/30">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-8 sm:grid-cols-4 sm:px-6 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-xl font-bold tracking-tight text-brand-800 md:text-2xl">
              {stat.value}
              {stat.suffix && (
                <span className="text-base font-medium text-brand-400">
                  {stat.suffix}
                </span>
              )}
            </p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-brand-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
