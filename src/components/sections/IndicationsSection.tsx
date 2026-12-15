"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";
import { CLINIC_INFO, CLINIC_RATING, PATIENT_INDICATIONS } from "@/data/clinic";
import { Reveal } from "@/components/ui/Reveal";

export function IndicationsSection() {
  const [index, setIndex] = useState(0);
  const current = PATIENT_INDICATIONS[index] ?? PATIENT_INDICATIONS[0];

  const handleStep = (next: number) => {
    const bounded =
      (next + PATIENT_INDICATIONS.length) % PATIENT_INDICATIONS.length;
    setIndex(bounded);
  };

  return (
    <section
      id="indicacoes"
      aria-labelledby="indicacoes-titulo"
      className="section-anchor cv-auto py-16 sm:py-24 bg-canvas border-b border-line-strong surface-transition"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
        <Reveal className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center rounded-full border border-line-strong bg-surface px-3.5 py-1 text-xs font-semibold text-accent">
              Indicações
            </span>
            <h2 id="indicacoes-titulo" className="sr-only">
              Opiniões públicas e indicações de pacientes
            </h2>
          </div>

          <a
            href={CLINIC_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-elevated px-4 py-1.5 text-xs font-semibold text-ink hover:border-accent/50 shadow-[var(--shadow-soft)] transition-colors"
          >
            <Star
              size={14}
              className="fill-accent text-accent shrink-0"
              aria-hidden="true"
            />
            <span>
              {CLINIC_RATING.googleScore} no {CLINIC_RATING.sourceLabel} ·{" "}
              {CLINIC_RATING.googleReviewsCount} avaliações
            </span>
            <ExternalLink size={12} className="text-ink-muted" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Metadados à esquerda */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-line-strong bg-surface p-5 space-y-5 shadow-[var(--shadow-soft)]">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span>Área</span>
                <span className="font-semibold text-ink">{current.year}</span>
              </div>

              <p className="font-display text-lg font-semibold text-ink leading-snug">
                {current.area}
              </p>

              <p className="pt-3 border-t border-line text-xs font-medium text-ink-secondary">
                {current.source}
              </p>
            </div>
          </div>

          {/* Citação central destacada */}
          <div className="lg:col-span-6 space-y-6">
            <span
              aria-hidden="true"
              className="block font-display text-5xl leading-none font-bold text-accent select-none"
            >
              “
            </span>

            <blockquote
              key={current.id}
              className="animate-step-in font-display text-2xl sm:text-[1.85rem] lg:text-[2.05rem] font-medium leading-[1.24] tracking-[-0.025em]"
            >
              <span className="text-ink-muted">{current.highlightPrefix}</span>
              <span className="text-ink font-semibold">
                {current.quoteHighlight}
              </span>
              <span className="text-ink-muted">{current.quoteSuffix}</span>
            </blockquote>

            <div className="space-y-0.5 pt-1">
              <p className="text-sm font-semibold text-ink">{current.author}</p>
              <p className="text-xs text-ink-muted">{current.specialistNote}</p>
            </div>
          </div>

          {/* Foto + Paginação à direita */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-6">
            <div className="card-floating relative h-28 w-28 sm:h-40 sm:w-40 shrink-0 overflow-hidden rounded-2xl border border-line-strong bg-elevated">
              <img
                key={current.image}
                src={current.image}
                alt={current.imageAlt}
                width={600}
                height={450}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover animate-fade-in"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-ink-muted mr-1">
                0{index + 1} / 0{PATIENT_INDICATIONS.length}
              </span>
              <button
                type="button"
                onClick={() => handleStep(index - 1)}
                aria-label="Indicação anterior"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-elevated text-ink hover:bg-surface transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(index + 1)}
                aria-label="Próxima indicação"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-fg hover:bg-accent-hover shadow-[var(--shadow-soft)] transition-colors cursor-pointer"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
