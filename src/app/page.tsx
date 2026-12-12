import { BudgetForm } from "@/components/BudgetForm";
import { Contact } from "@/components/Contact";
import { Differentials } from "@/components/Differentials";
import { FAQ } from "@/components/FAQ";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { businessConfig, locationLabel, siteUrl } from "@/config/business";

/**
 * Dados estruturados (JSON-LD) apenas com informações confirmadas:
 * nome, cidade/estado, Instagram, telefone, e-mail, mapa e horários.
 * O endereço textual entra somente quando informado pela loja.
 */
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: businessConfig.name,
  description: businessConfig.description,
  areaServed: locationLabel,
  address: {
    "@type": "PostalAddress",
    addressLocality: businessConfig.city,
    addressRegion: businessConfig.state,
    addressCountry: "BR",
  },
  ...(businessConfig.whatsapp
    ? { telephone: `+${businessConfig.whatsapp}` }
    : {}),
  ...(businessConfig.email ? { email: businessConfig.email } : {}),
  ...(businessConfig.googleMapsUrl
    ? { hasMap: businessConfig.googleMapsUrl }
    : {}),
  ...(businessConfig.openingHours.length > 0
    ? {
        // Dias fechados são omitidos: schema.org representa apenas os
        // intervalos em que o estabelecimento está aberto.
        openingHoursSpecification: businessConfig.openingHours
          .filter((item) => item.hours.includes("–"))
          .map((item) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek:
              item.days === "Sábado"
                ? ["Saturday"]
                : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: item.hours.split("–")[0].trim(),
            closes: item.hours.split("–")[1].trim(),
          })),
      }
    : {}),
  sameAs: [businessConfig.instagramUrl],
  ...(siteUrl ? { url: siteUrl } : {}),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd),
        }}
      />
      <Hero />
      <Differentials />
      <Services />
      <BudgetForm />
      <About />
      <Gallery />
      <FAQ />
      <Contact />
    </>
  );
}
