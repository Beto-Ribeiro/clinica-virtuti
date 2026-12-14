"use client";

import React from "react";
import Image from "next/image";
import { VERIFIED_DIFFERENTIALS } from "@/data/clinic";
import { Reveal } from "@/components/ui/Reveal";

export function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-titulo"
      className="section-anchor py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-12 sm:space-y-16">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warm">
            Diferenciais verificáveis
          </p>
          <h2
            id="diferenciais-titulo"
            className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.14] text-ink"
          >
            Detalhes pensados para facilitar a ida à consulta.
          </h2>
        </Reveal>

        <div className="space-y-12 sm:space-y-16">
          {VERIFIED_DIFFERENTIALS.map((item, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <Reveal key={item.title} delay={0.05}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center rounded-[1.75rem] border border-line bg-surface/55 p-5 sm:p-8 lg:p-10 surface-transition">
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <figure className="overflow-hidden rounded-[1.25rem] border border-line bg-elevated">
                      <div className="relative aspect-[4/3] w-full">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 520px"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="px-4 py-2 text-[11px] text-ink-muted border-t border-line">
                        Imagem conceitual ilustrativa
                      </figcaption>
                    </figure>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      isEven ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-4"
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warm">
                      {item.eyebrow}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-normal leading-snug text-ink">
                      {item.title}
                    </h3>
                    <p className="text-base leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                    <div className="pt-4 border-t border-line flex items-baseline gap-3">
                      <span className="font-editorial text-2xl sm:text-3xl text-accent">
                        {item.metric}
                      </span>
                      <span className="text-xs sm:text-sm text-ink-muted">
                        {item.metricCaption}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
