"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/clinic";
import { Reveal } from "@/components/ui/Reveal";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-titulo"
      className="section-anchor cv-auto py-16 sm:py-24 bg-canvas surface-transition"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Dúvidas comuns
            </p>
            <h2
              id="duvidas-titulo"
              className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.12] text-ink"
            >
              Respostas rápidas antes da sua consulta.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
              Horários, localização e confirmação direto com nossa equipe.
            </p>
          </Reveal>

          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="card-floating rounded-[1.25rem] border border-line-strong bg-elevated overflow-hidden"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-ink">
                        {item.question}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-ink transition-transform duration-300 ${
                          isOpen ? "rotate-45 bg-accent text-accent-fg border-accent" : ""
                        }`}
                      >
                        <Plus size={15} aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="px-5 sm:px-6 pb-5 animate-fade-in"
                    >
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
