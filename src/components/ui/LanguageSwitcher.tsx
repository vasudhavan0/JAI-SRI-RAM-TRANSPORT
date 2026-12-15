"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLocale();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={cn(
        "inline-flex items-center rounded-full border border-border-subtle bg-bg-secondary p-0.5 text-xs font-medium",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={cn(
          "rounded-full px-3 py-1 transition-colors cursor-pointer",
          locale === "en"
            ? "bg-accent text-bg-primary font-semibold"
            : "text-text-secondary hover:text-text-primary"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("ta")}
        aria-pressed={locale === "ta"}
        className={cn(
          "rounded-full px-3 py-1 transition-colors cursor-pointer",
          locale === "ta"
            ? "bg-accent text-bg-primary font-semibold"
            : "text-text-secondary hover:text-text-primary"
        )}
      >
        தமிழ்
      </button>
    </div>
  );
}
