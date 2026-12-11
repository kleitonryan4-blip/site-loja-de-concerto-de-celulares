import type { Metadata, Viewport } from "next";
import { Inter, Montserrat, Poppins } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/MotionProvider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { businessConfig, siteUrl } from "@/config/business";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const title =
  "Mario Celulares | Assistência Técnica de Celular em Paço do Lumiar – MA";

const description =
  "Assistência técnica especializada para smartphones Apple e Android em Paço do Lumiar – MA. Troca de tela, troca de bateria, conector de carga, reparo em placas, microsoldagem, câmeras e software. Solicite seu orçamento.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: title,
    template: "%s | Mario Celulares",
  },
  description,
  keywords: [
    "assistência técnica de celular em Paço do Lumiar",
    "conserto de celular em Paço do Lumiar",
    "troca de tela",
    "troca de bateria",
    "reparo de placa",
    "microsoldagem",
    "assistência iPhone",
    "assistência Android",
    "Mario Celulares",
  ],
  applicationName: businessConfig.name,
  authors: [{ name: businessConfig.name }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: businessConfig.name,
    title,
    description,
    ...(siteUrl
      ? {
          url: siteUrl,
          images: [
            {
              url: "/images/hero/hero-repair.jpg",
              width: 1400,
              height: 933,
              alt: "Reparo de smartphone na Mario Celulares",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171717",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${montserrat.variable} ${poppins.variable} antialiased`}
    >
      <MotionProvider>
        <body className="flex min-h-screen flex-col">
          <a
            href="#conteudo"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-orange focus:px-5 focus:py-2.5 focus:font-accent focus:text-sm focus:font-bold focus:text-ink"
          >
            Pular para o conteúdo
          </a>
          <Header />
          <main id="conteudo" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </body>
      </MotionProvider>
    </html>
  );
}
