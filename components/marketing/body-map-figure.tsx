"use client";

import { cn } from "@/lib/utils/cn";

export interface BodyZone {
  id: string;
  /** Circle hotspot */
  cx: number;
  cy: number;
  r: number;
  /** Optional ellipse instead of circle */
  rx?: number;
  ry?: number;
}

export const bodyZones: BodyZone[] = [
  { id: "head", cx: 120, cy: 52, r: 30 },
  { id: "neck", cx: 120, cy: 98, r: 14 },
  { id: "shoulders", cx: 120, cy: 128, rx: 54, ry: 22, r: 0 },
  { id: "stress", cx: 120, cy: 172, rx: 28, ry: 20, r: 0 },
  { id: "back", cx: 120, cy: 210, rx: 36, ry: 52, r: 0 },
  { id: "legs", cx: 120, cy: 390, rx: 28, ry: 36, r: 0 },
  { id: "general", cx: 38, cy: 248, r: 16 },
];

interface BodyMapFigureProps {
  activeId: string | null;
  onZoneEnter: (id: string) => void;
  onZoneClick: (id: string) => void;
  onZoneKeyDown: (id: string, e: React.KeyboardEvent) => void;
  ariaLabel: (id: string, label: string, description: string) => string;
  labels: Record<string, { label: string; description: string }>;
}

export function BodyMapFigure({
  activeId,
  onZoneEnter,
  onZoneClick,
  onZoneKeyDown,
  ariaLabel,
  labels,
}: BodyMapFigureProps) {
  return (
    <svg
      viewBox="0 0 240 480"
      className="h-auto w-full max-w-[340px]"
      aria-hidden={false}
      role="img"
      aria-label="Anatomski prikaz telesa – izberite območje bolečine"
    >
      <defs>
        <linearGradient id="skin-base" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--brand-50)" />
          <stop offset="45%" stopColor="var(--brand-100)" />
          <stop offset="100%" stopColor="var(--sage-200)" />
        </linearGradient>
        <linearGradient id="skin-shade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--brand-200)" stopOpacity="0.35" />
          <stop offset="50%" stopColor="var(--brand-100)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--copper-200)" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id="skin-highlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="floor-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--brand-500)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--brand-500)" stopOpacity="0" />
        </radialGradient>
        <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="var(--brand-950)" floodOpacity="0.1" />
        </filter>
        <filter id="zone-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Floor shadow */}
      <ellipse cx="120" cy="458" rx="52" ry="10" fill="url(#floor-glow)" />

      {/* ── Body silhouette ── */}
      <g filter="url(#soft-shadow)" className="pointer-events-none">
        {/* Head */}
        <path
          d="M120 18
             C142 18 156 32 158 50
             C160 66 154 78 148 84
             C148 90 144 96 138 98
             C134 108 128 112 120 112
             C112 112 106 108 102 98
             C96 96 92 90 92 84
             C86 78 80 66 82 50
             C84 32 98 18 120 18Z"
          fill="url(#skin-base)"
          stroke="#9bcfc1"
          strokeWidth="1.2"
        />
        {/* Subtle hair / crown shading */}
        <path
          d="M120 20 C138 20 150 32 152 48 C148 38 136 30 120 28 C104 30 92 38 88 48 C90 32 102 20 120 20Z"
          fill="#c5e3d8"
          opacity="0.5"
        />
        {/* Ears */}
        <ellipse cx="84" cy="58" rx="5" ry="8" fill="var(--brand-100)" stroke="var(--brand-300)" strokeWidth="0.8" />
        <ellipse cx="156" cy="58" rx="5" ry="8" fill="var(--brand-100)" stroke="var(--brand-300)" strokeWidth="0.8" />
        {/* Face detail */}
        <path d="M108 52 Q112 54 116 52" fill="none" stroke="var(--brand-400)" strokeWidth="0.9" opacity="0.45" />
        <path d="M124 52 Q128 54 132 52" fill="none" stroke="var(--brand-400)" strokeWidth="0.9" opacity="0.45" />
        <path d="M118 62 Q120 65 122 62" fill="none" stroke="var(--brand-400)" strokeWidth="0.7" opacity="0.35" />
        <path d="M114 72 Q120 76 126 72" fill="none" stroke="var(--brand-400)" strokeWidth="0.8" opacity="0.3" />

        {/* Neck */}
        <path
          d="M108 108 C108 108 106 118 104 128 L136 128 C134 118 132 108 132 108
             C128 114 112 114 108 108Z"
          fill="url(#skin-base)"
          stroke="#9bcfc1"
          strokeWidth="1"
        />
        {/* Sternocleidomastoid lines */}
        <path d="M112 110 Q108 122 106 128" fill="none" stroke="#b0d9cc" strokeWidth="0.8" opacity="0.7" />
        <path d="M128 110 Q132 122 134 128" fill="none" stroke="#b0d9cc" strokeWidth="0.8" opacity="0.7" />

        {/* Torso */}
        <path
          d="M68 132
             C58 138 52 148 50 162
             L46 210
             C44 228 48 244 56 256
             L58 278
             C60 292 68 302 78 306
             L82 310
             C88 314 96 316 104 316
             L120 318
             L136 316
             C144 316 152 314 158 310
             L162 306
             C172 302 180 292 182 278
             L184 256
             C192 244 196 228 194 210
             L190 162
             C188 148 182 138 172 132
             C160 126 140 122 120 122
             C100 122 80 126 68 132Z"
          fill="url(#skin-base)"
          stroke="#9bcfc1"
          strokeWidth="1.2"
        />
        {/* Chest muscle definition */}
        <path
          d="M88 140 Q100 158 112 168 Q120 172 128 168 Q140 158 152 140"
          fill="none"
          stroke="#b8ddd0"
          strokeWidth="1"
          opacity="0.65"
        />
        <path d="M120 168 L120 200" fill="none" stroke="#b8ddd0" strokeWidth="0.8" opacity="0.4" />
        {/* Abdominal lines */}
        <path d="M108 220 Q120 228 132 220" fill="none" stroke="#b0d9cc" strokeWidth="0.8" opacity="0.5" />
        <path d="M106 244 Q120 252 134 244" fill="none" stroke="#b0d9cc" strokeWidth="0.8" opacity="0.45" />
        <path d="M108 268 Q120 276 132 268" fill="none" stroke="#b0d9cc" strokeWidth="0.8" opacity="0.4" />
        {/* Clavicles */}
        <path d="M78 130 Q100 124 120 126 Q140 124 162 130" fill="none" stroke="var(--brand-300)" strokeWidth="1.2" opacity="0.8" />
        {/* Deltoids */}
        <path d="M68 134 Q58 142 52 152" fill="none" stroke="var(--brand-300)" strokeWidth="0.9" opacity="0.5" />
        <path d="M172 134 Q182 142 188 152" fill="none" stroke="var(--brand-300)" strokeWidth="0.9" opacity="0.5" />
        {/* Hip line */}
        <path d="M88 300 Q120 308 152 300" fill="none" stroke="var(--brand-300)" strokeWidth="0.8" opacity="0.45" />
        {/* Calf muscles */}
        <path d="M94 400 Q98 420 96 434" fill="none" stroke="var(--brand-300)" strokeWidth="0.7" opacity="0.4" />
        <path d="M146 400 Q142 420 144 434" fill="none" stroke="var(--brand-300)" strokeWidth="0.7" opacity="0.4" />

        {/* Left arm */}
        <path
          d="M50 162
             C42 168 36 178 32 192
             L24 228
             C20 242 22 254 28 264
             L32 272
             C36 278 40 280 44 278
             L48 274
             C52 268 54 258 56 246
             L62 210
             C64 196 66 182 68 170
             L68 158
             C62 156 56 158 50 162Z"
          fill="url(#skin-base)"
          stroke="#9bcfc1"
          strokeWidth="1.1"
        />
        {/* Left forearm detail */}
        <path d="M28 264 Q24 278 26 290" fill="none" stroke="#b0d9cc" strokeWidth="0.7" opacity="0.5" />
        {/* Left hand */}
        <path
          d="M28 272
             C22 276 18 284 20 292
             C22 300 28 304 34 302
             C38 300 42 294 44 286
             L44 278
             C40 276 34 274 28 272Z"
          fill="#d4ebe3"
          stroke="#9bcfc1"
          strokeWidth="1"
        />
        <path d="M22 290 L18 296 M26 294 L24 302 M32 296 L32 304" stroke="#9bcfc1" strokeWidth="0.7" opacity="0.6" />

        {/* Right arm */}
        <path
          d="M190 162
             C198 168 204 178 208 192
             L216 228
             C220 242 218 254 212 264
             L208 272
             C204 278 200 280 196 278
             L192 274
             C188 268 186 258 184 246
             L178 210
             C176 196 174 182 172 170
             L172 158
             C178 156 184 158 190 162Z"
          fill="url(#skin-base)"
          stroke="#9bcfc1"
          strokeWidth="1.1"
        />
        <path d="M212 264 Q216 278 214 290" fill="none" stroke="#b0d9cc" strokeWidth="0.7" opacity="0.5" />
        {/* Right hand */}
        <path
          d="M212 272
             C218 276 222 284 220 292
             C218 300 212 304 206 302
             C202 300 198 294 196 286
             L196 278
             C200 276 206 274 212 272Z"
          fill="#d4ebe3"
          stroke="#9bcfc1"
          strokeWidth="1"
        />

        {/* Left leg */}
        <path
          d="M96 316
             C90 320 86 330 86 342
             L82 378
             C80 392 82 406 88 418
             L90 430
             C92 438 96 442 100 442
             L104 442
             C108 442 110 438 110 432
             L112 418
             C114 404 114 390 112 376
             L110 342
             C110 330 108 322 104 318
             L100 316
             Z"
          fill="url(#skin-base)"
          stroke="#9bcfc1"
          strokeWidth="1.1"
        />
        {/* Left knee */}
        <ellipse cx="98" cy="378" rx="10" ry="6" fill="#c5e3d8" opacity="0.6" />
        {/* Left foot */}
        <path
          d="M88 430 C84 434 82 440 84 446 C86 450 94 452 104 450 L110 448 C114 446 114 440 110 436 L100 432 Z"
          fill="#d4ebe3"
          stroke="#9bcfc1"
          strokeWidth="1"
        />

        {/* Right leg */}
        <path
          d="M144 316
             C150 320 154 330 154 342
             L158 378
             C160 392 158 406 152 418
             L150 430
             C148 438 144 442 140 442
             L136 442
             C132 442 130 438 130 432
             L128 418
             C126 404 126 390 128 376
             L130 342
             C130 330 132 322 136 318
             L140 316
             Z"
          fill="url(#skin-base)"
          stroke="#9bcfc1"
          strokeWidth="1.1"
        />
        <ellipse cx="142" cy="378" rx="10" ry="6" fill="#c5e3d8" opacity="0.6" />
        <path
          d="M152 430 C156 434 158 440 156 446 C154 450 146 452 136 450 L130 448 C126 446 126 440 130 436 L140 432 Z"
          fill="#d4ebe3"
          stroke="#9bcfc1"
          strokeWidth="1"
        />

        {/* Side shading overlay */}
        <rect x="0" y="0" width="240" height="480" fill="url(#skin-shade)" />
        <rect x="0" y="0" width="240" height="200" fill="url(#skin-highlight)" />
      </g>

      {/* Active zone glow (behind hotspots) */}
      {bodyZones.map((zone) => {
        const isActive = activeId === zone.id;
        if (!isActive) return null;
        const isEllipse = zone.rx && zone.ry;
        return (
          <g key={`glow-${zone.id}`} filter="url(#zone-glow)" className="pointer-events-none">
            {isEllipse ? (
              <ellipse
                cx={zone.cx}
                cy={zone.cy}
                rx={zone.rx}
                ry={zone.ry}
                fill="var(--accent-deep)"
                fillOpacity={0.22}
              />
            ) : (
              <circle
                cx={zone.cx}
                cy={zone.cy}
                r={zone.r}
                fill="var(--accent-deep)"
                fillOpacity={0.22}
              />
            )}
          </g>
        );
      })}

      {/* Interactive hotspots */}
      {bodyZones.map((zone) => {
        const meta = labels[zone.id];
        if (!meta) return null;
        const isActive = activeId === zone.id;
        const isEllipse = zone.rx && zone.ry;
        const sharedProps = {
          className: cn(
            "cursor-pointer transition-all duration-300",
            isActive && "body-zone-pulse",
          ),
          fill: isActive ? "var(--accent-deep)" : "var(--brand-300)",
          fillOpacity: isActive ? 0.32 : 0.14,
          stroke: isActive ? "var(--brand-600)" : "var(--brand-400)",
          strokeWidth: isActive ? 2.2 : 1.4,
          strokeDasharray: isActive ? "0" : "5 4",
          onClick: () => onZoneClick(zone.id),
          onMouseEnter: () => onZoneEnter(zone.id),
          role: "button" as const,
          tabIndex: 0,
          "aria-label": ariaLabel(zone.id, meta.label, meta.description),
          onKeyDown: (e: React.KeyboardEvent) => onZoneKeyDown(zone.id, e),
        };

        return isEllipse ? (
          <ellipse
            key={zone.id}
            cx={zone.cx}
            cy={zone.cy}
            rx={zone.rx}
            ry={zone.ry}
            {...sharedProps}
          />
        ) : (
          <circle key={zone.id} cx={zone.cx} cy={zone.cy} r={zone.r} {...sharedProps} />
        );
      })}

      {/* Center guide line (subtle) */}
      <line
        x1="120"
        y1="18"
        x2="120"
        y2="450"
        stroke="var(--brand-500)"
        strokeWidth="0.5"
        strokeDasharray="3 6"
        opacity="0.15"
        className="pointer-events-none"
      />
    </svg>
  );
}
