"use client";

import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeMode;
  mounted: boolean;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = "virtuti-theme";
const THEME_EVENT = "virtuti-theme-change";

export const ThemeContext = createContext<ThemeContextValue | null>(null);

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  try {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark") return "dark";
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function getServerThemeSnapshot(): ThemeMode {
  return "light";
}

function emptySubscribe() {
  return () => {};
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    let revealObserver: IntersectionObserver | null = null;
    let wordObserver: IntersectionObserver | null = null;
    let wordRaf: number | null = null;
    let wordScrollHandler: (() => void) | null = null;

    const timer = window.setTimeout(() => {
      const elements = Array.from(document.querySelectorAll("[data-reveal]"));
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        elements.forEach((el) => el.setAttribute("data-reveal", "visible"));
        return;
      }

      if (elements.length > 0) {
        revealObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.setAttribute("data-reveal", "visible");
                revealObserver?.unobserve(entry.target);
              }
            }
          },
          { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
        );

        elements.forEach((el) => revealObserver?.observe(el));
      }

      const wordBlock = document.querySelector<HTMLElement>("[data-word-reveal]");
      if (wordBlock) {
        const spans = wordBlock.querySelectorAll<HTMLSpanElement>("[data-word]");
        const total = Math.max(1, spans.length);
        let isWordVisible = false;

        const updateWordOpacity = () => {
          wordRaf = null;
          const rect = wordBlock.getBoundingClientRect();
          const vh = window.innerHeight || 800;
          const start = vh * 0.92;
          const end = vh * 0.34;
          const raw = (start - rect.top) / Math.max(1, start - end);
          const progress = Math.max(0.25, Math.min(1, raw));

          spans.forEach((span, idx) => {
            const threshold = idx / total;
            const alpha = Math.max(
              0.56,
              Math.min(1, (progress - threshold * 0.65) / 0.35)
            );
            span.style.opacity = alpha.toFixed(2);
          });
        };

        wordScrollHandler = () => {
          if (!isWordVisible || wordRaf !== null) return;
          wordRaf = window.requestAnimationFrame(updateWordOpacity);
        };

        wordObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              isWordVisible = entry.isIntersecting;
              if (isWordVisible && wordRaf === null) {
                wordRaf = window.requestAnimationFrame(updateWordOpacity);
              }
            }
          },
          { threshold: 0, rootMargin: "40px 0px" }
        );

        wordObserver.observe(wordBlock);
        window.addEventListener("scroll", wordScrollHandler, { passive: true });
      }
    }, 150);

    return () => {
      window.clearTimeout(timer);
      revealObserver?.disconnect();
      wordObserver?.disconnect();
      if (wordScrollHandler) {
        window.removeEventListener("scroll", wordScrollHandler);
      }
      if (wordRaf !== null) {
        window.cancelAnimationFrame(wordRaf);
      }
    };
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    const apply = () => {
      if (next === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignora erro caso storage esteja restrito
      }
      window.dispatchEvent(new Event(THEME_EVENT));
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    if (!reduced && typeof docWithVT.startViewTransition === "function") {
      docWithVT.startViewTransition(apply);
    } else {
      apply();
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  const value = useMemo(
    () => ({
      theme,
      mounted,
      setTheme,
      toggleTheme,
    }),
    [theme, mounted, setTheme, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
