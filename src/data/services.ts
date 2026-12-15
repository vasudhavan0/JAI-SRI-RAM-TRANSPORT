import type { ServiceItem } from "@/types";

export const SERVICE_ITEMS: readonly ServiceItem[] = [
  { id: "manufacturing", icon: "factory" },
  { id: "warehouse", icon: "warehouse" },
  { id: "contract", icon: "truck" },
  { id: "network", icon: "route" },
] as const;
