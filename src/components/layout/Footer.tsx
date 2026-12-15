import React from "react";
import { ArrowUp, MapPin, MessageCircle, Phone } from "lucide-react";
import { CLINIC_INFO, NAV_LINKS, SPECIALTIES } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="cv-auto bg-elevated text-ink border-t border-line-strong pt-14 sm:pt-20 pb-28 lg:pb-10 surface-transition overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Topo conversacional */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-line-strong items-end">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
              Sua saúde importa.
              <br />
              Fale conosco hoje.
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <p className="text-sm text-ink-secondary">
              Informe seu nome ou a especialidade. Nossa recepção responde direto
              pelo WhatsApp.
            </p>
            <form
              action={`https://wa.me/${CLINIC_INFO.whatsappRaw}`}
              method="get"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-line-strong bg-surface p-1.5 pl-4 focus-within:border-accent transition-colors"
            >
              <label htmlFor="footer-whatsapp-input" className="sr-only">
                Seu nome ou especialidade desejada
              </label>
              <input
                id="footer-whatsapp-input"
                type="text"
                name="text"
                placeholder="Seu nome ou especialidade..."
                className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="submit"
                className="btn-shine inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg hover:bg-accent-hover shadow-[var(--shadow-cta)] transition-colors cursor-pointer"
              >
                Quero agendar
              </button>
            </form>
          </div>
        </div>

        {/* Colunas de navegação e contato */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 sm:py-12">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Site
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#inicio"
                  className="text-ink-secondary hover:text-ink transition-colors"
                >
                  Início
                </a>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-ink-secondary hover:text-ink transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#diferenciais"
                  className="text-ink-secondary hover:text-ink transition-colors"
                >
                  Diferenciais
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Especialidades
            </p>
            <ul className="space-y-2.5 text-sm">
              {SPECIALTIES.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <a
                    href="#especialidades"
                    className="text-ink-secondary hover:text-ink transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Atendimento
            </p>
            <div className="space-y-2 text-sm text-ink-secondary">
              <p>{CLINIC_INFO.hoursDisplay}</p>
              <p>{CLINIC_INFO.addressStreet}</p>
              <p>
                {CLINIC_INFO.addressNeighborhood}, {CLINIC_INFO.addressCity} -{" "}
                {CLINIC_INFO.addressState}
              </p>
              <p className="text-xs text-ink-muted">
                Estacionamento amplo em frente
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Fale direto
            </p>
            <div className="space-y-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="block font-display text-lg font-semibold text-ink hover:text-accent transition-colors"
              >
                {CLINIC_INFO.whatsappDisplay}
              </a>
              <a
                href={CLINIC_INFO.phoneHref}
                className="block text-sm text-ink-secondary hover:text-ink transition-colors"
              >
                Telefone: {CLINIC_INFO.phoneDisplay}
              </a>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir WhatsApp da Clínica Virtuti"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-surface text-ink hover:bg-accent hover:text-accent-fg hover:border-accent transition-colors"
              >
                <MessageCircle size={16} aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.phoneHref}
                aria-label={`Ligar para ${CLINIC_INFO.phoneDisplay}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-surface text-ink hover:bg-accent hover:text-accent-fg hover:border-accent transition-colors"
              >
                <Phone size={16} aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir endereço no Google Maps"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-surface text-ink hover:bg-accent hover:text-accent-fg hover:border-accent transition-colors"
              >
                <MapPin size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Assinatura arquitetônica gigante */}
        <div
          data-reveal=""
          aria-hidden="true"
          className="pt-2 pb-6 sm:pb-8 select-none overflow-hidden"
        >
          <p className="font-display text-[clamp(4.4rem,18.5vw,14.5rem)] font-bold leading-[0.82] tracking-[-0.055em] text-center whitespace-nowrap">
            <span className="text-ink/[0.09]">Vir</span>
            <span className="footer-wordmark-accent text-accent">tuti</span>
          </p>
        </div>

        {/* Rodapé inferior */}
        <div className="border-t border-line pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
          <p>
            © 2026 Clínica Virtuti · {CLINIC_INFO.legalName} · CNPJ{" "}
            {CLINIC_INFO.cnpj}
          </p>
          <p>Proposta conceitual · Imagens ilustrativas.</p>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1.5 font-semibold text-ink-secondary hover:text-ink transition-colors min-h-[36px] px-2"
          >
            <span>Voltar ao topo</span>
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
