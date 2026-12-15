import React from "react";
import { Sparkles } from "lucide-react";
import { GALLERY_MARQUEE_ITEMS } from "@/data/clinic";

function MarqueeCard({
  image,
  alt,
  tag,
  aspect,
  decorative = false,
}: {
  image: string;
  alt: string;
  tag: string;
  aspect: "wide" | "tall";
  decorative?: boolean;
}) {
  return (
    <div
      className={`card-floating group relative shrink-0 overflow-hidden rounded-[1.35rem] border border-line-strong bg-elevated h-[168px] sm:h-[200px] ${
        aspect === "wide"
          ? "w-[232px] sm:w-[276px]"
          : "w-[178px] sm:w-[214px]"
      }`}
    >
      <img
        src={image}
        alt={decorative ? "" : alt}
        width={600}
        height={450}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
      <span className="absolute bottom-3 left-3 inline-flex items-center rounded-full border border-white/25 bg-black/55 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-white">
        {tag}
      </span>
    </div>
  );
}

export function PhotoMarqueeSection() {
  return (
    <section
      id="galeria"
      aria-label="Galeria de cuidados e ambientes"
      className="cv-auto border-y border-line-strong bg-surface py-8 sm:py-10 overflow-hidden surface-transition"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
          <Sparkles size={14} aria-hidden="true" />
          <span>Ambientes e especialidades em movimento</span>
        </div>
        <p className="text-[11px] text-ink-muted">
          Representações visuais ilustrativas
        </p>
      </div>

      <div className="marquee-wrapper">
        <div className="marquee-track flex items-center gap-3.5 sm:gap-5 px-2">
          <ul className="flex items-center gap-3.5 sm:gap-5">
            {GALLERY_MARQUEE_ITEMS.map((item) => (
              <li key={item.id} className="shrink-0">
                <MarqueeCard
                  image={item.image}
                  alt={item.alt}
                  tag={item.tag}
                  aspect={item.aspect}
                />
              </li>
            ))}
          </ul>

          <div aria-hidden="true" className="flex items-center gap-3.5 sm:gap-5">
            {GALLERY_MARQUEE_ITEMS.map((item) => (
              <MarqueeCard
                key={`${item.id}-dup`}
                image={item.image}
                alt=""
                tag={item.tag}
                aspect={item.aspect}
                decorative
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
