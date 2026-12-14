import { CLINIC_INFO } from "@/data/clinic";

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    "Olá! Gostaria de verificar disponibilidade de horários e orientações para atendimento na Clínica Virtuti.";
  const text = encodeURIComponent(customMessage?.trim() || defaultMessage);
  return `https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${text}`;
}
