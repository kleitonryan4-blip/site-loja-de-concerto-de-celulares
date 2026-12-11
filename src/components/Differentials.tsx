import {
  CircuitBoard,
  Headset,
  Layers,
  Microscope,
  Search,
  Smartphone,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const differentials = [
  { icon: Smartphone, label: "Atendimento Apple e Android" },
  { icon: CircuitBoard, label: "Reparos em placas" },
  { icon: Microscope, label: "Microsoldagem" },
  { icon: Layers, label: "Troca de componentes" },
  { icon: Search, label: "Diagnóstico técnico" },
  { icon: Headset, label: "Atendimento direto" },
];

/** Faixa de diferenciais identificados no perfil e nas referências. */
export function Differentials() {
  return (
    <section aria-labelledby="diferenciais-titulo" className="bg-orange py-12 lg:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="diferenciais-titulo"
          className="font-heading text-center text-sm font-bold uppercase tracking-[0.2em] text-ink/80"
        >
          Tecnologia e cuidado em cada reparo
        </h2>
        <Reveal className="mt-8">
          <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {differentials.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex flex-col items-center gap-3 text-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink shadow-[0_8px_20px_rgba(23,23,23,0.25)]">
                  <Icon aria-hidden className="h-6 w-6 text-orange" />
                </span>
                <span className="font-accent text-[13px] font-semibold leading-snug text-ink">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
