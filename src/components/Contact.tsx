import { ArrowRight, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { businessConfig, locationLabel } from "@/config/business";
import {
  buildWhatsAppUrl,
  formatPhoneNumber,
  genericWhatsAppMessage,
  isWhatsAppConfigured,
} from "@/lib/whatsapp";

/**
 * Seção de contato — somente dados confirmados.
 * Horário, mapa, WhatsApp e e-mail vêm do config centralizado.
 */
export function Contact() {
  const whatsappReady = isWhatsAppConfigured();

  return (
    <section id="contato" className="relative overflow-hidden bg-ink py-20 lg:py-28">
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contato"
          title="Fale com a Mario Celulares"
          tone="dark"
          description="Escolha o canal que preferir. O orçamento é combinado diretamente com o técnico."
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <a
              href={businessConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-orange hover:bg-white/[0.07]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white transition group-hover:bg-orange group-hover:text-ink">
                <InstagramIcon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-white">
                Instagram
              </h3>
              <p className="mt-1 font-accent text-sm text-white/60">
                {businessConfig.instagram}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/50">
                Acompanhe o trabalho e envie uma mensagem direto pelo perfil
                oficial.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-accent text-sm font-semibold text-orange">
                Abrir Instagram
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white">
                <MapPin aria-hidden className="h-6 w-6 text-orange" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-white">
                Localização
              </h3>
              <p className="mt-1 font-accent text-sm text-white/60">
                {locationLabel}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/50">
                {businessConfig.address
                  ? businessConfig.address
                  : "Atendemos em Paço do Lumiar – MA. O endereço completo é confirmado no Google Maps."}
              </p>
              {businessConfig.googleMapsUrl ? (
                <a
                  href={businessConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 px-5 font-accent text-sm font-semibold text-white transition hover:border-orange hover:text-orange"
                >
                  <MapPin aria-hidden className="h-4 w-4" />
                  Abrir no Google Maps
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white">
                <MessageCircle aria-hidden className="h-6 w-6 text-orange" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-white">
                WhatsApp
              </h3>
              {whatsappReady ? (
                <>
                  <p className="mt-1 font-accent text-sm text-white/60">
                    {formatPhoneNumber()}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/50">
                    Envie uma mensagem com o modelo do aparelho e o problema
                    apresentado.
                  </p>
                  <a
                    href={buildWhatsAppUrl(genericWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 font-accent text-sm font-semibold text-ink transition hover:brightness-110"
                  >
                    <WhatsAppIcon className="h-4.5 w-4.5" />
                    Falar no WhatsApp
                  </a>
                </>
              ) : (
                <>
                  <p className="mt-1 font-accent text-sm text-white/60">
                    Em configuração
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/50">
                    O número ainda não foi definido. Por enquanto, solicite o
                    orçamento pelo formulário ou fale pelo Instagram.
                  </p>
                  <a
                    href="#orcamento"
                    className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 px-5 font-accent text-sm font-semibold text-white transition hover:border-orange hover:text-orange"
                  >
                    Ir para o formulário
                    <ArrowRight aria-hidden className="h-4 w-4" />
                  </a>
                </>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-orange/30 bg-orange/10 p-6 sm:flex-row">
            <div>
              <h3 className="font-heading text-lg font-bold text-white">
                Prefere detalhar o problema agora?
              </h3>
              <p className="mt-1 text-sm text-white/60">
                Preencha o formulário e prepare a mensagem em poucos passos.
              </p>
            </div>
            <a
              href="#orcamento"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-orange px-6 font-accent text-sm font-bold uppercase tracking-wide text-ink transition hover:bg-orange-light"
            >
              Solicitar orçamento
              <ArrowRight aria-hidden className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center font-accent text-xs text-white/40">
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden className="h-3.5 w-3.5 text-orange" />
            {businessConfig.openingHours.map((item, index) => (
              <span key={item.days}>
                {item.days}: {item.hours}
                {index < businessConfig.openingHours.length - 1 ? (
                  <span aria-hidden className="mx-2 text-orange">
                    ·
                  </span>
                ) : null}
              </span>
            ))}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mail aria-hidden className="h-3.5 w-3.5 text-orange" />
            <a
              href={`mailto:${businessConfig.email}`}
              className="transition hover:text-orange"
            >
              {businessConfig.email}
            </a>
          </span>
        </p>
      </div>
    </section>
  );
}
