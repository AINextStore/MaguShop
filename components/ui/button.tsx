import { cn } from "@/lib/utils/cn";
import { forwardRef, type ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "glass" | "warm";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

const variants = {
  primary:
    "bg-[var(--color-accent)] text-white border-0 hover:bg-[var(--color-accent-hover)] focus-visible:ring-[var(--color-accent)]/40",
  warm:
    "bg-[var(--color-accent)] text-white border-0 hover:bg-[var(--color-accent-hover)] focus-visible:ring-[var(--color-accent)]/40",
  secondary:
    "bg-[var(--color-background-subtle)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:bg-white focus-visible:ring-[var(--color-accent)]/30",
  ghost:
    "text-[var(--color-text-primary)] hover:bg-[var(--color-background-subtle)] focus-visible:ring-[var(--color-accent)]/30",
  outline:
    "border border-[var(--color-border)] text-[var(--color-text-primary)] bg-white hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:ring-[var(--color-accent)]/30",
  glass:
    "bg-white/90 text-[var(--color-text-primary)] border border-[var(--color-border)] hover:bg-white focus-visible:ring-[var(--color-accent)]/30",
};

const sizes = {
  sm: "h-9 px-4 text-sm rounded-xl font-semibold",
  md: "h-11 px-6 text-sm rounded-xl font-semibold",
  lg: "h-12 px-6 text-[0.9375rem] rounded-xl font-semibold",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      fullWidth,
      disabled,
      children,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  ),
);

Button.displayName = "Button";
