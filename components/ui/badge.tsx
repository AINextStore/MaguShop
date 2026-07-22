import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "sale" | "new" | "default";
  className?: string;
}

const variants = {
  sale: "bg-[var(--color-warning)] text-white",
  new: "bg-[var(--color-background-subtle)] text-[var(--color-accent)] border border-[var(--color-border)]",
  default:
    "bg-[var(--color-background-subtle)] text-[var(--color-text-secondary)] border border-[var(--color-border)]",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[20px] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em]",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
