/**
 * CONFIGURAÇÃO CENTRALIZADA — dados comerciais da Mario Celulares.
 *
 * Preencha os campos pendentes APENAS neste arquivo. Todos os componentes
 * do site leem as informações daqui.
 *
 * Campos pendentes (preenchidos pelo proprietário):
 * - whatsapp: número no formato "5599999999999" (DDI 55 + DDD + número)
 * - address / neighborhood / openingHours: dados confirmados da loja
 * - googleMapsUrl: link do Google Maps quando houver endereço confirmado
 * - logo: caminho do logotipo oficial (ex.: "/images/logo/logo.png")
 * - siteUrl: domínio final do site em produção (ex.: "https://mariocelulares.com.br")
 * - isDemo: altere para false quando os dados reais estiverem configurados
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
  whatsapp: "",
  address: "",
  neighborhood: "",
  openingHours: "",
  logo: "",
  googleMapsUrl: "",
  siteUrl: "",
  isDemo: true,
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
