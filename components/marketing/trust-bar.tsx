import { socialStats, trustItems } from "@/config/trust";
import { Icon } from "@/components/ui/icon";

export function TrustBar() {
  return (
    <div className="border-y border-stone-200/60 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-center gap-6 sm:gap-10 lg:justify-start">
            {socialStats.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <p className="font-display text-xl font-bold tracking-tight text-brand-900 sm:text-2xl">
                  {stat.value}
                  {stat.suffix && (
                    <span className="text-base font-medium text-brand-400">
                      {stat.suffix}
                    </span>
                  )}
                </p>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-brand-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 lg:justify-end">
            {trustItems.map((item) => (
              <span
                key={item.label}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-50/80 px-3.5 py-2 text-xs font-medium text-brand-700 ring-1 ring-brand-100/80"
              >
                <Icon name={item.icon} size={14} className="text-brand-500" />
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
