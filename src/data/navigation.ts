import type { NavItem } from "@/types";

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "about", href: "#about" },
  { id: "fleet", href: "#fleet" },
  { id: "services", href: "#services" },
  { id: "industries", href: "#industries" },
  { id: "contact", href: "#contact" },
] as const;
