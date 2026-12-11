"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, CircuitBoard, MapPin, Smartphone } from "lucide-react";
import { businessConfig, locationLabel } from "@/config/business";

const tickerItems = [
  "Troca de tela",
  "Troca de bateria",
  "Conector de carga",
  "Reparo em placas",
  "Microsoldagem",
  "Câmeras",
  "Software",
  "Manutenção geral",
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  // Renderização idêntica no servidor e no cliente; o MotionConfig do
  // layout respeita prefers-reduced-motion sem causar divergência de hidratação.
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-ink pb-0 pt-28 sm:pt-32 lg:pt-40"
    >
      {/* Fundo tecnológico: grade sutil + brilhos laranja */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "46px 46px",
        }}
      />
      <div
        aria-hidden
        className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-orange/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -right-20 h-[26rem] w-[26rem] rounded-full bg-orange-light/10 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <motion.div
            {...enter(0)}
            className="flex flex-wrap items-center gap-2.5"
          >
            {businessConfig.isDemo ? (
              <span className="rounded-full border border-orange/40 bg-orange/10 px-3 py-1 font-accent text-[11px] font-semibold uppercase tracking-widest text-orange">
                Site em demonstração
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-accent text-[11px] font-medium uppercase tracking-widest text-white/70">
              <MapPin aria-hidden className="h-3.5 w-3.5 text-orange" />
              {locationLabel}
            </span>
          </motion.div>

          <motion.h1
            {...enter(0.1)}
            className="mt-6 font-heading text-[2.5rem] font-extrabold uppercase leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            Seu celular em
            <br />
            <span className="text-orange">boas mãos.</span>
          </motion.h1>

          <motion.p
            {...enter(0.2)}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Assistência técnica especializada para smartphones Apple e Android.
            Diagnóstico, manutenção e reparos para ajudar seu aparelho a voltar a
            funcionar.
          </motion.p>

          <motion.div {...enter(0.3)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#orcamento"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-orange px-7 py-4 font-accent text-sm font-bold uppercase tracking-wide text-ink shadow-[0_10px_30px_rgba(255,138,0,0.35)] transition hover:bg-orange-light"
            >
              Solicitar orçamento
              <ArrowRight aria-hidden className="h-4 w-4" />
            </a>
            <a
              href="#servicos"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 font-accent text-sm font-bold uppercase tracking-wide text-white transition hover:border-orange hover:text-orange"
            >
              Conhecer serviços
            </a>
          </motion.div>

          <motion.ul
            {...enter(0.4)}
            className="mt-9 flex flex-wrap gap-x-6 gap-y-2 font-accent text-[11px] font-medium uppercase tracking-[0.2em] text-white/45"
          >
            <li>Diagnóstico</li>
            <li aria-hidden className="text-orange">
              •
            </li>
            <li>Manutenção</li>
            <li aria-hidden className="text-orange">
              •
            </li>
            <li>Reparos</li>
            <li aria-hidden className="text-orange">
              •
            </li>
            <li>Apple &amp; Android</li>
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease }}
          className="relative"
        >
          <div
            aria-hidden
            className="absolute -inset-3 rounded-[2rem] border border-orange/25"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-white/10 shadow-2xl shadow-black/40">
            <Image
              src="/images/hero/hero-repair.jpg"
              alt="Técnico realizando o reparo de um smartphone sob microscópio em bancada de assistência técnica"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"
            />

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-ink/85 px-3.5 py-2.5 font-accent text-xs font-semibold text-white backdrop-blur-sm">
                <CircuitBoard aria-hidden className="h-4 w-4 text-orange" />
                Reparo em placas
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-ink/85 px-3.5 py-2.5 font-accent text-xs font-semibold text-white backdrop-blur-sm">
                <Smartphone aria-hidden className="h-4 w-4 text-orange" />
                Apple &amp; Android
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Faixa dinâmica de serviços */}
      <div className="relative mt-14 overflow-hidden border-t border-white/10 bg-ink/70 py-3.5">
        <div className="flex w-max animate-[marquee_30s_linear_infinite] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-8 pr-8 font-accent text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50"
            >
              {tickerItems.map((item) => (
                <li key={item} className="flex items-center gap-8">
                  {item}
                  <span aria-hidden className="h-1 w-1 rounded-full bg-orange" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
