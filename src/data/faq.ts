export type FaqItem = {
  question: string;
  answer: string;
};

/**
 * Perguntas frequentes — respostas na voz da Mario Celulares,
 * conversando direto com o cliente.
 */
export const faqItems: FaqItem[] = [
  {
    question: "Vocês atendem iPhone?",
    answer:
      "Atendemos sim! Trabalhamos com aparelhos Apple e Android. Manda o modelo do seu celular que a gente confirma a disponibilidade.",
  },
  {
    question: "Fazem troca de telas?",
    answer:
      "Fazemos. A troca de tela é um dos serviços mais pedidos aqui. A gente confirma a compatibilidade para o seu modelo antes de começar.",
  },
  {
    question: "Fazem reparo em placa?",
    answer:
      "Fazemos sim. É com a gente mesmo: reparo de placas e microsoldagem, sempre avaliando o aparelho antes de orçar.",
  },
  {
    question: "Como peço um orçamento?",
    answer:
      "É simples: preencha o formulário do site — ele monta a mensagem para você — ou chame no WhatsApp e fala direto com a gente.",
  },
  {
    question: "Preciso informar o modelo do celular?",
    answer:
      "Precisa, sim. Com a marca e o modelo a gente entende melhor o problema e já diz o que dá para fazer no seu aparelho.",
  },
];
