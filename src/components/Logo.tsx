import Image from "next/image";
import { Smartphone } from "lucide-react";
import { businessConfig } from "@/config/business";
import { cn } from "@/lib/ui";

type LogoProps = {
  /** "light" para fundos escuros, "dark" para fundos claros. */
  variant?: "light" | "dark";
  className?: string;
};

/**
 * Identidade tipográfica provisória da Mario Celulares.
 * Quando `businessConfig.logo` receber o arquivo oficial, ele passa a
 * ser exibido automaticamente no lugar da composição de texto.
 */
export function Logo({ variant = "light", className }: LogoProps) {
  const primary = variant === "light" ? "text-white" : "text-ink";

  if (businessConfig.logo) {
    return (
      <Image
        src={businessConfig.logo}
        alt={businessConfig.name}
        width={180}
        height={40}
        className={cn("h-9 w-auto", className)}
        priority
      />
    );
  }

  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange shadow-[0_4px_14px_rgba(255,138,0,0.35)]"
      >
        <Smartphone className="h-5 w-5 text-ink" strokeWidth={2.4} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[17px] font-extrabold tracking-tight",
            primary,
          )}
        >
          MARIO
        </span>
        <span className="font-accent text-[10px] font-semibold tracking-[0.3em] text-orange">
          CELULARES
        </span>
      </span>
    </span>
  );
}
