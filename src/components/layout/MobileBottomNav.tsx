"use client";

import React, { useMemo } from "react";
import { Home, Layers, MapPin, MessageCircle, Users } from "lucide-react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const MOBILE_ITEMS = [
  { id: "inicio", label: "Início", href: "#inicio", icon: Home },
  { id: "especialidades", label: "Áreas", href: "#especialidades", icon: Layers },
  { id: "equipe", label: "Equipe", href: "#equipe", icon: Users },
  { id: "contato", label: "Local", href: "#contato", icon: MapPin },
] as const;

export function MobileBottomNav() {
  const ids = useMemo(
    () => ["inicio", "sobre", "especialidades", "experiencia", "diferenciais", "equipe", "duvidas", "contato"],
    []
  );
  const rawActive = useActiveSection(ids);

  const normalizedActive = useMemo(() => {
    if (rawActive === "inicio" || rawActive === "sobre") return "inicio";
    if (rawActive === "especialidades" || rawActive === "experiencia" || rawActive === "diferenciais") {
      return "especialidades";
    }
    if (rawActive === "equipe") return "equipe";
    return "contato";
  }, [rawActive]);

  return (
    <nav
      aria-label="Navegação rápida para smartphone e tablet"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden px-3 pt-2 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pointer-events-none"
    >
      <div className="mx-auto max-w-md pointer-events-auto rounded-[1.5rem] border border-line-strong bg-[var(--bg-glass-strong)] backdrop-blur-lg shadow-[var(--shadow-float)] px-1.5 py-1.5 flex items-center justify-between gap-1 surface-transition">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = normalizedActive === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={`flex-1 min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1.5 text-[11px] font-medium transition-colors duration-200 ${
                isActive
                  ? "bg-subtle text-ink"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <Icon
                size={18}
                strokeWidth={isActive ? 2 : 1.65}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </a>
          );
        })}

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar consulta pelo WhatsApp"
          className="flex-1 min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-accent text-accent-fg px-2 py-1.5 text-[11px] font-semibold hover:bg-accent-hover transition-colors"
        >
          <MessageCircle size={18} strokeWidth={1.9} aria-hidden="true" />
          <span>Agendar</span>
        </a>
      </div>
    </nav>
  );
}
