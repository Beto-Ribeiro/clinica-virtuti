"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, MessageCircle, RotateCcw } from "lucide-react";
import { EXPERIENCE_STEPS, SPECIALTIES } from "@/data/clinic";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";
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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-titulo"
      className="section-anchor py-16 sm:py-24 border-t border-line bg-surface/50 surface-transition"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-14 sm:space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warm">
              Experiência Virtuti
            </p>
            <h2
              id="experiencia-titulo"
              className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.14] text-ink"
            >
              Atendimento organizado desde a primeira mensagem.
            </h2>
          </Reveal>
          <p className="text-xs text-ink-muted max-w-xs">
            Fluxo orientativo demonstrativo, sujeito aos protocolos internos da recepção.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {EXPERIENCE_STEPS.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 0.06}>
              <div className="h-full rounded-[1.375rem] border border-line bg-elevated p-6 surface-transition">
                <span className="font-editorial text-2xl text-accent">
                  {item.number}
                </span>
                <h3 className="mt-3 text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="rounded-[1.75rem] border border-line-strong bg-elevated p-5 sm:p-8 lg:p-10 shadow-[var(--shadow-soft)] surface-transition">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      Orientador de contato · 3 passos
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl sm:text-[1.75rem] font-normal text-ink">
                      Prepare sua mensagem para a recepção
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5" aria-label="Progresso do orientador">
                    {[1, 2, 3].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setStep(num as 1 | 2 | 3)}
                        aria-label={`Ir para o passo ${num}`}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          step === num
                            ? "w-8 bg-accent"
                            : step > num
                            ? "w-2.5 bg-accent/55"
                            : "w-2.5 bg-subtle"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-h-[168px]">
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: DURATION.quick, ease: EASE_PREMIUM }}
                        className="space-y-3"
                      >
                        <p className="text-sm font-medium text-ink">
                          1. Para quem você busca atendimento?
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
                                className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-medium border transition-colors cursor-pointer ${
                                  active
                                    ? "bg-accent text-accent-fg border-accent"
                                    : "bg-surface text-ink border-line hover:border-line-strong"
                                }`}
                              >
                                {item.label}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: DURATION.quick, ease: EASE_PREMIUM }}
                        className="space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-medium text-ink">
                            2. Qual área mais se aproxima da sua necessidade?
                          </p>
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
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
                                className={`min-h-[40px] rounded-full px-3.5 py-2 text-xs sm:text-[0.8125rem] font-medium border transition-colors cursor-pointer ${
                                  active
                                    ? "bg-accent text-accent-fg border-accent"
                                    : "bg-surface text-ink-secondary border-line hover:text-ink hover:border-line-strong"
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: DURATION.quick, ease: EASE_PREMIUM }}
                        className="space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-medium text-ink">
                            3. Qual período costuma ser mais confortável?
                          </p>
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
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
                                className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-medium border transition-colors cursor-pointer ${
                                  active
                                    ? "bg-accent text-accent-fg border-accent"
                                    : "bg-surface text-ink border-line hover:border-line-strong"
                                }`}
                              >
                                {slot.label}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-line text-xs text-ink-muted">
                  <span>Resumo:</span>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="rounded-full bg-surface px-2.5 py-1 text-ink hover:bg-subtle cursor-pointer"
                  >
                    {profile}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="rounded-full bg-surface px-2.5 py-1 text-ink hover:bg-subtle cursor-pointer"
                  >
                    {specialty}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="rounded-full bg-surface px-2.5 py-1 text-ink hover:bg-subtle cursor-pointer"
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
                    className="inline-flex items-center gap-1 ml-auto text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <RotateCcw size={12} aria-hidden="true" />
                    <span>Reiniciar</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  Prévia da mensagem
                </p>
                <p className="text-sm leading-relaxed text-ink bg-elevated rounded-xl border border-line p-4">
                  {`"${generatedMessage}"`}
                </p>
                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5">
                  <a
                    href={buildWhatsAppUrl(generatedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-fg hover:bg-accent-hover transition-colors"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Enviar no WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-line-strong bg-elevated px-4 py-3 text-sm font-medium text-ink hover:bg-subtle/60 transition-colors cursor-pointer"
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
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
