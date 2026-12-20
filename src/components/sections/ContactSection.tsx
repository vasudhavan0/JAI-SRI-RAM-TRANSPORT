"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Save,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VEHICLE_SPECS } from "@/data/vehicles";
import type { EnquiryRecord } from "@/lib/enquiriesStore";
import { BUSINESS_INFO } from "@/lib/utils";

const LOCAL_ENQUIRIES_KEY = "jsr_local_enquiries";

export function ContactSection() {
  const { t } = useLocale();
  const router = useRouter();

  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [pickup, setPickup] = useState("");
  const [delivery, setDelivery] = useState("");
  const [cargoType, setCargoType] = useState("");
  const [loadDetails, setLoadDetails] = useState("");
  const [vehicleReq, setVehicleReq] = useState<string>(VEHICLE_SPECS[0].name);
  const [frequency, setFrequency] = useState<string>(
    t.contact.form.frequencies[0]
  );
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const handleSelectVehicle = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setVehicleReq(customEvent.detail);
      }
    };
    window.addEventListener("jsr-select-vehicle", handleSelectVehicle);
    return () =>
      window.removeEventListener("jsr-select-vehicle", handleSelectVehicle);
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitted(false);

    const mobileDigits = mobile.replace(/[^0-9]/g, "");
    if (
      !companyName.trim() ||
      !contactPerson.trim() ||
      mobileDigits.length < 10 ||
      !pickup.trim() ||
      !delivery.trim() ||
      !cargoType.trim()
    ) {
      setErrorMsg(t.contact.form.validationError);
      return;
    }

    setSubmitting(true);

    const payload = {
      companyName: companyName.trim(),
      contactPerson: contactPerson.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      pickup: pickup.trim(),
      delivery: delivery.trim(),
      cargoType: cargoType.trim(),
      loadDetails: loadDetails.trim(),
      vehicleReq,
      frequency,
      notes: notes.trim(),
    };

    let savedRecord: EnquiryRecord = {
      ...payload,
      id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      status: "new",
    };

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          ok: boolean;
          enquiry?: EnquiryRecord;
        };
        if (data.enquiry) {
          savedRecord = data.enquiry;
        }
      }
    } catch {
      // Fallback to localStorage record
    }

    try {
      const existingRaw = window.localStorage.getItem(LOCAL_ENQUIRIES_KEY);
      const existing = existingRaw
        ? (JSON.parse(existingRaw) as EnquiryRecord[])
        : [];
      const next = [
        savedRecord,
        ...existing.filter((item) => item.id !== savedRecord.id),
      ];
      window.localStorage.setItem(LOCAL_ENQUIRIES_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }

    const lines = [
      `*JAI SRI RAM TRANSPORT — Transport Quote Enquiry*`,
      `ID: ${savedRecord.id}`,
      `Company: ${payload.companyName}`,
      `Contact Person: ${payload.contactPerson}`,
      `Mobile: ${payload.mobile}`,
      payload.email ? `Email: ${payload.email}` : null,
      `Pickup Location: ${payload.pickup}`,
      `Delivery Location: ${payload.delivery}`,
      `Cargo Type: ${payload.cargoType}`,
      payload.loadDetails ? `Load Details: ${payload.loadDetails}` : null,
      `Vehicle Requirement: ${payload.vehicleReq}`,
      `Frequency: ${payload.frequency}`,
      payload.notes ? `Additional Notes: ${payload.notes}` : null,
    ].filter(Boolean);

    const primaryDigits = BUSINESS_INFO.phones[0].replace(/[^0-9]/g, "");
    const waUrl = `https://wa.me/${primaryDigits}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setSubmitting(false);
    router.push("/admin");
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-white/15 bg-[#101820] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-accent focus:outline-none";

  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#222B35] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            tone="dark"
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            description={t.contact.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* B2B Quotation Form */}
          <ScrollReveal className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-hover-card rounded-2xl border border-white/10 bg-[#101820]/95 p-6 sm:p-8 hover:border-accent/45"
            >
              <h3 className="font-heading text-xl font-bold text-white">
                {t.contact.form.title}
              </h3>
              <p className="mt-1.5 text-xs text-slate-300 sm:text-sm">
                {t.contact.form.subtitle}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="q-company"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.form.companyName} *
                  </label>
                  <input
                    id="q-company"
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder={t.contact.form.companyPlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-person"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.form.contactPerson} *
                  </label>
                  <input
                    id="q-person"
                    type="text"
                    required
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder={t.contact.form.contactPlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-mobile"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.form.mobile} *
                  </label>
                  <input
                    id="q-mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder={t.contact.form.mobilePlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.form.email}
                  </label>
                  <input
                    id="q-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.form.emailPlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-pickup"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.form.pickup} *
                  </label>
                  <input
                    id="q-pickup"
                    type="text"
                    required
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    placeholder={t.contact.form.pickupPlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-delivery"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.form.delivery} *
                  </label>
                  <input
                    id="q-delivery"
                    type="text"
                    required
                    value={delivery}
                    onChange={(e) => setDelivery(e.target.value)}
                    placeholder={t.contact.form.deliveryPlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-cargo"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.form.cargoType} *
                  </label>
                  <input
                    id="q-cargo"
                    type="text"
                    required
                    value={cargoType}
                    onChange={(e) => setCargoType(e.target.value)}
                    placeholder={t.contact.form.cargoPlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-load"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.form.loadDetails}
                  </label>
                  <input
                    id="q-load"
                    type="text"
                    value={loadDetails}
                    onChange={(e) => setLoadDetails(e.target.value)}
                    placeholder={t.contact.form.loadPlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-vehicle"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.form.vehicleReq}
                  </label>
                  <select
                    id="q-vehicle"
                    value={vehicleReq}
                    onChange={(e) => setVehicleReq(e.target.value)}
                    className={inputClass}
                  >
                    {VEHICLE_SPECS.map((v) => (
                      <option key={v.id} value={v.name}>
                        {v.name}
                      </option>
                    ))}
                    <option value="All Types / Custom Fleet Requirement">
                      All Types / Custom Fleet Requirement
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="q-frequency"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {t.contact.form.frequency}
                  </label>
                  <select
                    id="q-frequency"
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className={inputClass}
                  >
                    {t.contact.form.frequencies.map((freq) => (
                      <option key={freq} value={freq}>
                        {freq}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="q-notes"
                  className="block text-xs font-medium text-slate-300"
                >
                  {t.contact.form.notes}
                </label>
                <textarea
                  id="q-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.contact.form.notesPlaceholder}
                  className={inputClass}
                />
              </div>

              {errorMsg ? (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-950/40 p-3 text-xs text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              ) : null}

              {submitted ? (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-500/40 bg-emerald-950/40 p-3 text-xs text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Enquiry saved and WhatsApp notification opened. Redirecting to Admin...</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#d95512] disabled:opacity-60 cursor-pointer sm:w-auto"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>
                  {submitting ? "Saving..." : "Save & Notify WhatsApp"}
                </span>
              </button>
            </form>
          </ScrollReveal>

          {/* Direct Contact Details */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <ScrollReveal delay={0.08}>
              <div className="glass-hover-card rounded-2xl border border-white/10 bg-[#101820]/95 p-6 hover:border-accent/50">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.phoneTitle}</span>
                </div>
                <div className="mt-4 space-y-4">
                  {BUSINESS_INFO.phones.map((num) => {
                    const digits = num.replace(/[^0-9]/g, "");
                    return (
                      <div
                        key={num}
                        className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 last:border-b-0 last:pb-0"
                      >
                        <a
                          href={`tel:+${digits}`}
                          className="font-heading text-base font-semibold text-white transition-colors hover:text-accent"
                        >
                          {num}
                        </a>
                        <div className="flex items-center gap-2">
                          <a
                            href={`tel:+${digits}`}
                            className="rounded-md border border-white/15 bg-[#222B35] px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-accent hover:text-white"
                          >
                            {t.contact.callLabel}
                          </a>
                          <a
                            href={`https://wa.me/${digits}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-md bg-accent px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#d95512]"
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
              <div className="glass-hover-card rounded-2xl border border-white/10 bg-[#101820]/95 p-6 hover:border-accent/50">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.emailTitle}</span>
                </div>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="mt-3 block break-all font-heading text-base font-semibold text-white transition-colors hover:text-accent"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="glass-hover-card rounded-2xl border border-white/10 bg-[#101820]/95 p-6 hover:border-accent/50">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.locationTitle}</span>
                </div>
                <p className="mt-3 font-heading text-base font-semibold text-white">
                  {t.locationLabel}
                </p>
                <p className="mt-1 text-sm text-slate-300">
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
