import { Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/utils";
import { en } from "@/locales/en";

export default function HomePage() {
  return (
    <main className="relative flex flex-1 flex-col justify-between bg-bg-primary px-6 py-12 sm:px-10 lg:px-16">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-border-subtle pb-6">
        <span className="font-heading text-sm font-semibold uppercase tracking-[0.18em] text-text-primary sm:text-base">
          {en.brandName}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-secondary px-3.5 py-1.5 text-xs font-medium text-text-secondary">
          <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          {BUSINESS_INFO.coverage}
        </span>
      </header>

      <section className="mx-auto my-auto flex w-full max-w-6xl flex-col items-start py-16 sm:py-24">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-bg-card px-4 py-1.5">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {BUSINESS_INFO.location}
          </span>
        </div>

        <h1 className="mt-8 max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight text-text-primary sm:text-6xl lg:text-7xl">
          {en.brandName}
        </h1>

        <div className="mt-6 space-y-2">
          <p className="font-heading text-xl font-semibold tracking-wide text-accent sm:text-2xl lg:text-3xl">
            {en.experienceLine}
          </p>
          <p className="font-heading text-xl font-medium tracking-wide text-text-secondary sm:text-2xl lg:text-3xl">
            {en.tagline}
          </p>
        </div>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
          {en.coverageLabel}
        </p>

        <div className="mt-10 grid w-full max-w-2xl gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border-subtle bg-bg-card p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary">
              <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{en.contactLabel}</span>
            </div>
            <div className="mt-3 flex flex-col gap-1.5 text-sm font-medium text-text-primary">
              {BUSINESS_INFO.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-accent"
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border-subtle bg-bg-card p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary">
              <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Email</span>
            </div>
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="mt-3 block break-all text-sm font-medium text-text-primary transition-colors hover:text-accent"
            >
              {BUSINESS_INFO.email}
            </a>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex w-full max-w-6xl flex-col gap-2 border-t border-border-subtle pt-6 text-xs text-text-secondary sm:flex-row sm:items-center sm:justify-between">
        <span>{BUSINESS_INFO.name}</span>
        <span>{BUSINESS_INFO.location}</span>
      </footer>
    </main>
  );
}
