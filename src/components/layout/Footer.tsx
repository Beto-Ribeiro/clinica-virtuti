import React from "react";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandMark } from "@/components/ui/BrandMark";

export function Footer() {
  return (
    <footer className="bg-deep text-on-deep border-t border-white/10 pb-24 lg:pb-0 surface-transition">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="md:col-span-5 space-y-4">
            <BrandMark showSubtitle inverted />
            <p className="text-sm leading-relaxed text-on-deep-muted max-w-sm">
              Medicina, psicologia e reabilitação em um só endereço no Jardim das
              Nações, Taubaté, desde 2015.
            </p>
            <p className="text-xs text-on-deep-muted/85">
              {CLINIC_INFO.legalName} · CNPJ {CLINIC_INFO.cnpj}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-deep-muted">
              Navegação
            </p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-on-deep-muted hover:text-on-deep transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#duvidas"
                  className="text-sm text-on-deep-muted hover:text-on-deep transition-colors"
                >
                  Dúvidas
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-deep-muted">
              Unidade Taubaté
            </p>
            <div className="space-y-2 text-sm text-on-deep-muted">
              <p>{CLINIC_INFO.fullAddress}</p>
              <p>{CLINIC_INFO.hoursDisplay}</p>
              <p>
                Telefone:{" "}
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-on-deep font-medium hover:underline"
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
                  className="text-on-deep font-medium hover:underline"
                >
                  {CLINIC_INFO.whatsappDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-on-deep-muted/80">
          <p>Clínica Virtuti · Taubaté, SP · Dados baseados em registros públicos.</p>
          <p>Proposta conceitual de demonstração · Imagens ilustrativas.</p>
        </div>
      </div>
    </footer>
  );
}
