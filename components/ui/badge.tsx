import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "sale" | "new" | "default";
  className?: string;
}

const variants = {
<<<<<<< HEAD
  sale: "bg-[var(--color-warning)] text-white",
  new: "bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/25",
  default:
    "bg-[var(--color-background-subtle)] text-[var(--color-text-secondary)] border border-[var(--color-border)]",
=======
  sale: "bg-gradient-to-r from-copper-600 via-copper-500 to-rose-deep text-white shadow-md shadow-copper-700/25 ring-1 ring-white/20",
  new: "bg-accent/12 text-brand-800 border border-accent/30 shadow-sm",
  default: "bg-sage-50/90 text-brand-700 border border-sage-200/70 shadow-sm",
>>>>>>> 6def31d79e9c5cbd3289bc57d1516c4aee37f825
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-pill)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em]",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
