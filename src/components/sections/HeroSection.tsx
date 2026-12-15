"use client";

import React, { useState } from "react";
import { ArrowRight, Star } from "lucide-react";
import { CLINIC_RATING, HERO_SLIDES } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  const goTo = (index: number) => {
    const nextIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    setActiveIndex(nextIndex);
  };

  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      className="bg-canvas px-3 sm:px-6 pt-3 pb-6 sm:pt-4 sm:pb-8 surface-transition"
    >
      <div className="mx-auto max-w-6xl rounded-[1.75rem] sm:rounded-[2.25rem] overflow-hidden bg-[#071A15] text-white shadow-[0_28px_72px_-16px_rgba(8,31,25,0.34)] border border-white/10">
        <div className="hero-sheen relative min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex flex-col justify-between">
          <div className="absolute inset-0">
            <img
              key={activeIndex === 0 ? "initial-hero" : activeSlide.id}
              src={activeSlide.image}
              alt={activeSlide.alt}
              width={960}
              height={720}
              loading={activeIndex === 0 ? "eager" : "lazy"}
              fetchPriority={activeIndex === 0 ? "high" : "auto"}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-center ${
                activeIndex === 0 ? "" : "animate-fade-in"
              }`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(5,22,17,0.94) 0%, rgba(5,22,17,0.70) 55%, rgba(5,22,17,0.28) 100%), linear-gradient(0deg, rgba(5,22,17,0.84) 0%, transparent 45%, rgba(5,22,17,0.28) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 flex-1 flex flex-col justify-between p-6 sm:p-10 lg:p-14 gap-8">
            <div className="max-w-xl space-y-5 pt-2 sm:pt-6">
              <h1
                id="hero-titulo"
                className="font-display text-[2.25rem] sm:text-5xl lg:text-[3.7rem] font-semibold leading-[1.04] tracking-[-0.04em] text-white"
              >
                Cuidado médico completo,{" "}
                <span className="text-[#7BE0C3]">do começo ao fim.</span>
              </h1>

              <p className="max-w-md text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-white/85">
                Oito especialidades no mesmo espaço em Taubaté, com hora marcada
                e sem pressa.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group btn-shine inline-flex min-h-[54px] items-center gap-3.5 rounded-full bg-white pl-6 pr-2 py-2 text-sm sm:text-[0.95rem] font-semibold text-[#071A15] hover:bg-[#EAF6F1] shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)] transition-all"
                >
                  <span>Agendar consulta</span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>

                <a
                  href="#especialidades"
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-full border border-white/25 bg-[#051611]/55 px-5 py-3 text-sm font-semibold text-white hover:bg-[#051611]/80 transition-colors"
                >
                  <span>Ver especialidades</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-3 self-stretch">
              <p
                key={activeSlide.caption}
                className="text-xs sm:text-[13px] text-white/85 sm:text-right max-w-xs animate-fade-in"
              >
                {activeSlide.caption}
              </p>

              <div
                role="tablist"
                aria-label="Destaques da Clínica Virtuti"
                className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/15 bg-[#051611]/72 p-1.5"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => goTo(idx)}
                      className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? "bg-white text-[#071A15] font-semibold shadow-sm"
                          : "text-white/80 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {slide.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/15 bg-[#051611]/80 px-6 sm:px-10 lg:px-14 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-white/80">
            <a
              href="#indicacoes"
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#7BE0C3] transition-colors"
            >
              <Star
                size={13}
                className="fill-[#7BE0C3] text-[#7BE0C3] shrink-0"
                aria-hidden="true"
              />
              <span>
                {CLINIC_RATING.googleScore} no {CLINIC_RATING.sourceLabel} ·{" "}
                {CLINIC_RATING.googleReviewsCount} avaliações
              </span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                className="inline-flex min-h-[36px] items-center px-2 text-xs font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                Anterior
              </button>
              <span className="font-mono text-[11px] font-semibold tracking-wider text-white">
                0{activeIndex + 1} / 0{HERO_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                className="inline-flex min-h-[36px] items-center px-2 text-xs font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                Próximo
              </button>
            </div>

            <span className="hidden sm:inline text-white/75">
              Seg a Sex · 8h às 20h · Desde 2015
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
