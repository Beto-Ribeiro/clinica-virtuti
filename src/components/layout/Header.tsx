"use client";

import React, { useMemo } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic";
import { useActiveSection } from "@/hooks/useActiveSection";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandMark } from "@/components/ui/BrandMark";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Header() {
  const sectionIds = useMemo(
    () => ["inicio", ...NAV_LINKS.map((item) => item.id)],
    []
  );
  const activeId = useActiveSection(sectionIds);

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <div className="flex items-center justify-between gap-3 rounded-full border border-line-strong bg-[var(--bg-glass-strong)] px-4 sm:px-5 py-2 backdrop-blur-lg shadow-[var(--shadow-card)] surface-transition">
          <a
            href="#inicio"
            className="inline-flex items-center rounded-full focus-visible:outline-offset-4"
            aria-label="Clínica Virtuti - Voltar ao topo"
          >
            <BrandMark />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`px-3.5 py-2 text-sm font-medium whitespace-nowrap rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-accent-soft text-accent font-semibold"
                      : "text-ink-secondary hover:text-ink hover:bg-subtle/60"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={CLINIC_INFO.phoneHref}
              aria-label={`Ligar para ${CLINIC_INFO.phoneDisplay}`}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-elevated text-ink-secondary hover:text-ink surface-transition"
            >
              <Phone size={17} strokeWidth={1.8} aria-hidden="true" />
            </a>

            <ThemeToggle />

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine hidden sm:inline-flex min-h-[42px] items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold whitespace-nowrap text-accent-fg hover:bg-accent-hover shadow-[var(--shadow-soft)] transition-colors"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Agendar</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
