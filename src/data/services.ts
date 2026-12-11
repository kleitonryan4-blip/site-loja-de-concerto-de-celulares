import {
  BatteryCharging,
  Camera,
  CircuitBoard,
  Layers,
  MonitorSmartphone,
  PlugZap,
  Smartphone,
  Wrench,
} from "lucide-react";
import type { ComponentType } from "react";

export type ServiceIcon = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

export type Service = {
  /** Identificador técnico do serviço. */
  id: string;
  /** Valor usado no campo "Serviço desejado" do formulário de orçamento. */
  formValue?: string;
  name: string;
  description: string;
  icon: ServiceIcon;
};

/**
 * Serviços apresentados no perfil oficial da Mario Celulares e nas
 * referências do projeto. Não anunciar serviços não confirmados.
 */
export const services: Service[] = [
  {
    id: "tela",
    formValue: "Troca de tela",
    name: "Troca de telas",
    description:
      "Substituição de telas danificadas, conforme compatibilidade e disponibilidade.",
    icon: Smartphone,
  },
  {
    id: "bateria",
    formValue: "Troca de bateria",
    name: "Troca de baterias",
    description: "Avaliação e substituição de baterias.",
    icon: BatteryCharging,
  },
  {
    id: "conector",
    formValue: "Conector de carga",
    name: "Conector de carga",
    description:
      "Diagnóstico e reparação de problemas relacionados ao carregamento.",
    icon: PlugZap,
  },
  {
    id: "placa",
    formValue: "Reparo em placa",
    name: "Reparo em placas",
    description:
      "Reparação especializada de componentes eletrónicos e microsoldagem.",
    icon: CircuitBoard,
  },
  {
    id: "camera",
    formValue: "Câmera",
    name: "Câmeras",
    description:
      "Avaliação e reparação de problemas relacionados às câmeras.",
    icon: Camera,
  },
  {
    id: "software",
    formValue: "Software",
    name: "Software e sistema",
    description:
      "Diagnóstico e manutenção de problemas relacionados ao sistema operacional.",
    icon: MonitorSmartphone,
  },
  {
    id: "manutencao",
    formValue: "Manutenção geral",
    name: "Manutenção geral",
    description: "Avaliação técnica de smartphones.",
    icon: Wrench,
  },
  {
    id: "marcas",
    name: "Atendimento Apple e Android",
    description:
      "Atendimento a diferentes marcas e modelos, conforme disponibilidade dos serviços.",
    icon: Layers,
  },
];

/** Marcas disponíveis no formulário de orçamento. */
export const brandOptions = [
  "Apple",
  "Samsung",
  "Motorola",
  "Xiaomi",
  "Outras",
] as const;

/** Serviços disponíveis no formulário de orçamento. */
export const serviceOptions = [
  "Troca de tela",
  "Troca de bateria",
  "Conector de carga",
  "Reparo em placa",
  "Câmera",
  "Software",
  "Manutenção geral",
  "Outro",
] as const;
