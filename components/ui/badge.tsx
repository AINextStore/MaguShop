import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "sale" | "new" | "default";
  className?: string;
}

const variants = {
  sale: "bg-[var(--color-warning)] text-white",
  new: "bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/25",
  default:
    "bg-[var(--color-background-subtle)] text-[var(--color-text-secondary)] border border-[var(--color-border)]",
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
