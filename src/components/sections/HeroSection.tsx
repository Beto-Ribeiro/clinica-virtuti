import React from "react";
import Image from "next/image";
import { Car, Clock, MapPin, MessageCircle } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="section-anchor relative pt-6 pb-14 sm:pt-10 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            <p className="text-xs sm:text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-warm">
              {CLINIC_INFO.addressNeighborhood} · {CLINIC_INFO.addressCity},{" "}
              {CLINIC_INFO.addressState}
            </p>

            <h1 className="font-editorial text-[2.35rem] leading-[1.06] sm:text-[3.35rem] lg:text-[4.15rem] font-normal text-ink">
              Medicina e cuidado multidisciplinar,{" "}
              <span className="italic text-accent">no seu tempo</span>.
            </h1>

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

            <ul
              aria-label="Informações principais da clínica"
              className="pt-4 border-t border-line flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-[0.8125rem] text-ink-secondary"
            >
              <li className="flex items-center gap-2 whitespace-nowrap font-medium text-ink">
                <Clock size={15} className="shrink-0 text-accent" aria-hidden="true" />
                <span>{CLINIC_INFO.hoursShort}</span>
              </li>
              <li className="flex items-center gap-2 whitespace-nowrap font-medium text-ink">
                <MapPin size={15} className="shrink-0 text-accent" aria-hidden="true" />
                <span>{CLINIC_INFO.addressStreet}</span>
              </li>
              <li className="flex items-center gap-2 whitespace-nowrap font-medium text-ink">
                <Car size={15} className="shrink-0 text-accent" aria-hidden="true" />
                <span>Estacionamento em frente</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/hero-architecture.webp"
                  alt="Ambiente arquitetônico claro em pedra travertino, reboco mineral e ramo de eucalipto sob luz da manhã"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 384px, (max-width: 1024px) 720px, 560px"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-5 py-3.5 text-[11px] text-ink-muted bg-elevated/90 border-t border-line">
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
