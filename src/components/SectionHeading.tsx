import { cn } from "@/lib/ui";
import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

/** Cabeçalho padrão das seções do site. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <span
        className={cn(
          "mb-3 inline-flex items-center gap-2 font-accent text-xs font-semibold uppercase tracking-[0.25em]",
          isDark ? "text-orange" : "text-orange",
        )}
      >
        <span aria-hidden className="h-px w-8 bg-orange" />
        {eyebrow}
      </span>
      <h2
        className={cn(
          "font-heading text-3xl font-extrabold uppercase tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]",
          isDark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            isDark ? "text-white/65" : "text-ink/65",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
