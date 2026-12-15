import type { FleetCategory } from "@/types";

export const FLEET_CATEGORIES: readonly FleetCategory[] = [
  { id: "factory", capacityLabel: "Scheduled & On-Demand" },
  { id: "warehouse", capacityLabel: "Statewide Routes" },
  { id: "corporate", capacityLabel: "Dedicated Allocation" },
] as const;
