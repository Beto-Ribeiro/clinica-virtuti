import React from "react";

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

export function ScrollRevealText({
  text,
  className = "",
}: ScrollRevealTextProps) {
  const words = text.trim().split(/\s+/);
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += 3) {
    chunks.push(words.slice(i, i + 3).join(" "));
  }

  return (
    <p data-word-reveal="" className={className}>
      {chunks.map((chunk, idx) => (
        <React.Fragment key={`${chunk}-${idx}`}>
          <span data-word="" className="inline transition-opacity duration-150">
            {chunk}
          </span>
          {idx < chunks.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </p>
  );
}
