import type { MetadataRoute } from "next";
import { SERVICE_METADATA } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaisriramtransport.vercel.app";

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_METADATA.map((item) => ({
    url: `${baseUrl}/services/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...serviceRoutes,
  ];
}
