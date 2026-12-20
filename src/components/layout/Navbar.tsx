"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { NAV_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [isFloating, setIsFloating] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Float the header into a glass pill after scrolling past the hero section
  useEffect(() => {
    const heroEl = document.getElementById("home");
    if (!heroEl) return;

    const handleScroll = () => {
      const rect = heroEl.getBoundingClientRect();
      setIsFloating(rect.bottom <= 96);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "z-50 transition-all duration-300",
        isFloating
          ? "fixed inset-x-3 top-3 mx-auto max-w-7xl rounded-2xl border border-white/20 bg-[#101820]/75 shadow-2xl shadow-black/45 backdrop-blur-xl sm:inset-x-6"
          : "sticky top-0 w-full border-b border-white/10 bg-[#101820]/95 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="inline-flex shrink-0 items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-white sm:text-sm"
        >
          <Image
            src="/images/logo.webp"
            alt="JAI SRI RAM TRANSPORT logo"
            width={36}
            height={36}
            priority
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-accent/60"
          />
          <span className="hidden sm:inline">{t.brandName}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 xl:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={cn(
                  "whitespace-nowrap text-xs font-medium tracking-wide transition-colors",
                  isActive
                    ? "text-accent font-semibold"
                    : "text-slate-300 hover:text-white"
                )}
              >
                {t.nav[item.id]}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <LanguageSwitcher />
          <a
            href="#contact"
            className="whitespace-nowrap rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#d95512]"
          >
            {t.nav.cta}
          </a>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#222B35] text-white cursor-pointer"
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
        <div
          className={cn(
            "border-t border-white/10 bg-[#101820]/95 px-4 py-4 backdrop-blur-xl xl:hidden",
            isFloating && "rounded-b-2xl"
          )}
        >
          <nav aria-label="Mobile navigation" className="grid gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-[#222B35] text-accent"
                      : "text-slate-300 hover:bg-[#222B35] hover:text-white"
                  )}
                >
                  {t.nav[item.id]}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-lg bg-accent px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              {t.nav.cta}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
