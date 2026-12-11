/**
 * Validação, sanitização e montagem da mensagem do formulário de orçamento.
 * O processamento acontece inteiramente no navegador — nenhum dado é
 * enviado para servidores deste site.
 */

export type BudgetFormData = {
  nome: string;
  marca: string;
  modelo: string;
  servico: string;
  descricao: string;
  telefone: string;
};

export type BudgetErrors = Partial<Record<keyof BudgetFormData, string>>;

const MAX = {
  nome: 80,
  modelo: 60,
  descricao: 600,
  telefone: 20,
} as const;

/** Remove caracteres de controle e espaços excessivos. */
export function cleanText(value: string, multiline = false): string {
  const noControl = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  if (multiline) {
    return noControl
      .split("\n")
      .map((line) => line.replace(/[ \t]+/g, " ").trim())
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }
  return noControl.replace(/\s+/g, " ").trim();
}

/** Telefone é opcional, mas precisa parecer um número válido quando preenchido. */
export function isValidPhone(value: string): boolean {
  const digits = sanitizeDigits(value);
  if (digits.length === 0) return true; // opcional
  if (digits.length < 10 || digits.length > 13) return false;
  // Não aceita sequências óbvias de teste
  return !/^(\d)\1+$/.test(digits);
}

function sanitizeDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function validateBudgetForm(data: BudgetFormData): BudgetErrors {
  const errors: BudgetErrors = {};
  const nome = cleanText(data.nome);
  const marca = cleanText(data.marca);
  const modelo = cleanText(data.modelo);
  const servico = cleanText(data.servico);
  const descricao = cleanText(data.descricao, true);
  const telefone = cleanText(data.telefone);

  if (!nome) errors.nome = "Informe seu nome.";
  else if (nome.length < 2) errors.nome = "Nome muito curto.";
  else if (nome.length > MAX.nome) errors.nome = `Máximo de ${MAX.nome} caracteres.`;

  if (!marca) errors.marca = "Selecione a marca do celular.";

  if (!modelo) errors.modelo = "Informe o modelo do celular.";
  else if (modelo.length > MAX.modelo)
    errors.modelo = `Máximo de ${MAX.modelo} caracteres.`;

  if (!servico) errors.servico = "Selecione o serviço desejado.";

  if (!descricao) errors.descricao = "Descreva o problema do aparelho.";
  else if (descricao.length < 5)
    errors.descricao = "Descreva um pouco melhor o problema.";
  else if (descricao.length > MAX.descricao)
    errors.descricao = `Máximo de ${MAX.descricao} caracteres.`;

  if (telefone && !isValidPhone(telefone))
    errors.telefone = "Informe um telefone válido com DDD ou deixe em branco.";

  return errors;
}

/** Monta a mensagem personalizada enviada ao WhatsApp. */
export function buildBudgetMessage(data: BudgetFormData): string {
  const nome = cleanText(data.nome);
  const marca = cleanText(data.marca);
  const modelo = cleanText(data.modelo);
  const servico = cleanText(data.servico);
  const descricao = cleanText(data.descricao, true);
  const telefone = cleanText(data.telefone);

  const lines = [
    `Olá, ${"Mario Celulares"}! Gostaria de solicitar um orçamento.`,
    "",
    `Nome: ${nome}`,
    `Marca: ${marca}`,
    `Modelo: ${modelo}`,
    `Serviço: ${servico}`,
    `Descrição do problema: ${descricao}`,
  ];

  if (telefone) lines.push(`Telefone para contato: ${telefone}`);

  return lines.join("\n");
}
