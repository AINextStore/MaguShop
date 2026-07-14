import { cn } from "@/lib/utils/cn";

export type IconName =
  | "star"
  | "truck"
  | "return"
  | "lock"
  | "leaf"
  | "zap"
  | "target"
  | "check"
  | "message"
  | "package"
  | "clock"
  | "mail"
  | "map-pin"
  | "credit-card"
  | "banknote"
  | "snowflake"
  | "moon"
  | "activity"
  | "refresh";

interface IconProps {
  name: IconName;
  className?: string;
  size?: number;
  strokeWidth?: number;
  filled?: boolean;
}

function strokeProps(strokeWidth: number) {
  return {
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
}

export function Icon({
  name,
  className,
  size = 18,
  strokeWidth = 1.75,
  filled = false,
}: IconProps) {
  const s = strokeProps(strokeWidth);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      className={cn("shrink-0", className)}
      aria-hidden
    >
      {name === "star" && (
        <path
          d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.8 7.2 17l.9-5.4L4.2 7.7l5.4-.8L12 2z"
          {...(filled ? {} : s)}
        />
      )}
      {name === "truck" && (
        <>
          <path d="M3 7h11v8H3V7z" {...s} />
          <path d="M14 10h4l3 3v2h-7v-5z" {...s} />
          <circle cx="7" cy="17" r="2" {...s} />
          <circle cx="18" cy="17" r="2" {...s} />
        </>
      )}
      {name === "return" && (
        <>
          <path d="M4 7h11a4 4 0 0 1 0 8H7" {...s} />
          <path d="M7 11 4 7l3-4" {...s} />
        </>
      )}
      {name === "lock" && (
        <>
          <rect x="5" y="11" width="14" height="10" rx="2" {...s} />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" {...s} />
        </>
      )}
      {name === "leaf" && (
        <path
          d="M11 20C6 16 4 10 5 5c5-1 11 1 15 6-5 1-9 5-9 9zM12 12c-2 3-4 5-7 6"
          {...s}
        />
      )}
      {name === "zap" && (
        <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" {...s} />
      )}
      {name === "target" && (
        <>
          <circle cx="12" cy="12" r="8" {...s} />
          <circle cx="12" cy="12" r="4" {...s} />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2" {...s} />
        </>
      )}
      {name === "check" && <path d="M5 13l4 4L19 7" {...s} />}
      {name === "message" && (
        <path d="M21 12a8 8 0 0 1-8 8H7l-4 3v-4a8 8 0 0 1-1-7 8 8 0 1 1 16 0z" {...s} />
      )}
      {name === "package" && (
        <>
          <path d="M12 3 21 8v8l-9 5-9-5V8l9-5z" {...s} />
          <path d="M12 12 21 8M12 12v9M12 12 3 8" {...s} />
        </>
      )}
      {name === "clock" && (
        <>
          <circle cx="12" cy="12" r="8" {...s} />
          <path d="M12 8v4l3 2" {...s} />
        </>
      )}
      {name === "mail" && (
        <>
          <rect x="3" y="6" width="18" height="12" rx="2" {...s} />
          <path d="m3 8 9 6 9-6" {...s} />
        </>
      )}
      {name === "map-pin" && (
        <>
          <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" {...s} />
          <circle cx="12" cy="11" r="2" {...s} />
        </>
      )}
      {name === "credit-card" && (
        <>
          <rect x="3" y="6" width="18" height="12" rx="2" {...s} />
          <path d="M3 10h18" {...s} />
        </>
      )}
      {name === "banknote" && (
        <>
          <rect x="3" y="7" width="18" height="10" rx="2" {...s} />
          <circle cx="12" cy="12" r="2" {...s} />
        </>
      )}
      {name === "snowflake" && (
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" {...s} />
      )}
      {name === "moon" && (
        <path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z" {...s} />
      )}
      {name === "activity" && (
        <path d="M22 12H18l-3 7-4-14-3 7H2" {...s} />
      )}
      {name === "refresh" && (
        <>
          <path d="M21 12a9 9 0 0 1-15 6.7L3 16" {...s} />
          <path d="M3 7v4h4M3 12a9 9 0 0 1 15-6.7L21 8" {...s} />
          <path d="M21 11V7h-4" {...s} />
        </>
      )}
    </svg>
  );
}

interface StarRatingProps {
  rating: number;
  max?: number;
  className?: string;
  size?: number;
}

export function StarRating({
  rating,
  max = 5,
  className,
  size = 14,
}: StarRatingProps) {
  const filled = Math.min(max, Math.max(0, Math.round(rating)));

  return (
    <span className={cn("inline-flex items-center gap-0.5", className)}>
      {Array.from({ length: max }, (_, index) => (
        <Icon
          key={index}
          name="star"
          size={size}
          filled={index < filled}
          className={index < filled ? "text-copper-400" : "text-stone-200"}
        />
      ))}
    </span>
  );
}
