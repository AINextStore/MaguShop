import { cn } from "@/lib/utils/cn";

export type InlineIconName =
  | "leaf"
  | "bolt"
  | "shield"
  | "truck"
  | "return"
  | "lock"
  | "chat"
  | "star"
  | "check"
  | "clock"
  | "heart"
  | "package";

interface InlineIconProps {
  name: InlineIconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
  filled?: boolean;
}

export function InlineIcon({
  name,
  size = 18,
  strokeWidth = 1.75,
  className,
  filled = false,
}: InlineIconProps) {
  const s = {
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      className={cn("shrink-0", className)}
      aria-hidden
    >
      {name === "leaf" && (
        <>
          <path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" {...s} />
          <path d="M5 19c3-3 6-6 10-8" {...s} />
        </>
      )}
      {name === "bolt" && <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" {...s} />}
      {name === "shield" && (
        <>
          <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" {...s} />
          <path d="M9 12l2 2 4-4" {...s} />
        </>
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
          <rect x="5" y="11" width="14" height="9" rx="2" {...s} />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" {...s} />
        </>
      )}
      {name === "chat" && (
        <path d="M4 5h16v11H9l-5 4V5z" {...s} />
      )}
      {name === "star" && (
        <path
          d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.8 7.2 17l.9-5.4L4.2 7.7l5.4-.8L12 2z"
          {...(filled ? {} : s)}
        />
      )}
      {name === "check" && <path d="M5 13l4 4L19 7" {...s} />}
      {name === "clock" && (
        <>
          <circle cx="12" cy="12" r="9" {...s} />
          <path d="M12 7v5l3 3" {...s} />
        </>
      )}
      {name === "heart" && (
        <path
          d="M12 20s-7-4.5-9-9c-1.2-2.8.5-6 3.5-6 2 0 3.5 1 4.5 2.5C12 6 13.5 5 15.5 5c3 0 4.7 3.2 3.5 6-2 4.5-7 9-7 9z"
          {...s}
        />
      )}
      {name === "package" && (
        <>
          <path d="M4 8l8-4 8 4v8l-8 4-8-4V8z" {...s} />
          <path d="M4 8l8 4 8-4M12 12v8" {...s} />
        </>
      )}
    </svg>
  );
}
