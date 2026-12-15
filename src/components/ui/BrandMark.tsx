import React from "react";

interface BrandMarkProps {
  className?: string;
  showSubtitle?: boolean;
  inverted?: boolean;
}

export function BrandMark({
  className = "",
  showSubtitle = false,
  inverted = false,
}: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      aria-label="Clínica Virtuti"
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          stroke={inverted ? "rgba(255,255,255,0.28)" : "currentColor"}
          strokeOpacity={inverted ? "1" : "0.22"}
          strokeWidth="1.3"
        />
        <path
          d="M10.5 11.5L18 25.5L25.5 11.5"
          stroke={inverted ? "#5EC2A6" : "var(--accent-primary)"}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="10" r="1.45" fill="var(--accent-warm)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.25rem] sm:text-[1.35rem] font-semibold tracking-[-0.035em] ${
            inverted ? "text-on-deep" : "text-ink"
          }`}
        >
          Virtuti
        </span>
        {showSubtitle && (
          <span
            className={`text-[10px] uppercase tracking-[0.16em] font-medium mt-0.5 ${
              inverted ? "text-on-deep-muted" : "text-ink-muted"
            }`}
          >
            Clínica Multidisciplinar
          </span>
        )}
      </span>
    </span>
  );
}
