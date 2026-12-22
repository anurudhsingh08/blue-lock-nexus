import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

/** Original player emblem: glowing pentagon, speed lines and initials. No anime artwork. */
export function Crest({
  label,
  hue,
  className,
}: {
  label: string;
  hue: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      style={{ "--crest-hue": hue } as CSSProperties}
      className={cn("crest relative flex items-center justify-center overflow-hidden", className)}
    >
      <div className="crest-lines absolute inset-0" />
      <svg viewBox="0 0 100 100" className="crest-ink absolute inset-0 size-full opacity-45">
        <polygon
          points="50,8 92,38 76,88 24,88 8,38"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <polygon
          points="50,24 76,43 66,74 34,74 24,43"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
        />
        <path d="M0 96 L100 70" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
        <path d="M0 30 L100 4" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      </svg>
      <span className="crest-ink relative font-display text-[2.2em] leading-none font-bold tracking-tight">
        {label}
      </span>
    </div>
  );
}
