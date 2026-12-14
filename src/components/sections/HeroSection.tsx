"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Car, Clock, MapPin, MessageCircle } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      id="inicio"
      className="section-anchor relative pt-6 pb-14 sm:pt-10 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            <motion.p
              initial={{ y: 8 }}
              animate={{ y: 0 }}
              transition={{ duration: DURATION.standard, ease: EASE_PREMIUM }}
              className="text-xs sm:text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-warm"
            >
              {CLINIC_INFO.addressNeighborhood} · {CLINIC_INFO.addressCity}, {CLINIC_INFO.addressState}
            </motion.p>

            <motion.h1
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: DURATION.editorial, ease: EASE_PREMIUM }}
              className="font-editorial text-[2.35rem] leading-[1.06] sm:text-[3.35rem] lg:text-[4.15rem] font-normal text-ink"
            >
              Medicina e cuidado multidisciplinar,{" "}
              <span className="italic text-accent">no seu tempo</span>.
            </motion.h1>

            <p className="text-base sm:text-[1.125rem] leading-[1.65] text-ink-secondary max-w-xl">
              Um espaço tranquilo em Taubaté que reúne neurologia, endocrinologia,
              pediatria, nefrologia infantil, psicologia, fisioterapia,
              dermatologia e odontologia estética no mesmo endereço.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Button
                href={buildWhatsAppUrl()}
                external
                variant="primary"
                showArrow
                fullWidthMobile
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Falar pelo WhatsApp</span>
                </span>
              </Button>

              <Button
                href="#especialidades"
                variant="secondary"
                fullWidthMobile
              >
                Conhecer especialidades
              </Button>
            </div>

            <dl className="pt-4 border-t border-line grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 text-xs sm:text-[0.8125rem] text-ink-secondary">
              <div className="flex items-center gap-2">
                <Clock size={15} className="shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Horário</dt>
                  <dd className="font-medium text-ink">{CLINIC_INFO.hoursShort}</dd>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={15} className="shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Endereço</dt>
                  <dd className="font-medium text-ink">{CLINIC_INFO.addressStreet}</dd>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Car size={15} className="shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Facilidade</dt>
                  <dd className="font-medium text-ink">Estacionamento em frente</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6" ref={imageWrapRef}>
            <figure className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[var(--shadow-soft)]">
              <motion.div
                style={{ y: imageY }}
                className="relative aspect-[4/3] w-full will-change-transform"
              >
                <Image
                  src="/images/hero-architecture.webp"
                  alt="Ambiente arquitetônico claro em pedra travertino, reboco mineral e ramo de eucalipto sob luz da manhã"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover scale-[1.03]"
                />
              </motion.div>
              <figcaption className="flex items-center justify-between gap-3 px-5 py-3.5 text-[11px] text-ink-muted bg-elevated/85 backdrop-blur-sm border-t border-line">
                <span>Atendimento humanizado desde 2015</span>
                <span>Imagem conceitual ilustrativa</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
