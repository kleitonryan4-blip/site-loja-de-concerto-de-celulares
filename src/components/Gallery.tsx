"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/ui";

type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
};

/**
 * Galeria de trabalhos — imagens ILUSTRATIVAS de exemplo, identificadas
 * como tal. Substituídas por fotografias reais da Mario Celulares depois.
 */
const galleryItems: GalleryItem[] = [
  {
    src: "/images/gallery/gallery-tela.jpg",
    alt: "Celulares com telas danificadas aguardando avaliação para troca de tela",
    caption: "Troca de telas",
  },
  {
    src: "/images/gallery/gallery-bateria.jpg",
    alt: "Smartphone desmontado com ferramentas sobre a bancada de reparo",
    caption: "Troca de baterias",
  },
  {
    src: "/images/gallery/gallery-placa.jpg",
    alt: "Técnico manuseando a placa de um celular com pinça de precisão",
    caption: "Reparo em placas",
  },
  {
    src: "/images/gallery/gallery-microsoldagem.jpg",
    alt: "Reparo detalhado na placa eletrónica de um smartphone",
    caption: "Microsoldagem",
  },
  {
    src: "/images/gallery/gallery-conector.jpg",
    alt: "Técnico utilizando parafusador no reparo do conector de um celular",
    caption: "Conectores e carga",
  },
  {
    src: "/images/gallery/gallery-software.jpg",
    alt: "Técnico analisando um aparelho sob microscópio durante o diagnóstico",
    caption: "Diagnóstico e software",
  },
  {
    src: "/images/gallery/gallery-manutencao.jpg",
    alt: "Componentes internos de um smartphone desmontado sobre a bancada",
    caption: "Manutenção geral",
  },
  {
    src: "/images/gallery/gallery-diagnostico.jpg",
    alt: "Técnico concentrado no reparo de um smartphone na bancada",
    caption: "Avaliação técnica",
  },
];

const controlButton =
  "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ink/70 text-white backdrop-blur-sm transition hover:border-orange hover:text-orange";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((index) => (index === null ? index : (index + 1) % galleryItems.length)),
    [],
  );
  const prev = useCallback(
    () =>
      setActive((index) =>
        index === null ? index : (index - 1 + galleryItems.length) % galleryItems.length,
      ),
    [],
  );

  const open = (index: number) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setActive(index);
  };

  // Teclado: Esc fecha, setas navegam.
  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    };
  }, [active, close, next, prev]);

  const item = active === null ? null : galleryItems[active];

  return (
    <section id="trabalhos" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Trabalhos"
          title="Trabalhos e atendimentos"
          description="Momentos de bancada dos principais tipos de reparo: telas, baterias, placas, microsoldagem, conectores e manutenção."
        />

        <Reveal delay={0.1}>
          <p className="mt-5 inline-flex items-start gap-2 rounded-xl border border-orange/40 bg-orange/8 px-4 py-3 text-sm leading-relaxed text-ink/70">
            <span
              aria-hidden
              className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-orange"
            />
            <strong className="font-accent font-semibold">
              Fotografias ilustrativas de exemplo.
            </strong>{" "}
            Elas não representam trabalhos realizados e serão substituídas por
            registros reais da Mario Celulares.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {galleryItems.map((galleryItem, index) => (
            <Reveal key={galleryItem.src} delay={(index % 4) * 0.06}>
              <button
                type="button"
                onClick={() => open(index)}
                aria-label={`Ampliar imagem: ${galleryItem.caption}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-ink/10 bg-ink"
              >
                <Image
                  src={galleryItem.src}
                  alt={galleryItem.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden
                  className="absolute left-2 top-2 rounded-full bg-orange px-2 py-0.5 font-accent text-[10px] font-bold uppercase tracking-wide text-ink"
                >
                  Exemplo
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/85 via-ink/20 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-accent text-xs font-semibold text-white sm:text-sm">
                      {galleryItem.caption}
                    </span>
                    <Maximize2 className="h-4 w-4 shrink-0 text-orange" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {item ? (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Imagem ampliada: ${item.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm"
          >
            <motion.figure
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl"
            >
              <div className="overflow-hidden rounded-2xl bg-black">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={1400}
                  height={1050}
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="mx-auto max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>

              <figcaption className="mt-3 flex items-center justify-between gap-4 font-accent text-sm text-white/80">
                <span>
                  {item.caption}
                  <span className="ml-2 text-xs font-medium uppercase tracking-wide text-orange">
                    Exemplo
                  </span>
                </span>
                <span className="text-xs text-white/40">
                  {active !== null ? active + 1 : 0} / {galleryItems.length}
                </span>
              </figcaption>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                aria-label="Fechar visualização"
                className={cn(controlButton, "absolute -top-14 right-0")}
              >
                <X className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={prev}
                aria-label="Imagem anterior"
                className={cn(
                  controlButton,
                  "absolute left-3 top-1/2 -translate-y-1/2",
                )}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Próxima imagem"
                className={cn(
                  controlButton,
                  "absolute right-3 top-1/2 -translate-y-1/2",
                )}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
