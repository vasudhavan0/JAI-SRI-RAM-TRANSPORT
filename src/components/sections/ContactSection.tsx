"use client";

import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BUSINESS_INFO } from "@/lib/utils";

export function ContactSection() {
  const { t } = useLocale();

  return (
    <section
      id="contact"
      className="border-t border-border-subtle bg-bg-secondary px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            description={t.contact.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <ScrollReveal delay={0}>
            <div className="h-full rounded-2xl border border-border-subtle bg-bg-card p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.phoneTitle}</span>
              </div>
              <div className="mt-5 space-y-4">
                {BUSINESS_INFO.phones.map((phone) => {
                  const digits = phone.replace(/[^0-9]/g, "");
                  return (
                    <div
                      key={phone}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3 last:border-b-0 last:pb-0"
                    >
                      <a
                        href={`tel:+${digits}`}
                        className="font-heading text-base font-semibold text-text-primary transition-colors hover:text-accent"
                      >
                        {phone}
                      </a>
                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:+${digits}`}
                          className="rounded-md border border-border-subtle bg-bg-secondary px-2.5 py-1 text-xs font-medium text-text-secondary transition-colors hover:border-accent/50 hover:text-text-primary"
                        >
                          {t.contact.callLabel}
                        </a>
                        <a
                          href={`https://wa.me/${digits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md bg-accent px-2.5 py-1 text-xs font-semibold text-bg-primary transition-opacity hover:opacity-90"
                        >
                          <MessageCircle
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                          <span>{t.contact.whatsappLabel}</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="h-full rounded-2xl border border-border-subtle bg-bg-card p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.emailTitle}</span>
              </div>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="mt-5 block break-all font-heading text-base font-semibold text-text-primary transition-colors hover:text-accent"
              >
                {BUSINESS_INFO.email}
              </a>
              <p className="mt-3 text-xs leading-relaxed text-text-secondary">
                {t.coverageLabel}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.16}>
            <div className="h-full rounded-2xl border border-border-subtle bg-bg-card p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.locationTitle}</span>
              </div>
              <p className="mt-5 font-heading text-base font-semibold text-text-primary">
                {t.locationLabel}
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                {BUSINESS_INFO.coverage}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
