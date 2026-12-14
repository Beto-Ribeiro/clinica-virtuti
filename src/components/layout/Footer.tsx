import React from "react";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandMark } from "@/components/ui/BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/65 pb-24 lg:pb-0 surface-transition">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-line">
          <div className="md:col-span-5 space-y-4">
            <BrandMark showSubtitle />
            <p className="text-sm leading-relaxed text-ink-secondary max-w-sm">
              Atendimento médico, saúde mental e reabilitação no Jardim das Nações,
              em Taubaté. Um espaço pensado para cuidar com calma, desde 2015.
            </p>
            <p className="text-xs text-ink-muted">
              Razão social: {CLINIC_INFO.legalName} · CNPJ {CLINIC_INFO.cnpj}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Navegação
            </p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-ink-secondary hover:text-ink transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#duvidas"
                  className="text-sm text-ink-secondary hover:text-ink transition-colors"
                >
                  Perguntas frequentes
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Unidade Taubaté
            </p>
            <div className="space-y-2 text-sm text-ink-secondary">
              <p>{CLINIC_INFO.fullAddress}</p>
              <p>{CLINIC_INFO.hoursDisplay}</p>
              <p>
                Telefone:{" "}
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-ink font-medium hover:underline"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink font-medium hover:underline"
                >
                  {CLINIC_INFO.whatsappDisplay}
                </a>
              </p>
              <p className="text-xs text-ink-muted pt-1">
                Instagram e e-mail institucional a confirmar na publicação oficial.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-muted">
          <p>
            Clínica Virtuti · Taubaté, SP. Informações institucionais baseadas em registros públicos verificáveis.
          </p>
          <p>
            Proposta conceitual de demonstração · Imagens ilustrativas geradas por IA.
          </p>
        </div>
      </div>
    </footer>
  );
}
