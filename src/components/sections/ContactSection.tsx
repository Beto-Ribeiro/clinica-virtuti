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
  const [showInteractiveMap, setShowInteractiveMap] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="section-anchor cv-auto py-16 sm:py-24 border-t border-line bg-surface/45 surface-transition"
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
                className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.14] text-ink"
              >
                No Jardim das Nações, com acesso simples e direto.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                Para verificar horários, valores e especialidades disponíveis,
                fale diretamente com a recepção pelo WhatsApp ou telefone.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[1.5rem] border border-line bg-elevated p-6 sm:p-7 space-y-5 shadow-[var(--shadow-soft)] surface-transition">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    size={19}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div className="space-y-2 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      Endereço
                    </p>
                    <p className="text-sm sm:text-base font-medium text-ink">
                      {CLINIC_INFO.fullAddress}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink hover:border-line-strong transition-colors cursor-pointer"
                      >
                        {copiedAddress ? (
                          <>
                            <Check size={14} className="text-accent" aria-hidden="true" />
                            <span>Endereço copiado</span>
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
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink hover:border-line-strong transition-colors"
                      >
                        <span>Abrir no Google Maps</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="border-t border-line pt-5 flex items-start gap-3.5">
                  <Clock
                    size={19}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      Horário de atendimento
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-medium text-ink">
                      {CLINIC_INFO.hoursDisplay}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {CLINIC_INFO.weekendStatus}
                    </p>
                  </div>
                </div>

                <div className="border-t border-line pt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-[0.8125rem] xl:text-sm font-medium whitespace-nowrap text-accent-fg hover:bg-accent-hover transition-colors"
                  >
                    <MessageCircle size={16} className="shrink-0" aria-hidden="true" />
                    <span>WhatsApp {CLINIC_INFO.whatsappDisplay}</span>
                  </a>

                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-3 text-[0.8125rem] xl:text-sm font-medium whitespace-nowrap text-ink hover:bg-subtle/60 transition-colors"
                  >
                    <Phone size={15} className="shrink-0" aria-hidden="true" />
                    <span>Ligar {CLINIC_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <div className="rounded-xl bg-surface/80 border border-line px-4 py-3 text-xs text-ink-muted">
                  Canais digitais complementares (Instagram e e-mail institucional):{" "}
                  <span className="font-medium text-ink-secondary">
                    a confirmar na publicação oficial.
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="overflow-hidden rounded-[1.5rem] border border-line bg-elevated shadow-[var(--shadow-soft)] surface-transition">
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
                <div className="p-8 sm:p-10 aspect-[4/3] flex flex-col justify-between bg-surface/75">
                  <div className="space-y-3">
                    <span className="inline-flex items-center rounded-full border border-line bg-elevated px-3 py-1 text-xs font-medium text-ink-secondary">
                      Jardim das Nações · Taubaté - SP
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-ink">
                      {CLINIC_INFO.addressStreet}
                    </h3>
                    <p className="text-sm text-ink-secondary max-w-sm leading-relaxed">
                      Região de acesso fácil próximo à Avenida Tiradentes e ao
                      Taubaté Shopping, com estacionamento amplo em frente à
                      entrada principal.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-line">
                    <button
                      type="button"
                      onClick={() => setShowInteractiveMap(true)}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg hover:bg-accent-hover transition-colors cursor-pointer"
                    >
                      Carregar mapa interativo
                    </button>
                    <a
                      href={CLINIC_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-line-strong bg-elevated px-4 py-2.5 text-sm font-medium text-ink hover:bg-subtle/60 transition-colors"
                    >
                      <span>Traçar rota</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              <div className="px-5 py-3.5 border-t border-line bg-elevated flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                <span>Estacionamento amplo em frente</span>
                <span>Acesso para cadeirantes</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
