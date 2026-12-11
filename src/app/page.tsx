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
 * nome, cidade/estado e perfil do Instagram. Endereço, telefone e
 * horários entram somente quando informados pela loja.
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
