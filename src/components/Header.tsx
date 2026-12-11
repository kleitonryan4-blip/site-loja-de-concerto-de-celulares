"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { Logo } from "@/components/Logo";
import { businessConfig } from "@/config/business";
import { cn, scrollToId } from "@/lib/ui";
import {
  genericWhatsAppMessage,
  isWhatsAppConfigured,
  openWhatsApp,
} from "@/lib/whatsapp";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Trabalhos", href: "#trabalhos" },
  { label: "Perguntas frequentes", href: "#faq" },
  { label: "Contato", href: "#contato" },
] as const;

const iconButton =
  "flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-orange hover:text-orange focus-visible:text-orange";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappReady = isWhatsAppConfigured();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const goToBudget = () => {
    setMenuOpen(false);
    scrollToId("orcamento");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {businessConfig.isDemo ? (
        <div className="border-b border-white/5 bg-ink px-4 py-1.5 text-center font-accent text-[11px] tracking-wide text-white/55">
          Protótipo em demonstração · WhatsApp e endereço serão configurados
        </div>
      ) : null}

      <div
        className={cn(
          "transition-all duration-300",
          scrolled
            ? "border-b border-white/10 bg-ink/95 shadow-lg shadow-black/20 backdrop-blur-md"
            : "bg-gradient-to-b from-ink/80 via-ink/40 to-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-20">
          <a
            href="#inicio"
            aria-label={`${businessConfig.name} — início`}
            className="shrink-0"
          >
            <Logo />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 font-accent text-sm font-medium text-white/75 transition hover:text-orange"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href={businessConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${businessConfig.instagram}`}
              className={iconButton}
            >
              <InstagramIcon className="h-5 w-5" />
            </a>

            {whatsappReady ? (
              <button
                type="button"
                onClick={() => openWhatsApp(genericWhatsAppMessage)}
                className="hidden h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 font-accent text-sm font-semibold text-ink transition hover:brightness-110 sm:flex"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span className="hidden md:inline">WhatsApp</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={goToBudget}
              className="hidden h-10 items-center gap-2 rounded-full bg-orange px-5 font-accent text-sm font-semibold text-ink shadow-[0_6px_18px_rgba(255,138,0,0.35)] transition hover:bg-orange-light md:flex"
            >
              Solicitar orçamento
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className={cn(iconButton, "lg:hidden")}
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.div
            id="menu-mobile"
            key="menu-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden border-b border-white/10 bg-ink/98 backdrop-blur-md lg:hidden"
          >
            <nav
              aria-label="Menu principal"
              className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 font-accent text-base font-medium text-white/85 transition hover:bg-white/5 hover:text-orange"
                >
                  {link.label}
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 text-white/30"
                  />
                </a>
              ))}

              <button
                type="button"
                onClick={goToBudget}
                className="mt-3 flex h-12 items-center justify-center gap-2 rounded-xl bg-orange font-accent text-sm font-semibold uppercase tracking-wide text-ink transition hover:bg-orange-light"
              >
                Solicitar orçamento
                <ArrowRight className="h-4 w-4" />
              </button>

              {whatsappReady ? (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openWhatsApp(genericWhatsAppMessage);
                  }}
                  className="mt-2 flex h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] font-accent text-sm font-semibold text-ink transition hover:brightness-110"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Falar no WhatsApp
                </button>
              ) : (
                <p className="mt-3 rounded-xl border border-dashed border-white/15 px-4 py-3 text-center font-accent text-xs leading-relaxed text-white/45">
                  WhatsApp em configuração — por enquanto, use o formulário ou
                  o Instagram.
                </p>
              )}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
