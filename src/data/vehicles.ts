import type { VehicleSpec } from "@/types";

export const VEHICLE_SPECS: readonly VehicleSpec[] = [
  {
    id: "eicher-17ft-open",
    name: "Eicher 17 FT Open Body",
    image: "/images/fleet-eicher-open.jpg",
    lengthSpec: "17 FT",
  },
  {
    id: "eicher-17ft-closed",
    name: "Eicher 17 FT Closed Body",
    image: "/images/fleet-eicher-closed.jpg",
    lengthSpec: "17 FT",
  },
  {
    id: "bolero-9ft-pickup",
    name: "Customised Bolero 9 FT Pickup",
    image: "/images/fleet-bolero-pickup.jpg",
    lengthSpec: "9 FT",
  },
] as const;
