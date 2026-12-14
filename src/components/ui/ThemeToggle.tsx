"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
      aria-pressed={isDark}
      title={isDark ? "Tema claro" : "Tema escuro"}
      className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-elevated/80 text-ink-secondary hover:text-ink hover:border-line-strong surface-transition cursor-pointer ${className}`}
    >
      <Sun
        size={18}
        strokeWidth={1.75}
        aria-hidden="true"
        className={`absolute transition-all duration-200 ${
          isDark
            ? "opacity-100 scale-100 rotate-0"
            : "opacity-0 scale-75 -rotate-45 pointer-events-none"
        }`}
      />
      <Moon
        size={18}
        strokeWidth={1.75}
        aria-hidden="true"
        className={`absolute transition-all duration-200 ${
          isDark
            ? "opacity-0 scale-75 rotate-45 pointer-events-none"
            : "opacity-100 scale-100 rotate-0"
        }`}
      />
    </button>
  );
}
