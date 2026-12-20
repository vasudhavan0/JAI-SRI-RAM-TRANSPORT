"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { NAV_ITEMS } from "@/data/navigation";
import { BUSINESS_INFO } from "@/lib/utils";

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-white/10 bg-[#080B0E] px-4 py-14 text-slate-300 sm:px-6 lg:px-8">
      <ScrollReveal className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.webp"
                alt="JAI SRI RAM TRANSPORT logo"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-accent/60"
              />
              <p className="font-heading text-base font-bold tracking-[0.12em] text-white">
                {t.brandName}
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {t.footer.summary}
            </p>
            <p className="mt-3 flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{t.footer.regionNote}</span>
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white">
              {t.footer.quickLinksTitle}
            </p>
            <ul className="mt-4 space-y-2 text-xs">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-accent"
                  >
                    {t.nav[item.id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white">
              {t.footer.servicesTitle}
            </p>
            <ul className="mt-4 space-y-2 text-xs">
              {t.services.items.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-400 transition-colors hover:text-accent"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white">
              {t.footer.contactTitle}
            </p>
            <div className="mt-4 space-y-3 text-xs">
              {BUSINESS_INFO.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 text-slate-300 transition-colors hover:text-accent"
                >
                  <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>{phone}</span>
                </a>
              ))}
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="flex items-center gap-2 break-all text-slate-300 transition-colors hover:text-accent"
              >
                <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500">
          <span>© {COPYRIGHT_YEAR} {t.footer.rights}</span>
          <Link
            href="/admin"
            className="text-slate-500 transition-colors hover:text-accent"
          >
            Admin Handling
          </Link>
        </div>
      </ScrollReveal>
    </footer>
  );
}
