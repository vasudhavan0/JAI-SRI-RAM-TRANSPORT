import type { NavItem } from "@/types";

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", href: "#home" },
  { id: "about", href: "#about" },
  { id: "services", href: "#services" },
  { id: "warehouse", href: "#warehouse" },
  { id: "industries", href: "#industries" },
  { id: "fleet", href: "#fleet" },
  { id: "coverage", href: "#coverage" },
  { id: "contact", href: "#contact" },
] as const;
