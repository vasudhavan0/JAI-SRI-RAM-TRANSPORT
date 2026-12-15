"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BUSINESS_INFO, cn } from "@/lib/utils";

export function ContactSection() {
  const { t } = useLocale();
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [cargo, setCargo] = useState("");
  const [frequency, setFrequency] = useState<"oneTime" | "contract">("contract");
  const [phone, setPhone] = useState("");

  const handleWhatsAppSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const freqText =
      frequency === "contract"
        ? t.contact.quoteForm.contract
        : t.contact.quoteForm.oneTime;

    const lines = [
      `Hello JAI SRI RAM TRANSPORT,`,
      `Transport Inquiry:`,
      `- Pickup: ${pickup || "Not specified"}`,
      `- Drop: ${drop || "Not specified"}`,
      `- Cargo: ${cargo || "Not specified"}`,
      `- Frequency: ${freqText}`,
      `- Contact Phone: ${phone || "Not specified"}`,
    ];

    const primaryDigits = BUSINESS_INFO.phones[0].replace(/[^0-9]/g, "");
    const url = `https://wa.me/${primaryDigits}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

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

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Quick Dispatch / Quote Form */}
          <ScrollReveal className="lg:col-span-7">
            <form
              onSubmit={handleWhatsAppSubmit}
              className="h-full rounded-2xl border border-border-subtle bg-bg-card p-6 sm:p-8"
            >
              <h3 className="font-heading text-xl font-bold text-text-primary">
                {t.contact.quoteForm.title}
              </h3>
              <p className="mt-1.5 text-xs text-text-secondary sm:text-sm">
                {t.contact.quoteForm.subtitle}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-pickup"
                    className="block text-xs font-medium text-text-secondary"
                  >
                    {t.contact.quoteForm.pickupLabel}
                  </label>
                  <input
                    id="quote-pickup"
                    type="text"
                    required
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    placeholder={t.contact.quoteForm.pickupPlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-border-subtle bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-drop"
                    className="block text-xs font-medium text-text-secondary"
                  >
                    {t.contact.quoteForm.dropLabel}
                  </label>
                  <input
                    id="quote-drop"
                    type="text"
                    required
                    value={drop}
                    onChange={(e) => setDrop(e.target.value)}
                    placeholder={t.contact.quoteForm.dropPlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-border-subtle bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-cargo"
                    className="block text-xs font-medium text-text-secondary"
                  >
                    {t.contact.quoteForm.cargoLabel}
                  </label>
                  <input
                    id="quote-cargo"
                    type="text"
                    required
                    value={cargo}
                    onChange={(e) => setCargo(e.target.value)}
                    placeholder={t.contact.quoteForm.cargoPlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-border-subtle bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-xs font-medium text-text-secondary"
                  >
                    {t.contact.quoteForm.phoneLabel}
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contact.quoteForm.phonePlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-border-subtle bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <span className="block text-xs font-medium text-text-secondary">
                  {t.contact.quoteForm.frequencyLabel}
                </span>
                <div className="mt-2 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFrequency("contract")}
                    className={cn(
                      "rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                      frequency === "contract"
                        ? "border-accent bg-accent/15 text-accent"
                        : "border-border-subtle bg-bg-secondary text-text-secondary hover:text-text-primary"
                    )}
                  >
                    {t.contact.quoteForm.contract}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency("oneTime")}
                    className={cn(
                      "rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                      frequency === "oneTime"
                        ? "border-accent bg-accent/15 text-accent"
                        : "border-border-subtle bg-bg-secondary text-text-secondary hover:text-text-primary"
                    )}
                  >
                    {t.contact.quoteForm.oneTime}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-bg-primary transition-opacity hover:opacity-90 cursor-pointer sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.quoteForm.submitWhatsApp}</span>
              </button>
            </form>
          </ScrollReveal>

          {/* Direct Contact Cards */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <ScrollReveal delay={0.08}>
              <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.phoneTitle}</span>
                </div>
                <div className="mt-4 space-y-3.5">
                  {BUSINESS_INFO.phones.map((num) => {
                    const digits = num.replace(/[^0-9]/g, "");
                    return (
                      <div
                        key={num}
                        className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3 last:border-b-0 last:pb-0"
                      >
                        <a
                          href={`tel:+${digits}`}
                          className="font-heading text-base font-semibold text-text-primary transition-colors hover:text-accent"
                        >
                          {num}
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

            <ScrollReveal delay={0.14}>
              <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.emailTitle}</span>
                </div>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="mt-3 block break-all font-heading text-base font-semibold text-text-primary transition-colors hover:text-accent"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.locationTitle}</span>
                </div>
                <p className="mt-3 font-heading text-base font-semibold text-text-primary">
                  {t.locationLabel}
                </p>
                <p className="mt-1 text-sm text-text-secondary">
                  {BUSINESS_INFO.coverage}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
