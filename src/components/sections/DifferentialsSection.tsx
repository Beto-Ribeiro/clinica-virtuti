"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function DifferentialsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const totalCards = 4;

  const scrollToIndex = (index: number) => {
    const container = scrollerRef.current;
    if (!container) return;
    const bounded = Math.max(0, Math.min(totalCards - 1, index));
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
    const bounded = Math.max(0, Math.min(totalCards - 1, idx));
    if (bounded !== activeIndex) {
      setActiveIndex(bounded);
    }
  };

  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-titulo"
      className="section-anchor cv-auto py-16 sm:py-24 bg-elevated border-y border-line-strong surface-transition overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8 sm:space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <Reveal className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Estrutura Virtuti
            </p>
            <h2
              id="diferenciais-titulo"
              className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.1] text-ink"
            >
              Por que escolher a Virtuti?
            </h2>
          </Reveal>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              aria-label="Card anterior dos diferenciais"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-canvas text-ink hover:bg-surface transition-colors cursor-pointer"
            >
              <ChevronLeft size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              aria-label="Próximo card dos diferenciais"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-fg hover:bg-accent-hover shadow-[var(--shadow-soft)] transition-colors cursor-pointer"
            >
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
        >
          {/* Card 1: Card claro editorial + foto */}
          <article className="card-floating snap-start shrink-0 w-[82%] sm:w-[320px] rounded-[1.5rem] border border-line-strong bg-surface p-5 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                Horário estendido
              </p>
              <h3 className="font-display text-xl font-semibold text-ink leading-snug">
                Consultas até as 20h, sem correria depois do trabalho.
              </h3>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line-strong">
              <img
                src="/images/clinic-reception-happy.webp"
                alt="Recepção da clínica preparada para atender com tranquilidade até o fim do dia"
                width={840}
                height={630}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </article>

          {/* Card 2: Bloco destaque esmeralda sólido */}
          <article className="card-floating snap-start shrink-0 w-[82%] sm:w-[340px] rounded-[1.5rem] bg-accent text-accent-fg p-6 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-90">
                <Sparkles size={14} aria-hidden="true" />
                <span>Atendimento integrado</span>
              </span>
              <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#0E5A49]">
                8 áreas
              </span>
            </div>

            <p className="font-display text-xl sm:text-[1.35rem] font-semibold leading-snug">
              Medicina, psicologia, fisioterapia e odontologia estética no mesmo
              endereço em Taubaté.
            </p>
          </article>

          {/* Card 3: Foto panorâmica ampla */}
          <article className="card-floating snap-start shrink-0 w-[88%] sm:w-[440px] relative min-h-[280px] overflow-hidden rounded-[1.5rem] border border-line-strong">
            <img
              src="/images/clinic-equipment-tech.webp"
              alt="Consultório clínico moderno com estrutura acessível e organizada"
              width={800}
              height={600}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 space-y-1">
              <span className="inline-flex rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#081612]">
                Estrutura acessível
              </span>
              <p className="font-display text-lg font-semibold text-white">
                Estacionamento amplo na frente e acesso para cadeirantes.
              </p>
            </div>
          </article>

          {/* Card 4: Métrica tipográfica pura */}
          <article className="card-floating snap-start shrink-0 w-[80%] sm:w-[300px] rounded-[1.5rem] border border-line-strong bg-surface-warm p-6 flex flex-col justify-between gap-5">
            <span className="font-display text-5xl font-bold tracking-tight text-accent">
              11+
            </span>
            <div className="space-y-2">
              <h3 className="font-display text-lg font-semibold text-ink leading-snug">
                Anos de atuação contínua no Jardim das Nações
              </h3>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                Especialistas com formação na UNITAU, Albert Einstein, USP e
                Santa Casa.
              </p>
            </div>
          </article>
        </div>

        <div
          className="flex items-center justify-center gap-1"
          aria-label="Navegação do carrossel de diferenciais"
        >
          {Array.from({ length: totalCards }).map((_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Ir para card ${idx + 1}`}
                aria-current={isActive ? "true" : undefined}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    isActive ? "w-6 bg-accent" : "w-2 bg-line-strong"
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
