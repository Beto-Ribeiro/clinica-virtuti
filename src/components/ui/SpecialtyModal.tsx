"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Check, MessageCircle, Users, X } from "lucide-react";
import type { SpecialtyItem } from "@/data/clinic";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface SpecialtyModalProps {
  specialty: SpecialtyItem | null;
  onClose: () => void;
}

export function SpecialtyModal({ specialty, onClose }: SpecialtyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!specialty) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [specialty, onClose]);

  return (
    <AnimatePresence>
      {specialty && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="specialty-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.quick, ease: EASE_PREMIUM }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/40 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: DURATION.standard, ease: EASE_PREMIUM }}
            className="relative z-10 w-full sm:max-w-xl max-h-[88dvh] overflow-y-auto rounded-t-[1.75rem] sm:rounded-[1.75rem] border border-line bg-elevated text-ink shadow-[var(--shadow-modal)]"
          >
            <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-surface">
              <Image
                src={specialty.image}
                alt={specialty.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, 576px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Fechar detalhes da especialidade"
                className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-canvas/90 text-ink backdrop-blur-md border border-line hover:bg-canvas transition-colors cursor-pointer"
              >
                <X size={20} strokeWidth={1.8} aria-hidden="true" />
              </button>
              <span className="absolute bottom-4 left-6 inline-flex items-center rounded-full bg-canvas/90 backdrop-blur-md px-3 py-1 text-xs font-medium text-ink">
                {specialty.categoryLabel}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3
                  id="specialty-modal-title"
                  className="font-editorial text-2xl sm:text-3xl font-normal text-ink"
                >
                  {specialty.name}
                </h3>
                <p className="mt-3 text-[0.96875rem] leading-relaxed text-ink-secondary">
                  {specialty.fullDescription}
                </p>
              </div>

              <div className="rounded-2xl bg-surface p-4 border border-line">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  Indicado para
                </p>
                <p className="mt-1 text-sm text-ink">{specialty.audience}</p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted mb-3">
                  Principais frentes de cuidado
                </p>
                <ul className="space-y-2.5">
                  {specialty.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-accent"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-line pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  <Users size={17} className="mt-0.5 shrink-0 text-ink-muted" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-ink-muted">
                      Profissional com atuação confirmada
                    </p>
                    <p className="text-sm font-medium text-ink mt-0.5">
                      {specialty.confirmedDoctors.join(" · ")}
                    </p>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Olá! Gostaria de consultar horários disponíveis para ${specialty.whatsappPrompt} na Clínica Virtuti.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-fg hover:bg-accent-hover transition-colors shrink-0"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Consultar agenda</span>
                </a>
              </div>

              <p className="text-[11px] text-ink-muted">
                Imagem conceitual ilustrativa. A disponibilidade de horários e outros profissionais da área é confirmada pela recepção.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
