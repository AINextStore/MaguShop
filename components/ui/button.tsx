import { cn } from "@/lib/utils/cn";
import { forwardRef, type ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "glass" | "warm";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

const variants = {
  primary:
    "bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white shadow-lg shadow-brand-950/25 hover:from-brand-500 hover:via-brand-600 hover:to-brand-800 hover:shadow-brand-900/30 focus-visible:ring-accent/50 border border-brand-600/30",
  warm:
    "bg-gradient-to-br from-copper-500 via-copper-600 to-bronze text-white shadow-lg shadow-copper-700/25 hover:from-copper-400 hover:via-copper-500 hover:to-copper-700 focus-visible:ring-copper-300/50 border border-copper-500/30",
  secondary:
    "bg-surface text-brand-800 border border-stone-200/90 shadow-sm hover:bg-copper-50/50 hover:border-copper-200/80 focus-visible:ring-brand-300",
  ghost: "text-brand-700 hover:bg-sage-50/80 focus-visible:ring-brand-300",
  outline:
    "border border-brand-200/90 text-brand-700 bg-white/50 hover:bg-white hover:border-copper-300/60 hover:text-brand-800 focus-visible:ring-brand-300",
  glass:
    "glass text-brand-800 border border-white/80 shadow-sm hover:bg-white/95 focus-visible:ring-brand-300",
};

const sizes = {
  sm: "h-9 px-4 text-sm rounded-xl",
  md: "h-11 px-6 text-sm rounded-xl tracking-wide",
  lg: "h-14 px-9 text-[0.9375rem] font-semibold rounded-2xl tracking-wide",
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
        "inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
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
