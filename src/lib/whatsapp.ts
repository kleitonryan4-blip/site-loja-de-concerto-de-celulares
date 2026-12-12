import { businessConfig, whatsappNumber } from "@/config/business";

/** Remove qualquer formatação, mantendo apenas dígitos. */
export function sanitizePhone(value: string): string {
  return value.replace(/\D/g, "");
}

/** True quando um número de WhatsApp está configurado. */
export function isWhatsAppConfigured(): boolean {
  return sanitizePhone(whatsappNumber).length >= 12; // 55 + DDD + número
}

/**
 * Formata o número configurado para exibição: "+55 (98) 98183-1507".
 * Retorna string vazia quando não há número.
 */
export function formatPhoneNumber(value: string = whatsappNumber): string {
  const n = sanitizePhone(value);
  if (n.length < 12) return "";
  const countryCode = n.slice(0, 2);
  const ddd = n.slice(2, 4);
  const subscriber = n.slice(4);
  const grouped =
    subscriber.length === 9
      ? `${subscriber.slice(0, 5)}-${subscriber.slice(5)}`
      : `${subscriber.slice(0, 4)}-${subscriber.slice(4)}`;
  return `+${countryCode} (${ddd}) ${grouped}`;
}

/**
 * Monta o link de conversa do WhatsApp com a mensagem personalizada.
 * Retorna string vazia quando o número ainda não foi configurado.
 */
export function buildWhatsAppUrl(message: string): string {
  const number = sanitizePhone(whatsappNumber);
  if (number.length < 12) return "";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * Abre o WhatsApp com a mensagem personalizada.
 * Retorna true se a janela foi aberta, false quando não há número configurado.
 */
export function openWhatsApp(message: string): boolean {
  const url = buildWhatsAppUrl(message);
  if (!url || typeof window === "undefined") return false;
  window.open(url, "_blank", "noopener,noreferrer");
  return true;
}

/** Mensagem padrão usada pelos botões gerais de WhatsApp. */
export const genericWhatsAppMessage = `Olá, ${businessConfig.name}! Vim pelo site e gostaria de mais informações sobre os serviços.`;
