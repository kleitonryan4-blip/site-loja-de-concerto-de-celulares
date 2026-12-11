import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { businessConfig } from "@/config/business";

type LegalPageProps = {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
};

/** Layout compartilhado das páginas legais (privacidade e termos). */
export function LegalPage({ title, updatedAt, children }: LegalPageProps) {
  return (
    <div className="bg-mist pb-24 pt-32 lg:pt-40">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-accent text-sm font-semibold text-ink/60 transition hover:text-orange"
        >
          <ArrowLeft aria-hidden className="h-4 w-4" />
          Voltar para o site
        </Link>

        <h1 className="mt-6 font-heading text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 font-accent text-sm text-ink/45">
          {businessConfig.name} · {updatedAt}
        </p>

        <div className="mt-8 space-y-1 rounded-2xl border border-ink/10 bg-white p-6 text-[15px] leading-relaxed text-ink/70 sm:p-8 [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:font-heading [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ink [&_h2:first-child]:mt-0 [&_li]:mt-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-4 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </div>
      </article>
    </div>
  );
}
