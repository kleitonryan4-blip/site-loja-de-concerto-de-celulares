"use cache";

import Link from "next/link";
import { InstagramIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { Logo } from "@/components/Logo";
import { businessConfig, locationLabel } from "@/config/business";
import {
  buildWhatsAppUrl,
  genericWhatsAppMessage,
  isWhatsAppConfigured,
} from "@/lib/whatsapp";

const footerNav = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Trabalhos", href: "#trabalhos" },
  { label: "Perguntas frequentes", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

/** Rodapé do site com navegação, redes e informações legais. */
export async function Footer() {
  const whatsappReady = isWhatsAppConfigured();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#101010] pt-14 pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Assistência técnica especializada para smartphones Apple e
              Android, com diagnóstico, manutenção e reparos.
            </p>
            {businessConfig.isDemo ? (
              <p className="mt-4 inline-flex rounded-lg border border-dashed border-orange/40 px-3 py-1.5 font-accent text-[11px] uppercase tracking-wide text-orange/80">
                Site em demonstração
              </p>
            ) : null}
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="font-accent text-xs font-bold uppercase tracking-[0.2em] text-white/40">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition hover:text-orange"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-accent text-xs font-bold uppercase tracking-[0.2em] text-white/40">
              Contato
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={businessConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-orange"
                >
                  <InstagramIcon className="h-4 w-4 text-orange" />
                  {businessConfig.instagram}
                </a>
              </li>
              {whatsappReady ? (
                <li>
                  <a
                    href={buildWhatsAppUrl(genericWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-orange"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    WhatsApp
                  </a>
                </li>
              ) : null}
              <li className="text-sm text-white/60">{locationLabel}</li>
            </ul>
          </div>

          <div>
            <h2 className="font-accent text-xs font-bold uppercase tracking-[0.2em] text-white/40">
              Legal
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/privacidade"
                  className="text-sm text-white/60 transition hover:text-orange"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  href="/termos"
                  className="text-sm text-white/60 transition hover:text-orange"
                >
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="font-accent text-xs text-white/40">
            © {year} {businessConfig.name} — Todos os direitos reservados.
          </p>
          <p className="font-accent text-xs text-white/30">
            {businessConfig.city} – {businessConfig.state} · Tecnologia, cuidado
            e soluções para seu smartphone.
          </p>
        </div>
      </div>
    </footer>
  );
}
