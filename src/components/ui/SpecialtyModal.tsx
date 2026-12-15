"use client";

import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Check, MessageCircle, Users, X } from "lucide-react";
import type { SpecialtyItem } from "@/data/clinic";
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
    }, 30);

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

  if (!specialty || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="specialty-modal-title"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/55 backdrop-blur-[3px] animate-fade-in"
      />

      <div className="relative z-10 w-full sm:max-w-xl max-h-[88dvh] overflow-y-auto rounded-t-[1.75rem] sm:rounded-[1.75rem] border border-line-strong bg-elevated text-ink shadow-[var(--shadow-modal)] animate-sheet-in pb-[env(safe-area-inset-bottom)]">
        <div className="relative h-36 sm:h-52 w-full overflow-hidden bg-surface">
          <img
            src={specialty.image}
            alt={specialty.imageAlt}
            width={600}
            height={450}
            loading="eager"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes da especialidade"
            className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-canvas/95 text-ink backdrop-blur-md border border-line-strong hover:bg-canvas transition-colors cursor-pointer"
          >
            <X size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <span className="absolute bottom-4 left-6 inline-flex items-center rounded-full bg-accent text-accent-fg px-3 py-1 text-xs font-semibold shadow-sm">
            {specialty.categoryLabel}
          </span>
        </div>

        <div className="p-5 sm:p-7 space-y-4">
          <div>
            <h3
              id="specialty-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-ink"
            >
              {specialty.name}
            </h3>
            <p className="mt-2.5 text-[0.96875rem] leading-relaxed text-ink-secondary">
              {specialty.fullDescription}
            </p>
          </div>

          <div className="rounded-2xl bg-surface p-4 border border-line-strong">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
              Indicado para
            </p>
            <p className="mt-1 text-sm text-ink">{specialty.audience}</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted mb-2.5">
              Principais frentes
            </p>
            <ul className="space-y-2">
              {specialty.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink-secondary"
                >
                  <Check
                    size={16}
                    className="mt-0.5 shrink-0 text-accent"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-line-strong pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <Users
                size={17}
                className="mt-0.5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-medium text-ink-muted">
                  Profissional na área
                </p>
                <p className="text-sm font-semibold text-ink mt-0.5">
                  {specialty.confirmedDoctors.join(" · ")}
                </p>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(
                `Olá! Quero saber sobre horários para ${specialty.whatsappPrompt} na Clínica Virtuti.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-fg hover:bg-accent-hover transition-colors shrink-0"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>Ver horários</span>
            </a>
          </div>

          <p className="text-[11px] text-ink-muted">
            Imagem ilustrativa. Confirme os horários disponíveis direto com a recepção.
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}
