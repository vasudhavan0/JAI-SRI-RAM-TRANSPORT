"use client";

import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { BUSINESS_INFO } from "@/lib/utils";

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-border-subtle bg-bg-primary px-4 py-12 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.webp"
              alt="JAI SRI RAM TRANSPORT logo"
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-accent/60"
            />
            <p className="font-heading text-base font-bold tracking-[0.12em] text-text-primary">
              {t.brandName}
            </p>
          </div>
          <p className="flex items-center gap-2 text-xs text-text-secondary">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{t.footer.regionNote}</span>
          </p>
        </div>

        <div className="flex flex-col gap-2 text-xs text-text-secondary sm:flex-row sm:items-center sm:gap-6">
          {BUSINESS_INFO.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{phone}</span>
            </a>
          ))}
          <a
            href={`mailto:${BUSINESS_INFO.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{BUSINESS_INFO.email}</span>
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-border-subtle pt-6 text-xs text-text-secondary">
        © {COPYRIGHT_YEAR} {t.footer.rights}
      </div>
    </footer>
  );
}
