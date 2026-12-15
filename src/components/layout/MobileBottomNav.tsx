"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
    () => [
      "inicio",
      "galeria",
      "especialidades",
      "sobre",
      "experiencia",
      "diferenciais",
      "equipe",
      "indicacoes",
      "duvidas",
      "contato",
    ],
    []
  );
  const rawActive = useActiveSection(ids);

  const normalizedActive = useMemo(() => {
    if (rawActive === "inicio" || rawActive === "galeria" || rawActive === "sobre") {
      return "inicio";
    }
    if (
      rawActive === "especialidades" ||
      rawActive === "experiencia" ||
      rawActive === "diferenciais"
    ) {
      return "especialidades";
    }
    if (rawActive === "equipe" || rawActive === "indicacoes") return "equipe";
    return "contato";
  }, [rawActive]);

  const [isScrolling, setIsScrolling] = useState(false);
  const lastScrollYRef = useRef(0);
  const stopTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (Math.abs(currentY - lastScrollYRef.current) > 4) {
        setIsScrolling(true);
      }
      lastScrollYRef.current = currentY;

      if (stopTimerRef.current !== null) {
        window.clearTimeout(stopTimerRef.current);
      }
      stopTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
        stopTimerRef.current = null;
      }, 260);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (stopTimerRef.current !== null) {
        window.clearTimeout(stopTimerRef.current);
      }
    };
  }, []);

  const labelTransitionClass = `block overflow-hidden leading-none transition-all duration-200 ease-out ${
    isScrolling
      ? "max-h-0 opacity-0 translate-y-1 mt-0 pointer-events-none"
      : "max-h-4 opacity-100 translate-y-0 mt-0.5"
  }`;

  return (
    <nav
      aria-label="Navegação rápida para smartphone e tablet"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden px-3 pt-2 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pointer-events-none"
    >
      <div
        data-scrolling={isScrolling ? "true" : "false"}
        className={`mx-auto pointer-events-auto rounded-full border border-line-strong bg-[var(--bg-glass-strong)] backdrop-blur-xl shadow-[var(--shadow-float)] flex items-center justify-between transition-[max-width,padding,gap] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolling
            ? "max-w-[292px] px-2 py-1 gap-1"
            : "max-w-md px-2 py-1.5 gap-1"
        }`}
      >
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = normalizedActive === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              aria-label={item.label}
              className={`flex-1 flex flex-col items-center justify-center rounded-full px-1.5 text-[11px] font-medium transition-all duration-200 ${
                isScrolling ? "min-h-[44px] py-1 gap-0" : "min-h-[48px] py-1.5 gap-0.5"
              } ${
                isActive
                  ? "bg-accent-soft text-accent font-semibold"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <Icon
                size={19}
                strokeWidth={isActive ? 2.15 : 1.75}
                aria-hidden="true"
              />
              <span className={labelTransitionClass}>{item.label}</span>
            </a>
          );
        })}

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar consulta pelo WhatsApp"
          className={`flex-1 flex flex-col items-center justify-center rounded-full bg-accent text-accent-fg px-2 text-[11px] font-semibold hover:bg-accent-hover transition-all duration-200 shadow-[var(--shadow-soft)] ${
            isScrolling ? "min-h-[44px] py-1 gap-0" : "min-h-[48px] py-1.5 gap-0.5"
          }`}
        >
          <MessageCircle size={19} strokeWidth={2} aria-hidden="true" />
          <span className={labelTransitionClass}>Agendar</span>
        </a>
      </div>
    </nav>
  );
}
