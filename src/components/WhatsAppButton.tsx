"use client";

import { MessageCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { cn, scrollToId } from "@/lib/ui";
import {
  buildWhatsAppUrl,
  genericWhatsAppMessage,
  isWhatsAppConfigured,
  openWhatsApp,
} from "@/lib/whatsapp";

/**
 * Botão flutuante de WhatsApp.
 * - Com número configurado: abre a conversa com mensagem personalizada.
 * - Sem número: indicação discreta de que o contato será configurado
 *   (leva à seção de contato).
 */
export function WhatsAppButton() {
  const ready = isWhatsAppConfigured();

  const base =
    "fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full px-4 py-3.5 font-accent text-sm font-semibold shadow-xl transition active:scale-95 sm:px-5";

  if (ready) {
    return (
      <a
        href={buildWhatsAppUrl(genericWhatsAppMessage)}
        onClick={(event) => {
          event.preventDefault();
          openWhatsApp(genericWhatsAppMessage);
        }}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp com a Mario Celulares"
        className={cn(base, "bg-[#25D366] text-ink hover:brightness-110")}
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => scrollToId("contato")}
      aria-label="WhatsApp em configuração — conheça as formas de contato"
      title="WhatsApp em configuração"
      className={cn(
        base,
        "border border-white/15 bg-graphite text-white/70 hover:border-orange hover:text-orange",
      )}
    >
      <span className="relative">
        <MessageCircle aria-hidden className="h-6 w-6" />
        <span
          aria-hidden
          className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-graphite bg-orange"
        />
      </span>
      <span className="hidden font-accent text-xs font-medium sm:inline">
        Em configuração
      </span>
    </button>
  );
}
