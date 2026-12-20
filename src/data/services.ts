import type { ServiceMetadata } from "@/types";

export const SERVICE_METADATA: readonly ServiceMetadata[] = [
  { slug: "manufacturing-factory-transportation", icon: "factory" },
  { slug: "warehouse-to-warehouse-transportation", icon: "warehouse" },
  { slug: "industrial-machinery-transportation", icon: "cog" },
  { slug: "raw-materials-transportation", icon: "layers" },
  { slug: "finished-goods-distribution", icon: "packageCheck" },
  { slug: "commercial-freight-transportation", icon: "truck" },
  { slug: "intercity-interstate-transportation", icon: "route" },
  { slug: "dedicated-contract-transportation", icon: "fileCheck" },
  { slug: "house-shifting-relocation", icon: "home" },
] as const;
