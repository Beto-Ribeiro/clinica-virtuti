"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { VERIFIED_DIFFERENTIALS } from "@/data/clinic";
import { Reveal } from "@/components/ui/Reveal";

export function DifferentialsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    const container = scrollerRef.current;
    if (!container) return;
    const bounded = Math.max(
      0,
      Math.min(VERIFIED_DIFFERENTIALS.length - 1, index)
    );
    const child = container.children[bounded] as HTMLElement | undefined;
    if (child) {
      container.scrollTo({
        left: child.offsetLeft - container.offsetLeft,
        behavior: "smooth",
      });
    }
    setActiveIndex(bounded);
  };

  const handleScroll = () => {
    const container = scrollerRef.current;
    if (!container) return;
    const firstChild = container.children[0] as HTMLElement | undefined;
    if (!firstChild) return;
    const stepWidth = firstChild.offsetWidth + 20;
    const idx = Math.round(container.scrollLeft / stepWidth);
    const bounded = Math.max(
      0,
      Math.min(VERIFIED_DIFFERENTIALS.length - 1, idx)
    );
    if (bounded !== activeIndex) {
      setActiveIndex(bounded);
    }
  };

  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-titulo"
      className="section-anchor cv-auto py-16 sm:py-24 bg-deep text-on-deep surface-transition overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8 sm:space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <Reveal className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7BE0C3]">
              Por que a Virtuti
            </p>
            <h2
              id="diferenciais-titulo"
              className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.12] text-on-deep"
            >
              Estrutura pensada para facilitar sua rotina.
            </h2>
          </Reveal>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              aria-label="Card anterior dos diferenciais"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronLeft size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              aria-label="Próximo card dos diferenciais"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
        >
          {VERIFIED_DIFFERENTIALS.map((item) => (
            <article
              key={item.id}
              className="snap-start shrink-0 w-[85%] sm:w-[62%] lg:w-[44%] overflow-hidden rounded-[1.5rem] border border-white/15 bg-white/[0.06] backdrop-blur-sm flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/20">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 62vw, 440px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 inline-flex items-baseline gap-2 rounded-full bg-canvas px-3.5 py-1.5 text-ink shadow-md">
                  <span className="font-editorial text-lg font-medium text-accent">
                    {item.metric}
                  </span>
                  <span className="text-[11px] font-medium text-ink-secondary">
                    {item.metricCaption}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-2 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7BE0C3]">
                  {item.eyebrow}
                </p>
                <h3 className="text-lg sm:text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-on-deep-muted">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div
          className="flex items-center justify-center gap-1"
          aria-label="Navegação do carrossel de diferenciais"
        >
          {VERIFIED_DIFFERENTIALS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Ir para diferencial ${idx + 1}: ${item.title}`}
                aria-current={isActive ? "true" : undefined}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    isActive ? "w-6 bg-[#7BE0C3]" : "w-2 bg-white/35"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
