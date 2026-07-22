import { cn } from "@/lib/utils/cn";

interface ProgressBarProps {
  value: number;
  max?: number;
  variant?: "accent" | "warning";
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  variant = "accent",
  className,
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <div className={cn("progress-track", className)} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
      <div
        className={cn(
          "progress-fill",
          variant === "warning" && "progress-fill-warning",
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
