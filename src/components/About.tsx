import Image from "next/image";
import { ArrowRight, CircleCheck, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { businessConfig, locationLabel } from "@/config/business";

const knownFacts = [
  "Assistência técnica para smartphones Apple e Android.",
  "Reparos em placas, microsoldagem e troca de componentes.",
  `Atendimento em ${locationLabel}.`,
  `Perfil oficial no Instagram: ${businessConfig.instagram}.`,
];

/** Seção institucional — apenas informações confirmadas. */
export function About() {
  return (
    <section id="sobre" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Sobre nós"
            title="Conheça a Mario Celulares"
          />

          <Reveal delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">
              A Mario Celulares é uma assistência técnica voltada à manutenção e
              reparação de smartphones Apple e Android, com serviços que incluem
              troca de componentes, diagnóstico e reparos especializados.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">
              Conheça os serviços e entre em contato para consultar as
              possibilidades de atendimento para seu aparelho.
            </p>

            <ul className="mt-7 space-y-3">
              {knownFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-2.5">
                  <CircleCheck
                    aria-hidden
                    className="mt-0.5 h-5 w-5 shrink-0 text-orange"
                  />
                  <span className="text-sm leading-relaxed text-ink/75 sm:text-base">
                    {fact}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#servicos"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-accent text-sm font-semibold text-white transition hover:bg-graphite"
              >
                Conhecer serviços
                <ArrowRight aria-hidden className="h-4 w-4 text-orange" />
              </a>
              <a
                href={businessConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/20 px-6 font-accent text-sm font-semibold text-ink transition hover:border-orange hover:text-orange"
              >
                <InstagramIcon className="h-4 w-4" />
                {businessConfig.instagram}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <div
            aria-hidden
            className="absolute -left-3 -top-3 h-20 w-20 rounded-2xl bg-orange/90 sm:h-24 sm:w-24"
          />
          <div className="relative grid grid-cols-2 gap-3">
            <figure className="group relative col-span-2 overflow-hidden rounded-2xl border border-ink/10 bg-ink aspect-[16/10]">
              <Image
                src="/images/about/about-technician.jpg"
                alt="Técnico realizando o reparo de um celular na bancada"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </figure>
            <figure className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-ink aspect-[4/3]">
              <Image
                src="/images/about/about-bench.jpg"
                alt="Componentes de um smartphone desmontado sobre a bancada de reparo"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </figure>
            <figure className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-ink aspect-[4/3]">
              <Image
                src="/images/about/about-tools.jpg"
                alt="Técnico utilizando ferramentas de precisão no reparo de um aparelho"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </figure>
          </div>
          <p className="mt-3 flex items-center gap-1.5 font-accent text-xs text-ink/45">
            <MapPin aria-hidden className="h-3.5 w-3.5 text-orange" />
            Imagens ilustrativas de exemplo — a foto do técnico e da bancada da
            Mario Celulares serão adicionadas depois.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
