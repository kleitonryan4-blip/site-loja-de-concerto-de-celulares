/**
 * CONFIGURAÇÃO CENTRALIZADA — dados comerciais da Mario Celulares.
 *
 * Preencha os campos pendentes APENAS neste arquivo. Todos os componentes
 * do site leem as informações daqui.
 *
 * Dados confirmados pelo proprietário (WhatsApp Business):
 * - whatsapp, openingHours, googleMapsUrl, email
 *
 * Campos ainda pendentes (preenchidos pelo proprietário):
 * - address / neighborhood: endereço textual da loja (enquanto vazio,
 *   o site usa o link do Google Maps)
 * - logo: caminho do logotipo oficial (ex.: "/images/logo/logo.png")
 * - siteUrl: domínio final do site em produção (ex.: "https://mariocelulares.com.br")
 * - isDemo: false (dados de contato já configurados; voltar a true se
 *   quiser exibir novamente os selos de protótipo)
 *
 * Alternativa para whatsapp e siteUrl: variáveis de ambiente
 * NEXT_PUBLIC_WHATSAPP_NUMBER e NEXT_PUBLIC_SITE_URL (ver .env.example).
 */

const envWhatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").trim();
const envSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim();

export const businessConfig = {
  name: "Mario Celulares",
  tagline: "Tecnologia, cuidado e soluções para seu smartphone.",
  description:
    "Assistência técnica especializada para smartphones Apple e Android em Paço do Lumiar – MA.",
  instagram: "@mariocelulares08",
  instagramUrl: "https://www.instagram.com/mariocelulares08/",
  city: "Paço do Lumiar",
  state: "MA",
  /** DDI 55 + DDD 98 + número, conforme perfil oficial. */
  whatsapp: "5598981831507",
  address: "",
  neighborhood: "",
  /** Horários confirmados no perfil WhatsApp Business da loja. */
  openingHours: [
    { days: "Segunda a sexta", hours: "08:45 – 18:00" },
    { days: "Sábado", hours: "08:45 – 12:00" },
    { days: "Domingo", hours: "Fechado" },
  ],
  email: "mariocelulares08@gmail.com",
  logo: "",
  googleMapsUrl: "https://maps.app.goo.gl/4gYXNwTesoGmPbfY6",
  siteUrl: "",
  /**
   * Modo demonstração: enquanto true, exibe avisos de protótipo.
   * O formulário já envia para o WhatsApp real assim que `whatsapp`
   * está preenchido — o modo demo só controla os selos/avisos.
   */
  isDemo: false,
} as const;

export type BusinessConfig = typeof businessConfig;

/** Número de WhatsApp ativo: valor do arquivo acima ou variável de ambiente. */
export const whatsappNumber: string = businessConfig.whatsapp || envWhatsapp;

/** Domínio do site em produção: valor do arquivo acima ou variável de ambiente. */
export const siteUrl: string = (
  businessConfig.siteUrl || envSiteUrl
).replace(/\/+$/, "");

/** Localização confirmada, usada em textos e dados estruturados. */
export const locationLabel = `${businessConfig.city} – ${businessConfig.state}`;
