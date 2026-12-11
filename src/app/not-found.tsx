import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-ink px-4 pt-28 text-center">
      <p className="font-accent text-sm font-bold uppercase tracking-[0.3em] text-orange">
        Erro 404
      </p>
      <h1 className="mt-4 font-heading text-3xl font-extrabold uppercase text-white sm:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
        O endereço acessado não existe ou foi movido. Volte para a página
        inicial e continue a navegação.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-orange px-6 font-accent text-sm font-bold uppercase tracking-wide text-ink transition hover:bg-orange-light"
      >
        <ArrowLeft aria-hidden className="h-4 w-4" />
        Voltar ao início
      </Link>
    </div>
  );
}
