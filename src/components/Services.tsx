"use client";

import { ArrowRight, Info } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { services, type Service } from "@/data/services";
import { dispatchSelectService, scrollToId } from "@/lib/ui";
import { isWhatsAppConfigured, openWhatsApp } from "@/lib/whatsapp";

function handleRequest(service: Service) {
  const message = `Olá, Mario Celulares! Gostaria de solicitar um orçamento.

Serviço: ${service.name}

Pode me informar a disponibilidade para o meu aparelho?`;

  if (isWhatsAppConfigured()) {
    openWhatsApp(message);
    return;
  }

  if (service.formValue) {
    dispatchSelectService(service.formValue);
  }
  scrollToId("orcamento");
}

/** Grade de serviços com botão de solicitação de orçamento. */
export function Services() {
  return (
    <section id="servicos" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Serviços"
          title="O que fazemos pelo seu aparelho"
          description="Serviços de assistência técnica para smartphones Apple e Android. A disponibilidade de cada serviço para o seu modelo é confirmada diretamente com o técnico."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.id} className="h-full" delay={(index % 4) * 0.07}>
              <article className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-mist p-6 transition duration-300 hover:-translate-y-1.5 hover:border-orange hover:bg-white hover:shadow-xl hover:shadow-orange/10">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-ink/5 bg-white text-orange shadow-sm transition group-hover:bg-orange group-hover:text-ink">
                  <service.icon aria-hidden className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-ink">
                  {service.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">
                  {service.description}
                </p>
                <button
                  type="button"
                  onClick={() => handleRequest(service)}
                  className="mt-5 inline-flex items-center gap-1.5 self-start font-accent text-sm font-semibold text-ink transition hover:text-orange"
                >
                  Solicitar orçamento
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 flex items-start gap-2 rounded-xl bg-mist px-4 py-3 text-sm leading-relaxed text-ink/60">
          <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
          Nenhum serviço é confirmado automaticamente pelo site: compatibilidade,
          prazos e valores são avaliados pelo técnico após o contato.
        </p>
      </div>
    </section>
  );
}
