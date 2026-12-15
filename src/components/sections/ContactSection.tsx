"use client";

import React, { useState } from "react";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";

export function ContactSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [showInteractiveMap, setShowInteractiveMap] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.fullAddress);
      setCopyError(false);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 3200);
    }
  };

  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="section-anchor cv-auto py-16 sm:py-24 border-t border-line-strong bg-surface-warm surface-transition"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warm">
                Localização e contato
              </p>
              <h2
                id="contato-titulo"
                className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-ink"
              >
                No Jardim das Nações, com acesso direto.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                Fale com nossa recepção para consultar horários ou tirar dúvidas
                antes de vir.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="card-floating rounded-[1.5rem] border border-line-strong bg-elevated p-6 sm:p-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <MapPin size={19} aria-hidden="true" />
                  </span>
                  <div className="space-y-2 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      Endereço
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-ink select-all">
                      {CLINIC_INFO.fullAddress}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-accent/50 transition-colors cursor-pointer"
                      >
                        {copiedAddress ? (
                          <>
                            <Check size={14} className="text-accent" aria-hidden="true" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} aria-hidden="true" />
                            <span>Copiar endereço</span>
                          </>
                        )}
                      </button>

                      <a
                        href={CLINIC_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-accent/50 transition-colors"
                      >
                        <span>Google Maps</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    </div>
                    {copyError && (
                      <p className="text-xs text-warm" role="status">
                        Toque no endereço acima para copiar manualmente.
                      </p>
                    )}
                  </div>
                </div>

                <div className="border-t border-line pt-5 flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warm-soft text-warm">
                    <Clock size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      Horário
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-ink">
                      {CLINIC_INFO.hoursDisplay}
                    </p>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {CLINIC_INFO.weekendStatus}
                    </p>
                  </div>
                </div>

                <div className="border-t border-line pt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-[0.8125rem] xl:text-sm font-semibold whitespace-nowrap text-accent-fg hover:bg-accent-hover shadow-[var(--shadow-cta)] transition-colors"
                  >
                    <MessageCircle size={16} className="shrink-0" aria-hidden="true" />
                    <span>WhatsApp {CLINIC_INFO.whatsappDisplay}</span>
                  </a>

                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-3 text-[0.8125rem] xl:text-sm font-semibold whitespace-nowrap text-ink hover:bg-subtle/70 transition-colors"
                  >
                    <Phone size={15} className="shrink-0" aria-hidden="true" />
                    <span>Ligar {CLINIC_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="card-floating overflow-hidden rounded-[1.5rem] border border-line-strong bg-elevated">
              {showInteractiveMap ? (
                <div className="relative aspect-[4/3] w-full bg-surface">
                  <iframe
                    title="Mapa de localização da Clínica Virtuti em Taubaté"
                    src={CLINIC_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <div className="p-7 sm:p-10 aspect-[4/3] flex flex-col justify-between bg-surface">
                  <div className="space-y-3">
                    <span className="inline-flex items-center rounded-full border border-line-strong bg-elevated px-3 py-1 text-xs font-semibold text-accent">
                      {CLINIC_INFO.addressNeighborhood} · {CLINIC_INFO.addressCity}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                      {CLINIC_INFO.addressStreet}
                    </h3>
                    <p className="text-sm text-ink-secondary max-w-sm leading-relaxed">
                      Fácil acesso perto da Av. Tiradentes e do Taubaté Shopping,
                      com estacionamento amplo na frente.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-line-strong">
                    <button
                      type="button"
                      onClick={() => setShowInteractiveMap(true)}
                      className="btn-shine inline-flex min-h-[46px] items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg hover:bg-accent-hover transition-colors cursor-pointer"
                    >
                      Abrir mapa interativo
                    </button>
                    <a
                      href={CLINIC_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-line-strong bg-elevated px-4 py-2.5 text-sm font-semibold text-ink hover:bg-subtle/60 transition-colors"
                    >
                      <span>Traçar rota</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              <div className="px-5 py-3.5 border-t border-line-strong bg-elevated flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-ink-secondary">
                <span>Estacionamento amplo em frente</span>
                <span>Acesso para cadeirantes</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <div className="mt-8 sm:mt-10 rounded-[1.5rem] border border-line-strong bg-elevated p-5 sm:p-7 shadow-[var(--shadow-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                Atendimento direto · {CLINIC_INFO.addressCity}
              </p>
              <p className="font-display text-lg sm:text-xl font-semibold text-ink">
                Prefere verificar horários agora com nossa recepção?
              </p>
            </div>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-fg hover:bg-accent-hover shadow-[var(--shadow-cta)] transition-colors"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>Falar pelo WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
