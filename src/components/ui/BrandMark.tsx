import React from "react";

interface BrandMarkProps {
  className?: string;
  showSubtitle?: boolean;
}

export function BrandMark({
  className = "",
  showSubtitle = false,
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
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1.2"
        />
        <path
          d="M10.5 11.5L18 25.5L25.5 11.5"
          stroke="var(--accent-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="10" r="1.4" fill="var(--accent-warm)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-editorial text-[1.28rem] sm:text-[1.4rem] font-normal tracking-tight text-ink">
          Virtuti
        </span>
        {showSubtitle && (
          <span className="text-[10px] uppercase tracking-[0.16em] text-ink-muted font-medium mt-0.5">
            Clínica Multidisciplinar
          </span>
        )}
      </span>
    </span>
  );
}
