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
 * Botão flutuante de WhatsApp — apenas o círculo com o ícone,
 * para não cobrir o conteúdo em nenhuma tela.
 * - Com número configurado: abre a conversa com mensagem personalizada.
 * - Sem número: leva à seção de contato.
 */
export function WhatsAppButton() {
  const ready = isWhatsAppConfigured();

  const base =
    "fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition active:scale-95";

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
        title="Falar no WhatsApp"
        className={cn(base, "bg-[#25D366] text-ink hover:brightness-110")}
      >
        <WhatsAppIcon className="h-7 w-7" />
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
    </button>
  );
}
