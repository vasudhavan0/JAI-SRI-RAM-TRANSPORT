"use client";

import { MessageCircle } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { BUSINESS_INFO } from "@/lib/utils";

export function WhatsAppFloat() {
  const { t } = useLocale();
  const primaryDigits = BUSINESS_INFO.phones[0].replace(/[^0-9]/g, "");

  return (
    <a
      href={`https://wa.me/${primaryDigits}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFloatLabel}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-3 text-xs font-semibold text-bg-primary shadow-lg shadow-black/40 transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-accent/70 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">{t.whatsappFloatLabel}</span>
    </a>
  );
}
