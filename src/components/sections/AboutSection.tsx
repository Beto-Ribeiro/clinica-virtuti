import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollRevealText } from "@/components/ui/ScrollRevealText";
import { CLINIC_INFO, CLINIC_RATING } from "@/data/clinic";

export function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="section-anchor cv-auto py-16 sm:py-24 bg-surface-warm border-b border-line-strong surface-transition"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-12 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4 space-y-5">
            <span className="inline-flex items-center rounded-full border border-line-strong bg-elevated px-3.5 py-1 text-xs font-semibold text-warm shadow-sm">
              Sobre a clínica
            </span>

            <div className="grid grid-cols-2 gap-3">
              <div className="card-floating relative aspect-square overflow-hidden rounded-2xl border border-line-strong bg-elevated">
                <img
                  src="/images/clinic-reception-happy.webp"
                  alt="Recepção ampla e iluminada com pacientes acolhidos pela equipe"
                  width={840}
                  height={630}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div className="card-floating relative aspect-square overflow-hidden rounded-2xl border border-line-strong bg-elevated">
                <img
                  src="/images/hero-clinic-hd.webp"
                  alt="Atendimento próximo e atencioso em consultório clínico"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-8 space-y-4">
            <h2 id="sobre-titulo" className="sr-only">
              Nossa história e filosofia de atendimento
            </h2>
            <ScrollRevealText
              text={`Desde ${CLINIC_INFO.foundedYear}, reunimos oito especialidades no mesmo endereço em Taubaté para acompanhar cada fase da sua família, da primeira consulta ao retorno, sem pressa.`}
              className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-medium leading-[1.24] tracking-[-0.03em] text-ink"
            />
            <p className="text-sm font-medium text-ink-secondary">
              Salas claras, estacionamento frontal e comunicação direta entre os
              especialistas da casa.
            </p>
          </div>
        </div>

        <Reveal
          delay={0.08}
          className="border-t border-line-strong pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Onze anos de clínica, em números
            </p>

            <div className="grid grid-cols-3 gap-4 sm:gap-8">
              <div>
                <p className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-ink">
                  11+
                </p>
                <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
                  anos de consultório em Taubaté
                </p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-accent">
                  8
                </p>
                <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
                  especialidades no mesmo endereço
                </p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-ink">
                  {CLINIC_RATING.googleScore} ★
                </p>
                <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
                  em {CLINIC_RATING.googleReviewsCount} avaliações no Google
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="card-floating relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line-strong bg-elevated">
              <img
                src="/images/clinic-equipment-tech.webp"
                alt="Consultório clínico iluminado com equipamentos modernos de diagnóstico"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
