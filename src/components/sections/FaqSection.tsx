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
      className="section-anchor cv-auto py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal className="mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warm">
            Perguntas frequentes
          </p>
          <h2
            id="duvidas-titulo"
            className="mt-2 font-editorial text-3xl sm:text-4xl font-normal leading-[1.15] text-ink"
          >
            Informações práticas antes da visita.
          </h2>
        </Reveal>

        <div className="divide-y divide-line border-t border-b border-line">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div key={item.id} className="py-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full min-h-[56px] items-center justify-between gap-4 py-4 text-left text-base sm:text-[1.0625rem] font-medium text-ink hover:text-accent transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`shrink-0 text-ink-muted transition-transform duration-200 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                      aria-hidden="true"
                    >
                      <Plus size={19} strokeWidth={1.75} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-sm sm:text-[0.9375rem] leading-relaxed text-ink-secondary">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
