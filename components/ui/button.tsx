import { cn } from "@/lib/utils/cn";
import { forwardRef, type ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "glass" | "warm";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

const variants = {
  primary:
    "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)] focus-visible:ring-[var(--color-accent)]/40 border border-transparent",
  warm:
    "bg-[var(--color-warning)] text-white hover:bg-[#963f35] focus-visible:ring-[var(--color-warning)]/40 border border-transparent",
  secondary:
    "bg-[var(--color-background-subtle)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:bg-white focus-visible:ring-[var(--color-accent)]/30",
  ghost:
    "text-[var(--color-text-primary)] hover:bg-[var(--color-background-subtle)] focus-visible:ring-[var(--color-accent)]/30",
  outline:
    "border border-[var(--color-border)] text-[var(--color-text-primary)] bg-white hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:ring-[var(--color-accent)]/30",
  glass:
    "glass text-[var(--color-text-primary)] border border-[var(--color-border)] hover:bg-white focus-visible:ring-[var(--color-accent)]/30",
};

const sizes = {
  sm: "h-9 px-4 text-sm rounded-[var(--radius-button)]",
  md: "h-11 px-6 text-sm rounded-[var(--radius-button)]",
  lg: "h-12 px-8 text-[0.9375rem] font-semibold rounded-[var(--radius-button)]",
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
        "inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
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
