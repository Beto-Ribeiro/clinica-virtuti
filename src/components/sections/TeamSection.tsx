import React from "react";
import { MessageCircle } from "lucide-react";
import { SPECIALISTS } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";

export function TeamSection() {
  return (
    <section
      id="equipe"
      aria-labelledby="equipe-titulo"
      className="section-anchor cv-auto py-16 sm:py-24 bg-surface border-y border-line-strong surface-transition"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10 sm:space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <Reveal className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Corpo clínico
            </p>
            <h2
              id="equipe-titulo"
              className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-ink"
            >
              Especialistas com acompanhamento próximo.
            </h2>
          </Reveal>
          <p className="text-xs sm:text-sm text-ink-secondary max-w-xs">
            Nomes confirmados em registros públicos. Fotos ilustrativas nesta
            versão demo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {SPECIALISTS.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.04}>
              <article className="card-floating h-full rounded-[1.5rem] border border-line-strong bg-elevated p-4 sm:p-5 flex items-start gap-4 sm:gap-5">
                <div className="relative h-28 w-24 sm:h-32 sm:w-28 shrink-0 overflow-hidden rounded-2xl border border-line-strong bg-surface">
                  <img
                    src={member.photo}
                    alt={member.photoAlt}
                    width={360}
                    height={360}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                        {member.role}
                      </span>
                      <span className="text-[11px] font-medium text-ink-muted">
                        {member.attendanceMode}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-xl sm:text-[1.32rem] font-semibold text-ink leading-tight">
                      {member.name}
                    </h3>

                    <p className="mt-0.5 text-xs font-medium text-ink-muted">
                      {member.registration}
                    </p>

                    <p className="mt-2 text-xs sm:text-sm leading-snug text-ink-secondary">
                      {member.shortBio}
                    </p>
                  </div>

                  <div className="pt-1">
                    <a
                      href={buildWhatsAppUrl(
                        `Olá! Gostaria de consultar a agenda de ${member.whatsappSubject} na Clínica Virtuti.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-subtle/80 hover:bg-accent hover:text-accent-fg px-3 py-1.5 text-xs font-semibold text-ink transition-colors"
                    >
                      <MessageCircle size={14} aria-hidden="true" />
                      <span>Consultar agenda</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="text-xs text-ink-muted leading-relaxed max-w-2xl">
          Aviso de transparência: retratos gerados por IA em caráter ilustrativo
          até a inclusão das fotos oficiais da equipe. A disponibilidade de cada
          especialista é confirmada pela recepção.
        </p>
      </div>
    </section>
  );
}
