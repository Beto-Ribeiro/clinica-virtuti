import React from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: RevealProps) {
  return (
    <div
      data-reveal=""
      style={delay > 0 ? { transitionDelay: `${Math.round(delay * 1000)}ms` } : undefined}
      className={className}
    >
      {children}
    </div>
  );
}
