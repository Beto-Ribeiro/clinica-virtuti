"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ArrowRight, Star } from "lucide-react";
import { CLINIC_RATING, HERO_SLIDES } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const AUTOPLAY_MS = 5000;

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getVisibilitySnapshot() {
  return document.hidden;
}

function getServerFalse() {
  return false;
}

function isFocusVisible(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  try {
    return target.matches(":focus-visible");
  } catch {
    return false;
  }
}

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerFalse
  );
  const isTabHidden = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    getServerFalse
  );

  const paused =
    isHovered || isKeyboardFocused || isTabHidden || prefersReducedMotion;

  const remainingForIndexRef = useRef<{ index: number; remaining: number }>({
    index: 0,
    remaining: AUTOPLAY_MS,
  });

  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];
  const prevSlide = prevIndex !== null ? HERO_SLIDES[prevIndex] ?? null : null;

  const goTo = (index: number) => {
    const nextIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    if (nextIndex === activeIndex) return;
    setPrevIndex(activeIndex);
    remainingForIndexRef.current = { index: nextIndex, remaining: AUTOPLAY_MS };
    setActiveIndex(nextIndex);
  };

  useEffect(() => {
    if (remainingForIndexRef.current.index !== activeIndex) {
      remainingForIndexRef.current = {
        index: activeIndex,
        remaining: AUTOPLAY_MS,
      };
    }

    if (paused) return;

    const slideIndex = activeIndex;
    const delay = Math.max(50, remainingForIndexRef.current.remaining);
    const startedAt = performance.now();
    let completed = false;

    const timer = window.setTimeout(() => {
      completed = true;
      const nextIndex = (slideIndex + 1) % HERO_SLIDES.length;
      setPrevIndex(slideIndex);
      remainingForIndexRef.current = {
        index: nextIndex,
        remaining: AUTOPLAY_MS,
      };
      setActiveIndex(nextIndex);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      if (!completed && remainingForIndexRef.current.index === slideIndex) {
        const elapsed = performance.now() - startedAt;
        remainingForIndexRef.current.remaining = Math.max(
          50,
          remainingForIndexRef.current.remaining - elapsed
        );
      }
    };
  }, [activeIndex, paused]);

  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      className="bg-canvas px-3 sm:px-6 pt-3 pb-6 sm:pt-4 sm:pb-8 surface-transition"
    >
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={(e) => {
          if (isFocusVisible(e.target)) {
            setIsKeyboardFocused(true);
          }
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsKeyboardFocused(false);
          }
        }}
        className="mx-auto max-w-6xl rounded-[1.75rem] sm:rounded-[2.25rem] overflow-hidden bg-[#071A15] text-white shadow-[0_28px_72px_-16px_rgba(8,31,25,0.34)] border border-white/10"
      >
        <div className="hero-sheen relative min-h-[440px] sm:min-h-[520px] lg:min-h-[560px] flex flex-col justify-between">
          <div className="absolute inset-0">
            {prevSlide ? (
              <img
                key={`prev-${prevSlide.id}`}
                src={prevSlide.image}
                alt=""
                aria-hidden="true"
                width={960}
                height={720}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            ) : null}

            <img
              key={prevIndex === null ? "initial-hero" : activeSlide.id}
              src={activeSlide.image}
              alt={activeSlide.alt}
              width={960}
              height={720}
              loading="eager"
              fetchPriority={prevIndex === null ? "high" : "auto"}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-center ${
                prevIndex === null ? "" : "animate-hero-slide-in"
              }`}
            />

            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(5,22,17,0.94) 0%, rgba(5,22,17,0.70) 55%, rgba(5,22,17,0.28) 100%), linear-gradient(0deg, rgba(5,22,17,0.84) 0%, transparent 45%, rgba(5,22,17,0.28) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 flex-1 flex flex-col justify-center p-6 sm:p-10 lg:p-14">
            <div className="max-w-xl space-y-5">
              <h1
                id="hero-titulo"
                className="font-display text-[2.25rem] sm:text-5xl lg:text-[3.7rem] font-semibold leading-[1.04] tracking-[-0.04em] text-white"
              >
                Cuidado médico completo,{" "}
                <span className="text-[#7BE0C3]">do começo ao fim.</span>
              </h1>

              <p className="max-w-md text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-white/85">
                Oito especialidades no mesmo espaço em Taubaté, com hora marcada
                e sem pressa.
              </p>

              <div className="pt-1">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group btn-shine inline-flex min-h-[54px] items-center gap-3.5 rounded-full bg-white pl-6 pr-2 py-2 text-sm sm:text-[0.95rem] font-semibold text-[#071A15] hover:bg-[#EAF6F1] shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)] transition-all"
                >
                  <span>Agendar consulta</span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/15 bg-[#051611]/80 px-6 sm:px-10 lg:px-14 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-white/80">
            <a
              href="#indicacoes"
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#7BE0C3] transition-colors"
            >
              <Star
                size={13}
                className="fill-[#7BE0C3] text-[#7BE0C3] shrink-0"
                aria-hidden="true"
              />
              <span>
                {CLINIC_RATING.googleScore} no {CLINIC_RATING.sourceLabel} ·{" "}
                {CLINIC_RATING.googleReviewsCount} avaliações
              </span>
            </a>

            <div
              role="tablist"
              aria-label="Slides em destaque da Clínica Virtuti"
              className="flex items-center gap-1"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Ver imagem ${idx + 1} de ${HERO_SLIDES.length}: ${slide.label}`}
                    data-slide-index={idx}
                    onClick={() => goTo(idx)}
                    className="group inline-flex min-h-[36px] min-w-[28px] items-center justify-center px-1 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7BE0C3]"
                  >
                    {active ? (
                      <span className="relative block h-1.5 w-8 overflow-hidden rounded-full bg-white/30">
                        {prefersReducedMotion ? (
                          <span className="absolute inset-0 rounded-full bg-[#7BE0C3]" />
                        ) : (
                          <span
                            key={activeIndex}
                            data-paused={paused ? "true" : "false"}
                            className="hero-dot-progress absolute inset-0 rounded-full bg-[#7BE0C3]"
                          />
                        )}
                      </span>
                    ) : (
                      <span className="block h-2 w-2 rounded-full bg-white/40 transition-all duration-300 group-hover:bg-white/75" />
                    )}
                  </button>
                );
              })}
            </div>

            <span className="hidden md:inline text-white/75">
              Seg a Sex · 8h às 20h · Desde 2015
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
