export type FaqItem = {
  question: string;
  answer: string;
};

/**
 * Perguntas frequentes — respostas baseadas apenas nas informações
 * confirmadas do perfil oficial da Mario Celulares.
 */
export const faqItems: FaqItem[] = [
  {
    question: "A Mario Celulares atende iPhone?",
    answer:
      "O perfil apresenta atendimento a aparelhos Apple e Android. Consulte a disponibilidade para seu modelo.",
  },
  {
    question: "Realiza troca de telas?",
    answer:
      "O serviço está entre os serviços apresentados. Consulte a compatibilidade e disponibilidade.",
  },
  {
    question: "Realiza reparos em placas?",
    answer:
      "O perfil apresenta serviços especializados em reparos de placas e microsoldagem.",
  },
  {
    question: "Como solicitar um orçamento?",
    answer:
      "Utilize o formulário do site — ele prepara a mensagem — ou fale direto pelo WhatsApp com a loja.",
  },
  {
    question: "Qual é o horário de funcionamento?",
    answer:
      "De segunda a sexta, das 08:45 às 18:00, e aos sábados, das 08:45 às 12:00. Aos domingos a loja está fechada.",
  },
  {
    question: "Preciso informar o modelo do celular?",
    answer:
      "Sim. Essa informação ajuda a compreender melhor o problema apresentado.",
  },
  {
    question: "O orçamento é confirmado pelo site?",
    answer:
      "Não. O site prepara o contato. A avaliação e a confirmação são realizadas diretamente pelo técnico.",
  },
];
