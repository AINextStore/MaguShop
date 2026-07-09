import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "sale" | "new" | "default";
  className?: string;
}

const variants = {
  sale: "bg-gradient-to-r from-copper-600 to-rose-deep text-white shadow-sm shadow-copper-700/20",
  new: "bg-accent/15 text-brand-800 border border-accent/35",
  default: "bg-sage-50 text-brand-700 border border-sage-200/80",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
