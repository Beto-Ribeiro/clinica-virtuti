import React from "react";
import Image from "next/image";
import { ArrowRight, CalendarCheck2, MessageCircle, ShieldCheck } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      className="hero-surface relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-line-strong surface-transition"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,var(--accent-soft)_0%,transparent_70%)] opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,var(--accent-warm-soft)_0%,transparent_70%)] opacity-85"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <h1
              id="hero-titulo"
              className="font-display text-[2.45rem] sm:text-5xl lg:text-[3.7rem] font-semibold leading-[1.04] tracking-[-0.04em] text-ink"
            >
              Cuidado médico completo,{" "}
              <span className="text-accent">no seu tempo.</span>
            </h1>

            <p className="max-w-lg text-base sm:text-[1.125rem] leading-relaxed text-ink-secondary">
              Oito especialidades no mesmo endereço em Taubaté, com atenção de
              verdade para adultos, crianças e idosos.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Button
                href={buildWhatsAppUrl()}
                variant="primary"
                external
                fullWidthMobile
                className="min-h-[54px] px-7 py-3.5 text-[0.975rem] font-semibold shadow-[var(--shadow-cta)]"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Agendar pelo WhatsApp</span>
              </Button>

              <Button
                href="#especialidades"
                variant="secondary"
                fullWidthMobile
                className="min-h-[54px] px-6 py-3.5 text-[0.975rem] font-semibold border-ink/25"
              >
                <span>Ver especialidades</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
            </div>

            <ul className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-2">
              <li className="rounded-2xl border border-line-strong bg-elevated px-3.5 py-3 shadow-[var(--shadow-card)]">
                <p className="font-display text-xl sm:text-2xl font-semibold text-accent">
                  {CLINIC_INFO.foundedYear}
                </p>
                <p className="text-xs font-medium text-ink-secondary mt-0.5">
                  Em atividade
                </p>
              </li>
              <li className="rounded-2xl border border-line-strong bg-elevated px-3.5 py-3 shadow-[var(--shadow-card)]">
                <p className="font-display text-xl sm:text-2xl font-semibold text-accent">
                  8h–20h
                </p>
                <p className="text-xs font-medium text-ink-secondary mt-0.5">
                  Seg a Sex
                </p>
              </li>
              <li className="rounded-2xl border border-line-strong bg-elevated px-3.5 py-3 shadow-[var(--shadow-card)]">
                <p className="font-display text-xl sm:text-2xl font-semibold text-accent">
                  8 áreas
                </p>
                <p className="text-xs font-medium text-ink-secondary mt-0.5">
                  No mesmo lugar
                </p>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[2rem] bg-[#0B261F] p-2 sm:p-2.5 ring-1 ring-white/15 shadow-[0_28px_64px_-16px_rgba(8,31,25,0.38)]">
              <div className="hero-sheen relative aspect-[4/3] w-full overflow-hidden rounded-[1.55rem] bg-[#0B261F]">
                <Image
                  src="/images/hero-clinic-hd.webp"
                  alt="Médica em consulta acolhedora com paciente sorrindo em consultório moderno e iluminado"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051712]/80 via-[#051712]/15 to-[#051712]/25" />

                <div className="float-gentle absolute top-3.5 left-3.5 sm:top-5 sm:left-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-[var(--bg-glass-strong)] backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-ink shadow-[var(--shadow-card)]">
                  <ShieldCheck size={15} className="text-accent shrink-0" aria-hidden="true" />
                  <span>Atendimento humanizado</span>
                </div>

                <div className="float-gentle-delayed absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-[350px] rounded-2xl border border-white/30 bg-[var(--bg-glass-strong)] backdrop-blur-lg p-3 sm:p-3.5 shadow-[var(--shadow-float)] flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-fg shadow-sm">
                    <CalendarCheck2 size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-ink leading-tight">
                      Consultas sem burocracia
                    </p>
                    <p className="text-[11px] sm:text-xs text-ink-secondary mt-0.5 leading-snug">
                      Horários confirmados pelo WhatsApp
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-2.5 text-right text-[11px] text-ink-muted">
              Imagem ilustrativa do conceito de atendimento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
