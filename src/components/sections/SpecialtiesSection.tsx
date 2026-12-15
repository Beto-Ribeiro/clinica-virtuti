"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  SPECIALTIES,
  SPECIALTY_CATEGORIES,
  type SpecialtyCategory,
  type SpecialtyItem,
} from "@/data/clinic";
import { Reveal } from "@/components/ui/Reveal";
import { SpecialtyModal } from "@/components/ui/SpecialtyModal";

export function SpecialtiesSection() {
  const [category, setCategory] = useState<SpecialtyCategory>("all");
  const [selected, setSelected] = useState<SpecialtyItem | null>(null);

  const filtered = useMemo(() => {
    if (category === "all") return SPECIALTIES;
    return SPECIALTIES.filter((item) => item.category === category);
  }, [category]);

  const handleCategoryChange = (nextCategory: SpecialtyCategory) => {
    if (nextCategory === category) return;
    if (typeof document !== "undefined" && "startViewTransition" in document) {
      (
        document as Document & {
          startViewTransition: (cb: () => void) => void;
        }
      ).startViewTransition(() => {
        setCategory(nextCategory);
      });
      return;
    }
    setCategory(nextCategory);
  };

  return (
    <section
      id="especialidades"
      aria-labelledby="especialidades-titulo"
      className="section-anchor cv-auto py-16 sm:py-24 bg-canvas surface-transition"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8 sm:space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <Reveal className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Especialidades
            </p>
            <h2
              id="especialidades-titulo"
              className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-ink"
            >
              Escolha a área certa logo no primeiro olhar.
            </h2>
          </Reveal>

          <p className="text-sm text-ink-secondary max-w-xs">
            Toque em qualquer card para ver foco de atendimento e agenda.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filtrar especialidades"
            className="flex flex-wrap gap-2"
          >
            {SPECIALTY_CATEGORIES.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`min-h-[42px] rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-accent text-accent-fg shadow-[var(--shadow-soft)]"
                      : "border border-line-strong bg-elevated text-ink-secondary hover:text-ink hover:border-accent/40"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="inline-flex items-center rounded-full border border-line-strong bg-surface px-3 py-1 text-xs font-semibold text-ink-secondary">
            {filtered.length} {filtered.length === 1 ? "área" : "áreas"}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="card-floating group animate-card-in flex flex-col overflow-hidden rounded-[1.25rem] sm:rounded-[1.5rem] border border-line-strong bg-elevated text-left cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width={600}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-2.5 left-2.5 inline-flex items-center rounded-full border border-line-strong bg-[var(--bg-glass-strong)] backdrop-blur-md px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-ink shadow-sm">
                  {item.categoryLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5 gap-3">
                <div>
                  <h3 className="font-display text-lg sm:text-[1.28rem] font-semibold text-ink leading-snug">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-ink-secondary line-clamp-2">
                    {item.shortDescription}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-line flex items-center justify-between text-xs font-semibold text-accent">
                  <span>Ver detalhes</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <SpecialtyModal specialty={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
