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
      "Substituímos a tela danificada do seu aparelho, conforme compatibilidade e disponibilidade.",
    icon: Smartphone,
  },
  {
    id: "bateria",
    formValue: "Troca de bateria",
    name: "Troca de baterias",
    description: "Avaliamos e trocamos a bateria quando ela já não segura carga.",
    icon: BatteryCharging,
  },
  {
    id: "conector",
    formValue: "Conector de carga",
    name: "Conector de carga",
    description:
      "Diagnosticamos e consertamos problemas de carregamento do aparelho.",
    icon: PlugZap,
  },
  {
    id: "placa",
    formValue: "Reparo em placa",
    name: "Reparo em placas",
    description:
      "Conserto especializado de componentes eletrônicos e microsoldagem.",
    icon: CircuitBoard,
  },
  {
    id: "camera",
    formValue: "Câmera",
    name: "Câmeras",
    description: "Avaliamos e consertamos problemas nas câmeras do seu celular.",
    icon: Camera,
  },
  {
    id: "software",
    formValue: "Software",
    name: "Software e sistema",
    description:
      "Diagnosticamos e resolvemos problemas de sistema e software.",
    icon: MonitorSmartphone,
  },
  {
    id: "manutencao",
    formValue: "Manutenção geral",
    name: "Manutenção geral",
    description: "Avaliação técnica completa do seu smartphone.",
    icon: Wrench,
  },
  {
    id: "marcas",
    name: "Atendimento Apple e Android",
    description:
      "Atendemos diferentes marcas e modelos, conforme a disponibilidade de cada serviço.",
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
