import { siteConfig } from "@/config/site";

const trustItems = [
  {
    icon: "⭐",
    label: "Ocena kupcev",
    detail: `${siteConfig.stats.rating} / 5`,
  },
  {
    icon: "🚚",
    label: "Hitra dostava",
    detail: "1–2 delovna dni",
  },
  {
    icon: "↩️",
    label: "30 dni za vračilo",
    detail: "Brez skrbi",
  },
  {
    icon: "🔒",
    label: "Varno plačilo",
    detail: "SSL zaščita",
  },
  {
    icon: "🇸🇮",
    label: "Slovensko podjetje",
    detail: "Lokalna podpora",
  },
];

export function TrustStrip() {
  return (
    <div className="border-y border-stone-200/70 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6 lg:px-8">
        {trustItems.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 lg:flex-col lg:text-center"
          >
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50/80 text-lg ring-1 ring-brand-100/80 lg:mx-auto"
              aria-hidden
            >
              {item.icon}
            </span>
            <div className="min-w-0 lg:mt-1">
              <p className="text-sm font-semibold text-brand-900">{item.label}</p>
              <p className="mt-0.5 text-xs text-brand-400">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
