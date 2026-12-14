"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  SPECIALTIES,
  SPECIALTY_CATEGORIES,
  type SpecialtyCategory,
  type SpecialtyItem,
} from "@/data/clinic";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";
import { Reveal } from "@/components/ui/Reveal";
import { SpecialtyModal } from "@/components/ui/SpecialtyModal";

export function SpecialtiesSection() {
  const [selectedCategory, setSelectedCategory] = useState<SpecialtyCategory>("all");
  const [activeSpecialty, setActiveSpecialty] = useState<SpecialtyItem | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === "all") return SPECIALTIES;
    return SPECIALTIES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="especialidades"
      aria-labelledby="especialidades-titulo"
      className="section-anchor py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warm">
              Especialidades e serviços
            </p>
            <h2
              id="especialidades-titulo"
              className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.14] text-ink"
            >
              Oito frentes de cuidado para adultos, crianças e famílias.
            </h2>
            <p className="mt-3 text-base text-ink-secondary leading-relaxed">
              Escolha uma área para ver indicações, profissionais confirmados e
              como consultar disponibilidade de agenda.
            </p>
          </Reveal>

          <div
            role="tablist"
            aria-label="Filtrar especialidades por categoria"
            className="flex flex-wrap gap-1.5 rounded-2xl sm:rounded-full border border-line bg-surface p-1.5 self-start"
          >
            {SPECIALTY_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative min-h-[40px] px-3.5 py-2 text-xs sm:text-[0.8125rem] font-medium rounded-full transition-colors cursor-pointer ${
                    isSelected
                      ? "text-accent-fg"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="specialtyFilterPill"
                      transition={{ duration: DURATION.quick, ease: EASE_PREMIUM }}
                      className="absolute inset-0 rounded-full bg-accent -z-10"
                    />
                  )}
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: DURATION.quick, ease: EASE_PREMIUM }}
                className="group flex flex-col justify-between rounded-[1.375rem] border border-line bg-elevated hover:border-line-strong hover:shadow-[var(--shadow-soft)] surface-transition"
              >
                <button
                  type="button"
                  onClick={() => setActiveSpecialty(item)}
                  className="flex flex-1 flex-col justify-between text-left p-5 sm:p-6 w-full cursor-pointer rounded-[1.375rem]"
                >
                  <div>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.12em] text-warm">
                      {item.categoryLabel}
                    </span>
                    <h3 className="mt-2.5 font-editorial text-xl sm:text-[1.35rem] font-normal leading-snug text-ink group-hover:text-accent transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {item.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-line flex items-center justify-between gap-2 text-xs font-medium text-ink">
                    <span className="truncate text-ink-muted">
                      {item.confirmedDoctors[0]}
                    </span>
                    <span className="inline-flex items-center gap-1 text-accent shrink-0">
                      <span>Detalhes</span>
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-7 text-xs sm:text-[0.8125rem] text-ink-muted">
          As áreas listadas refletem registros públicos vinculados à clínica. Outros
          profissionais, procedimentos ou exames complementares podem ser confirmados
          diretamente com a recepção.
        </p>
      </div>

      <SpecialtyModal
        specialty={activeSpecialty}
        onClose={() => setActiveSpecialty(null)}
      />
    </section>
  );
}
