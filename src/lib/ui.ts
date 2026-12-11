/** Combina classes condicionais de forma simples. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Rola a página até a seção indicada, respeitando a preferência de movimento. */
export function scrollToId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/**
 * Evento usado pelos cartões de serviço para pré-selecionar um serviço
 * no formulário de orçamento antes de rolar até ele.
 */
export const SELECT_SERVICE_EVENT = "mario:select-service";

export function dispatchSelectService(value: string): void {
  window.dispatchEvent(
    new CustomEvent(SELECT_SERVICE_EVENT, { detail: value }),
  );
}
