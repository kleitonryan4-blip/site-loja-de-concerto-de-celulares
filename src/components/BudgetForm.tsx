"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  ChevronDown,
  Copy,
  Info,
  Send,
  Sparkles,
} from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { businessConfig } from "@/config/business";
import {
  buildBudgetMessage,
  validateBudgetForm,
  type BudgetErrors,
  type BudgetFormData,
} from "@/lib/budget";
import { cn, SELECT_SERVICE_EVENT } from "@/lib/ui";
import { isWhatsAppConfigured, openWhatsApp } from "@/lib/whatsapp";
import { brandOptions, serviceOptions } from "@/data/services";

const initialForm: BudgetFormData = {
  nome: "",
  marca: "",
  modelo: "",
  servico: "",
  descricao: "",
  telefone: "",
};

const steps = [
  "Preencha os dados do aparelho e do problema.",
  "O site prepara uma mensagem personalizada.",
  "O técnico avalia e confirma o atendimento.",
];

const labelClass = "block font-accent text-sm font-semibold text-ink";
const inputBase =
  "w-full rounded-xl border bg-white px-4 py-3 font-sans text-sm text-ink transition placeholder:text-ink/35 focus:outline-none focus:ring-2 focus:ring-orange/40";

function inputClass(hasError: boolean) {
  return cn(
    inputBase,
    hasError
      ? "border-red-500 focus:border-red-500"
      : "border-ink/15 hover:border-ink/30 focus:border-orange",
  );
}

type FieldProps = {
  label: string;
  name: keyof BudgetFormData;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
};

/** Label + controle + mensagem de erro acessível. */
function Field({ label, name, error, required = true, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={`campo-${name}`} className={labelClass}>
        {label}
        {required ? (
          <span aria-hidden className="text-orange">
            {" *"}
          </span>
        ) : (
          <span className="font-normal text-ink/45"> (opcional)</span>
        )}
      </label>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p
          id={`erro-${name}`}
          role="alert"
          className="mt-1.5 font-accent text-xs font-medium text-red-600"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Formulário de orçamento.
 * - Valida e sanitiza os campos no navegador.
 * - Com WhatsApp configurado: abre o wa.me com a mensagem pronta.
 * - Sem WhatsApp: modo demonstrativo honesto (nada é enviado).
 */
export function BudgetForm() {
  const [form, setForm] = useState<BudgetFormData>(initialForm);
  const [errors, setErrors] = useState<BudgetErrors>({});
  const [status, setStatus] = useState<"idle" | "demo" | "sent">("idle");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const whatsappReady = isWhatsAppConfigured();

  const nomeRef = useRef<HTMLInputElement>(null);
  const marcaRef = useRef<HTMLSelectElement>(null);
  const modeloRef = useRef<HTMLInputElement>(null);
  const servicoRef = useRef<HTMLSelectElement>(null);
  const descricaoRef = useRef<HTMLTextAreaElement>(null);
  const telefoneRef = useRef<HTMLInputElement>(null);

  const fieldRefs: Record<
    keyof BudgetFormData,
    React.RefObject<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>
  > = {
    nome: nomeRef,
    marca: marcaRef,
    modelo: modeloRef,
    servico: servicoRef,
    descricao: descricaoRef,
    telefone: telefoneRef,
  };

  // Pré-seleciona o serviço quando um cartão da seção Serviços é clicado.
  useEffect(() => {
    const onSelect = (event: Event) => {
      const value = (event as CustomEvent<string>).detail;
      if (!value) return;
      setForm((prev) => ({ ...prev, servico: value }));
      setErrors((prev) => ({ ...prev, servico: undefined }));
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  function update<K extends keyof BudgetFormData>(field: K, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateBudgetForm(form);
    setErrors(validation);

    const firstError = (Object.keys(validation) as Array<keyof BudgetFormData>).find(
      (key) => validation[key],
    );
    if (firstError) {
      fieldRefs[firstError].current?.focus();
      return;
    }

    const prepared = buildBudgetMessage(form);
    setMessage(prepared);

    if (whatsappReady && openWhatsApp(prepared)) {
      setStatus("sent");
      return;
    }

    // Sem número configurado: modo demonstrativo, sem simular envio.
    setStatus("demo");
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = message;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  }

  const selectChevron = (
    <ChevronDown
      aria-hidden
      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
    />
  );

  return (
    <section id="orcamento" className="relative overflow-hidden bg-ink py-20 lg:py-28">
      <div
        aria-hidden
        className="absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-orange/15 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <SectionHeading
            eyebrow="Orçamento"
            title="Solicite seu orçamento"
            tone="dark"
            description="Preencha os dados abaixo. O site prepara uma mensagem com as suas informações para o contato com a Mario Celulares."
          />

          <Reveal delay={0.1}>
            <ol className="mt-8 space-y-4">
              {steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange font-accent text-xs font-bold text-ink">
                    {index + 1}
                  </span>
                  <span className="pt-0.5 text-sm leading-relaxed text-white/70">
                    {step}
                  </span>
                </li>
              ))}
            </ol>

            <p className="mt-8 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm leading-relaxed text-white/60">
              <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
              O site não confirma orçamentos nem agenda serviços. A avaliação, os
              prazos e os valores são combinados diretamente com o técnico.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-white p-6 shadow-2xl shadow-black/40 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Nome" name="nome" error={errors.nome}>
                  <input
                    ref={nomeRef}
                    id="campo-nome"
                    name="nome"
                    type="text"
                    autoComplete="name"
                    maxLength={80}
                    placeholder="Seu nome completo"
                    value={form.nome}
                    onChange={(event) => update("nome", event.target.value)}
                    aria-invalid={Boolean(errors.nome)}
                    aria-describedby={errors.nome ? "erro-nome" : undefined}
                    className={inputClass(Boolean(errors.nome))}
                  />
                </Field>
              </div>

              <Field label="Marca do celular" name="marca" error={errors.marca}>
                <div className="relative">
                  <select
                    ref={marcaRef}
                    id="campo-marca"
                    name="marca"
                    value={form.marca}
                    onChange={(event) => update("marca", event.target.value)}
                    aria-invalid={Boolean(errors.marca)}
                    aria-describedby={errors.marca ? "erro-marca" : undefined}
                    className={cn(
                      inputClass(Boolean(errors.marca)),
                      "appearance-none pr-10",
                      !form.marca && "text-ink/40",
                    )}
                  >
                    <option value="">Selecione…</option>
                    {brandOptions.map((brand) => (
                      <option key={brand} value={brand}>
                        {brand}
                      </option>
                    ))}
                  </select>
                  {selectChevron}
                </div>
              </Field>

              <Field label="Modelo" name="modelo" error={errors.modelo}>
                <input
                  ref={modeloRef}
                  id="campo-modelo"
                  name="modelo"
                  type="text"
                  maxLength={60}
                  placeholder="Ex.: iPhone 13, Galaxy S22…"
                  value={form.modelo}
                  onChange={(event) => update("modelo", event.target.value)}
                  aria-invalid={Boolean(errors.modelo)}
                  aria-describedby={errors.modelo ? "erro-modelo" : undefined}
                  className={inputClass(Boolean(errors.modelo))}
                />
              </Field>

              <div className="sm:col-span-2">
                <Field
                  label="Serviço desejado"
                  name="servico"
                  error={errors.servico}
                >
                  <div className="relative">
                    <select
                      ref={servicoRef}
                      id="campo-servico"
                      name="servico"
                      value={form.servico}
                      onChange={(event) => update("servico", event.target.value)}
                      aria-invalid={Boolean(errors.servico)}
                      aria-describedby={errors.servico ? "erro-servico" : undefined}
                      className={cn(
                        inputClass(Boolean(errors.servico)),
                        "appearance-none pr-10",
                        !form.servico && "text-ink/40",
                      )}
                    >
                      <option value="">Selecione…</option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {selectChevron}
                  </div>
                </Field>
              </div>

              <div className="sm:col-span-2">
                <Field
                  label="Descrição do problema"
                  name="descricao"
                  error={errors.descricao}
                >
                  <textarea
                    ref={descricaoRef}
                    id="campo-descricao"
                    name="descricao"
                    rows={4}
                    maxLength={600}
                    placeholder="Conte o que aconteceu com o aparelho…"
                    value={form.descricao}
                    onChange={(event) => update("descricao", event.target.value)}
                    aria-invalid={Boolean(errors.descricao)}
                    aria-describedby={errors.descricao ? "erro-descricao" : undefined}
                    className={cn(inputClass(Boolean(errors.descricao)), "resize-y")}
                  />
                </Field>
              </div>

              <div className="sm:col-span-2">
                <Field
                  label="Telefone para contato"
                  name="telefone"
                  error={errors.telefone}
                  required={false}
                >
                  <input
                    ref={telefoneRef}
                    id="campo-telefone"
                    name="telefone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={20}
                    placeholder="Com DDD, se quiser ser contatado por ligação/SMS"
                    value={form.telefone}
                    onChange={(event) => update("telefone", event.target.value)}
                    aria-invalid={Boolean(errors.telefone)}
                    aria-describedby={errors.telefone ? "erro-telefone" : undefined}
                    className={inputClass(Boolean(errors.telefone))}
                  />
                </Field>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-orange px-6 py-4 font-accent text-sm font-bold uppercase tracking-wide text-ink shadow-[0_10px_26px_rgba(255,138,0,0.35)] transition hover:bg-orange-light"
            >
              {whatsappReady ? (
                <>
                  Enviar pelo WhatsApp
                  <Send aria-hidden className="h-4 w-4" />
                </>
              ) : (
                <>
                  Preparar mensagem
                  <Sparkles aria-hidden className="h-4 w-4" />
                </>
              )}
            </button>

            <AnimatePresence mode="wait">
              {status === "demo" ? (
                <motion.div
                  key="demo"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 rounded-2xl border border-orange/40 bg-orange/8 p-4 sm:p-5">
                    <p className="flex items-start gap-2 font-accent text-sm font-bold text-ink">
                      <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                      Modo demonstração: nada foi enviado.
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/65">
                      O número de WhatsApp da {businessConfig.name} ainda não
                      está configurado. Sua mensagem foi preparada abaixo —
                      copie-a e envie pelo Instagram, ou ela poderá ser enviada
                      pelo WhatsApp assim que o número estiver disponível.
                    </p>

                    <label
                      htmlFor="mensagem-preparada"
                      className="mt-4 block font-accent text-xs font-semibold uppercase tracking-wide text-ink/55"
                    >
                      Mensagem preparada
                    </label>
                    <textarea
                      id="mensagem-preparada"
                      readOnly
                      rows={7}
                      value={message}
                      className="mt-1.5 w-full resize-none rounded-xl border border-ink/15 bg-white px-3.5 py-3 font-sans text-sm leading-relaxed text-ink/80"
                    />

                    <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                      <button
                        type="button"
                        onClick={copyMessage}
                        className={cn(
                          "inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 font-accent text-sm font-semibold transition",
                          copied
                            ? "bg-emerald-600 text-white"
                            : "bg-ink text-white hover:bg-graphite",
                        )}
                      >
                        {copied ? (
                          <>
                            <Check aria-hidden className="h-4 w-4" />
                            Mensagem copiada
                          </>
                        ) : (
                          <>
                            <Copy aria-hidden className="h-4 w-4" />
                            Copiar mensagem
                          </>
                        )}
                      </button>
                      <a
                        href={businessConfig.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-ink/20 px-5 font-accent text-sm font-semibold text-ink transition hover:border-orange hover:text-orange"
                      >
                        <InstagramIcon className="h-4 w-4" />
                        Enviar pelo Instagram
                      </a>
                    </div>
                  </div>
                </motion.div>
              ) : null}

              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 rounded-2xl border border-emerald-600/40 bg-emerald-600/10 p-4 sm:p-5">
                    <p className="flex items-start gap-2 font-accent text-sm font-bold text-ink">
                      <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      Mensagem aberta no WhatsApp.
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/65">
                      Envie a mensagem na janela do WhatsApp. A avaliação, o
                      orçamento e a confirmação do serviço são feitos
                      diretamente com o técnico.
                    </p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
