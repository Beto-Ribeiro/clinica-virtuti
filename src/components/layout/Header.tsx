"use client";

import React, { useMemo } from "react";
import { motion } from "motion/react";
import { MessageCircle, Phone } from "lucide-react";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic";
import { useActiveSection } from "@/hooks/useActiveSection";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";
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
        <div className="flex items-center justify-between gap-3 rounded-full border border-line bg-[var(--bg-glass)] px-4 sm:px-5 py-2.5 backdrop-blur-md shadow-[var(--shadow-soft)] surface-transition">
          <a
            href="#inicio"
            className="inline-flex items-center rounded-full focus-visible:outline-offset-4"
            aria-label="Clínica Virtuti — Voltar ao topo"
          >
            <BrandMark />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                    isActive
                      ? "text-ink"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktopNavActive"
                      transition={{ duration: DURATION.quick, ease: EASE_PREMIUM }}
                      className="absolute inset-0 rounded-full bg-subtle/90 -z-10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={CLINIC_INFO.phoneHref}
              aria-label={`Ligar para ${CLINIC_INFO.phoneDisplay}`}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-line bg-elevated/80 text-ink-secondary hover:text-ink surface-transition"
            >
              <Phone size={17} strokeWidth={1.75} aria-hidden="true" />
            </a>

            <ThemeToggle />

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-fg hover:bg-accent-hover transition-colors"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
