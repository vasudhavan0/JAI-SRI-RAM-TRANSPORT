import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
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
  const isLight = tone === "light";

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
          isLight ? "text-[#D95512]" : "text-accent"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl",
          isLight ? "text-[#101820]" : "text-white"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-sm leading-relaxed sm:text-base",
            isLight ? "text-slate-600" : "text-slate-300"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
