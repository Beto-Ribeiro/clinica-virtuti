"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SPECIALISTS } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";

export function TeamSection() {
  return (
    <section
      id="equipe"
      aria-labelledby="equipe-titulo"
      className="section-anchor py-16 sm:py-24 border-t border-line bg-surface/45 surface-transition"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warm">
              Corpo clínico
            </p>
            <h2
              id="equipe-titulo"
              className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.14] text-ink"
            >
              Profissionais com atuação confirmada na unidade.
            </h2>
          </Reveal>
          <p className="text-xs sm:text-[0.8125rem] text-ink-muted max-w-sm">
            Apresentação tipográfica preservando a veracidade institucional. Não
            utilizamos retratos artificiais para representar pessoas reais.
          </p>
        </div>

        <div className="divide-y divide-line border-t border-b border-line">
          {SPECIALISTS.map((member, index) => (
            <Reveal key={member.id} delay={index * 0.04}>
              <article className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
                <div className="md:col-span-4 space-y-1">
                  <h3 className="font-editorial text-xl sm:text-2xl font-normal text-ink">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-accent">{member.role}</p>
                  <p className="text-xs font-mono tracking-tight text-ink-muted pt-0.5">
                    {member.registration}
                  </p>
                </div>

                <div className="md:col-span-5 space-y-2">
                  <p className="text-sm text-ink leading-relaxed">
                    {member.focusAreas}
                  </p>
                  <ul className="space-y-1">
                    {member.education.map((line) => (
                      <li
                        key={line}
                        className="text-xs sm:text-[0.8125rem] text-ink-secondary"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-3 flex flex-row md:flex-col items-center md:items-end justify-between gap-3 pt-1">
                  <span className="inline-flex rounded-full bg-elevated border border-line px-3 py-1 text-xs text-ink-secondary">
                    {member.attendanceMode}
                  </span>
                  <a
                    href={buildWhatsAppUrl(
                      `Olá! Gostaria de verificar horários para ${member.whatsappSubject} na Clínica Virtuti.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors"
                  >
                    <span>Consultar agenda</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-xs sm:text-[0.8125rem] text-ink-muted">
          Dados obtidos a partir de registros públicos (CNES, Doctoralia e páginas
          oficiais dos próprios especialistas). Outros profissionais que atuam no
          endereço podem ser consultados diretamente pela recepção.
        </p>
      </div>
    </section>
  );
}
