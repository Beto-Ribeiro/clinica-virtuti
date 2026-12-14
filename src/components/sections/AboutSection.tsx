"use client";

import React from "react";
import Image from "next/image";
import { CLINIC_INFO } from "@/data/clinic";
import { Reveal } from "@/components/ui/Reveal";

const PILLARS = [
  {
    label: "Desde 2015",
    detail: "Mais de 11 anos de atividade contínua em Taubaté, com registro ativo no Jardim das Nações.",
  },
  {
    label: "Escuta sem pressa",
    detail: "Consultas planejadas para olhar o histórico completo do paciente, em atendimento particular.",
  },
  {
    label: "Acesso facilitado",
    detail: "Imóvel com estacionamento amplo em frente e estrutura preparada para cadeirantes.",
  },
];

export function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="section-anchor py-16 sm:py-24 border-t border-line bg-surface/45 surface-transition"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5 order-2 lg:order-1">
            <figure className="overflow-hidden rounded-[1.5rem] border border-line bg-elevated shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/about-sanctuary.webp"
                  alt="Sala conceitual serena com poltrona de linho, mesa de carvalho e luz difusa pela cortina"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-2.5 text-[11px] text-ink-muted border-t border-line bg-elevated">
                Composição conceitual ilustrativa de acolhimento
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warm">
                Sobre a Clínica Virtuti
              </p>
              <h2
                id="sobre-titulo"
                className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.14] text-ink"
              >
                Da reabilitação física ao cuidado multidisciplinar no mesmo lugar.
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-base sm:text-[1.0625rem] leading-[1.7] text-ink-secondary">
                Aberta em junho de {CLINIC_INFO.foundedYear}, a Clínica Virtuti começou com foco
                em fisioterapia e condicionamento físico. Com o tempo, passou a reunir médicos e
                terapeutas de diferentes áreas na {CLINIC_INFO.addressStreet}, mantendo o mesmo
                princípio: atender cada pessoa com calma, clareza e atenção técnica.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="divide-y divide-line border-t border-b border-line mt-6">
                {PILLARS.map((item) => (
                  <div
                    key={item.label}
                    className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                  >
                    <p className="sm:col-span-4 text-sm font-semibold text-ink">
                      {item.label}
                    </p>
                    <p className="sm:col-span-8 text-sm leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
