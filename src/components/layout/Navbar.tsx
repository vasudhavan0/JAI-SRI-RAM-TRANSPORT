"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { NAV_ITEMS } from "@/data/navigation";

export function Navbar() {
  const { t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLabels: Record<string, string> = {
    about: t.nav.about,
    fleet: t.nav.fleet,
    services: t.nav.services,
    industries: t.nav.industries,
    contact: t.nav.contact,
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border-subtle bg-bg-primary/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.16em] text-text-primary sm:text-sm"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="1"
              y="1"
              width="30"
              height="30"
              rx="7"
              fill="#141B24"
              stroke="#F29A38"
              strokeWidth="1.5"
            />
            <path
              d="M6 20H21V11H6V20Z"
              fill="#1A232E"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M21 14H25.2L27 17.2V20H21V14Z"
              fill="#F29A38"
              stroke="#F29A38"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <circle cx="10.5" cy="22" r="2.2" fill="#F29A38" />
            <circle cx="23.5" cy="22" r="2.2" fill="#F29A38" />
          </svg>
          <span>{t.brandName}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.12em] text-text-secondary transition-colors hover:text-accent"
            >
              {navLabels[item.id]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <a
            href="#contact"
            className="rounded-lg bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-bg-primary transition-opacity hover:opacity-90"
          >
            {t.nav.cta}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-text-primary cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-border-subtle bg-bg-primary/95 px-4 py-4 backdrop-blur-md md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-3"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-secondary hover:text-accent"
              >
                {navLabels[item.id]}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 rounded-lg bg-accent px-4 py-2.5 text-center text-sm font-semibold text-bg-primary"
            >
              {t.nav.cta}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
