import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light" | "orange";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const eyebrowClass =
    tone === "orange"
      ? "text-black"
      : tone === "light"
        ? "text-[#D94E14]"
        : "text-accent";

  const titleClass =
    tone === "dark" ? "text-text-primary" : "text-black";

  const descriptionClass =
    tone === "orange"
      ? "text-neutral-900"
      : tone === "light"
        ? "text-neutral-700"
        : "text-text-secondary";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "text-xs font-bold uppercase tracking-[0.2em]",
          eyebrowClass
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl",
          titleClass
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-sm leading-relaxed sm:text-base",
            descriptionClass
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
