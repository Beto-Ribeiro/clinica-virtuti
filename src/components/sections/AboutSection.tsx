import React from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { CLINIC_INFO } from "@/data/clinic";

export function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="section-anchor cv-auto py-16 sm:py-24 bg-surface-warm border-b border-line-strong surface-transition"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative pb-8 sm:pb-12 pr-0 sm:pr-10">
              <div className="card-floating relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] border border-line-strong bg-elevated">
                <Image
                  src="/images/clinic-reception-happy.webp"
                  alt="Recepção ampla e iluminada com pacientes sendo acolhidos pela equipe"
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
              </div>

              <div className="card-floating float-gentle-delayed hidden sm:block absolute bottom-0 right-0 w-[210px] aspect-[4/3] overflow-hidden rounded-2xl border-2 border-elevated bg-elevated shadow-[var(--shadow-float)]">
                <Image
                  src="/images/clinic-equipment-tech.webp"
                  alt="Equipamentos de saúde modernos em sala limpa e organizada"
                  fill
                  sizes="210px"
                  className="object-cover"
                />
              </div>

              <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-warm px-3 py-1 text-xs font-semibold text-white shadow-sm">
                Desde {CLINIC_INFO.foundedYear}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warm">
              Sobre a clínica
            </p>
            <h2
              id="sobre-titulo"
              className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-ink"
            >
              Menos correria entre consultas. Mais atenção no mesmo lugar.
            </h2>

            <p className="text-base leading-relaxed text-ink-secondary">
              Desde {CLINIC_INFO.foundedYear}, a Virtuti reúne medicina, saúde
              mental, reabilitação e odontologia em Taubaté para acompanhar
              toda a família.
            </p>

            <p className="text-base leading-relaxed text-ink-secondary">
              O ambiente foge do clima frio de hospital: salas claras, troca
              direta entre especialistas e agenda que respeita o seu tempo.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="card-floating rounded-2xl border border-line-strong bg-elevated p-3.5 sm:p-4">
                <p className="font-display text-xl sm:text-2xl font-semibold text-accent">
                  {CLINIC_INFO.foundedYear}
                </p>
                <p className="text-xs text-ink-secondary mt-0.5">Em Taubaté</p>
              </div>
              <div className="card-floating rounded-2xl border border-line-strong bg-elevated p-3.5 sm:p-4">
                <p className="font-display text-xl sm:text-2xl font-semibold text-accent">
                  8h–20h
                </p>
                <p className="text-xs text-ink-secondary mt-0.5">Seg a Sex</p>
              </div>
              <div className="card-floating rounded-2xl border border-line-strong bg-elevated p-3.5 sm:p-4">
                <p className="font-display text-xl sm:text-2xl font-semibold text-accent">
                  8 áreas
                </p>
                <p className="text-xs text-ink-secondary mt-0.5">Integradas</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
