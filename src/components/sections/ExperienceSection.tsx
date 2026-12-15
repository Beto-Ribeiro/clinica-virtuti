"use client";

import React, { useMemo, useState } from "react";
import { Check, Clock, Copy, MessageCircle, RotateCcw } from "lucide-react";
import { EXPERIENCE_STEPS, SPECIALTIES } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";

const PATIENT_PROFILES = [
  { id: "self", label: "Para mim" },
  { id: "child", label: "Para criança ou adolescente" },
  { id: "family", label: "Para familiar" },
] as const;

const TIME_WINDOWS = [
  { id: "manha", label: "Manhã (8h às 12h)" },
  { id: "tarde", label: "Tarde (12h às 17h)" },
  { id: "noite", label: "Fim do dia (17h às 20h)" },
] as const;

export function ExperienceSection() {
  const [profile, setProfile] = useState<string>("Para mim");
  const [specialty, setSpecialty] = useState<string>("Ainda não tenho certeza");
  const [timeWindow, setTimeWindow] = useState<string>("Manhã (8h às 12h)");
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const areaOptions = useMemo(
    () => ["Ainda não tenho certeza", ...SPECIALTIES.map((s) => s.name)],
    []
  );

  const generatedMessage = useMemo(() => {
    const targetPhrase =
      profile === "Para mim"
        ? "para mim"
        : profile === "Para criança ou adolescente"
        ? "para uma criança ou adolescente"
        : "para um familiar";

    const specialtyPhrase =
      specialty === "Ainda não tenho certeza"
        ? "Gostaria de orientação sobre a especialidade indicada"
        : `Tenho interesse na área de ${specialty}`;

    return `Olá! Gostaria de verificar disponibilidade na Clínica Virtuti (${targetPhrase}). ${specialtyPhrase} e tenho preferência pelo período: ${timeWindow}.`;
  }, [profile, specialty, timeWindow]);

  const progressWidth = step === 1 ? "w-1/3" : step === 2 ? "w-2/3" : "w-full";
  const momentumLabel =
    step === 1
      ? "Faltam 2 toques"
      : step === 2
      ? "Último passo"
      : "Pronto para enviar";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopyError(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 3200);
    }
  };

  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-titulo"
      className="section-anchor cv-auto py-16 sm:py-24 bg-canvas surface-transition"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10 sm:space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <Reveal className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Como funciona
            </p>
            <h2
              id="experiencia-titulo"
              className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-ink"
            >
              Do primeiro contato ao retorno, sem complicação.
            </h2>
          </Reveal>
          <p className="text-xs sm:text-sm text-ink-muted max-w-xs">
            Fluxo ilustrativo de atendimento. Prazos e retornos são confirmados
            pela recepção.
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-12 right-12 h-px bg-line-strong"
          />
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {EXPERIENCE_STEPS.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 0.05}>
                <div className="card-floating h-full rounded-[1.25rem] sm:rounded-[1.5rem] border border-line-strong bg-elevated p-4 sm:p-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft font-display text-sm font-semibold text-accent ring-4 ring-elevated">
                    {item.number}
                  </span>
                  <h3 className="mt-3 text-sm sm:text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="card-floating rounded-[1.75rem] border border-line-strong bg-surface p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-warm">
                        <Clock size={13} aria-hidden="true" />
                        <span>Pronto em 20 segundos · Passo {step} de 3</span>
                      </p>
                      <h3 className="mt-1 font-display text-2xl sm:text-[1.75rem] font-semibold text-ink">
                        Monte seu contato para o WhatsApp
                      </h3>
                    </div>

                    <div
                      className="flex items-center gap-1"
                      aria-label="Progresso do orientador"
                    >
                      {[1, 2, 3].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setStep(num as 1 | 2 | 3)}
                          aria-label={`Ir para o passo ${num}`}
                          aria-current={step === num ? "step" : undefined}
                          className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full cursor-pointer hover:bg-elevated transition-colors"
                        >
                          <span
                            className={`block h-2.5 rounded-full transition-all duration-200 ${
                              step === num
                                ? "w-7 bg-accent"
                                : step > num
                                ? "w-2.5 bg-accent/55"
                                : "w-2.5 bg-line-strong"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-ink-secondary">
                      <span>Progresso do atendimento</span>
                      <span className="font-semibold text-accent">
                        {momentumLabel}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-line-strong">
                      <div
                        className={`h-full rounded-full bg-accent transition-all duration-300 ease-out ${progressWidth}`}
                      />
                    </div>
                  </div>
                </div>

                <div className="min-h-[160px]">
                  {step === 1 && (
                    <div key="step-1" className="animate-step-in space-y-3">
                      <p className="text-sm font-semibold text-ink">
                        1. Para quem é a consulta?
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        {PATIENT_PROFILES.map((item) => {
                          const active = profile === item.label;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setProfile(item.label);
                                setStep(2);
                              }}
                              className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-medium border transition-all cursor-pointer ${
                                active
                                  ? "bg-accent text-accent-fg border-accent shadow-sm"
                                  : "bg-elevated text-ink border-line-strong hover:border-accent/50"
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div key="step-2" className="animate-step-in space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-ink">
                          2. Qual área você procura?
                        </p>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-xs font-semibold text-accent hover:underline cursor-pointer"
                        >
                          Voltar
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {areaOptions.map((option) => {
                          const active = specialty === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => {
                                setSpecialty(option);
                                setStep(3);
                              }}
                              className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs sm:text-[0.8125rem] font-medium border transition-all cursor-pointer ${
                                active
                                  ? "bg-accent text-accent-fg border-accent shadow-sm"
                                  : "bg-elevated text-ink-secondary border-line-strong hover:text-ink hover:border-accent/50"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div key="step-3" className="animate-step-in space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-ink">
                          3. Qual horário fica melhor?
                        </p>
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="text-xs font-semibold text-accent hover:underline cursor-pointer"
                        >
                          Voltar
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {TIME_WINDOWS.map((slot) => {
                          const active = timeWindow === slot.label;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => setTimeWindow(slot.label)}
                              className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-medium border transition-all cursor-pointer ${
                                active
                                  ? "bg-accent text-accent-fg border-accent shadow-sm"
                                  : "bg-elevated text-ink border-line-strong hover:border-accent/50"
                              }`}
                            >
                              {slot.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-line-strong text-xs text-ink-muted">
                  <span>Resumo:</span>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="rounded-full border border-line-strong bg-elevated px-2.5 py-1 text-ink hover:border-accent/40 cursor-pointer"
                  >
                    {profile}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="rounded-full border border-line-strong bg-elevated px-2.5 py-1 text-ink hover:border-accent/40 cursor-pointer"
                  >
                    {specialty}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="rounded-full border border-line-strong bg-elevated px-2.5 py-1 text-ink hover:border-accent/40 cursor-pointer"
                  >
                    {timeWindow}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfile("Para mim");
                      setSpecialty("Ainda não tenho certeza");
                      setTimeWindow("Manhã (8h às 12h)");
                      setStep(1);
                    }}
                    className="inline-flex items-center gap-1 ml-auto font-medium text-ink-secondary hover:text-ink cursor-pointer"
                  >
                    <RotateCcw size={12} aria-hidden="true" />
                    <span>Reiniciar</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-line-strong bg-elevated p-5 sm:p-6 space-y-4 shadow-[var(--shadow-soft)]">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                  Prévia pronta
                </p>
                <p className="text-sm leading-relaxed text-ink bg-surface rounded-xl border border-line-strong p-4 select-all">
                  {`"${generatedMessage}"`}
                </p>
                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5">
                  <a
                    href={buildWhatsAppUrl(generatedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn-shine flex-1 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-fg hover:bg-accent-hover transition-all ${
                      step === 3
                        ? "shadow-[var(--shadow-cta)] ring-2 ring-accent/35"
                        : "shadow-sm"
                    }`}
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Enviar no WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-3 text-sm font-semibold text-ink hover:bg-subtle/70 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check size={16} className="text-accent" aria-hidden="true" />
                        <span>Copiada</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
                {copyError && (
                  <p className="text-xs text-warm" role="status">
                    Selecione o texto acima para copiar manualmente.
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
