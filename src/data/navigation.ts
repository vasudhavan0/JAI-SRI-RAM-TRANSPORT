import type { NavItem } from "@/types";

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "about", href: "#about" },
  { id: "services", href: "#services" },
  { id: "industries", href: "#industries" },
  { id: "contact", href: "#contact" },
] as const;
