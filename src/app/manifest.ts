import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "JAI SRI RAM TRANSPORT",
    short_name: "JSR Transport",
    description:
      "Goods transport services in Chennai and industrial road transportation across Tamil Nadu with ~30 years of experience.",
    start_url: "/",
    display: "standalone",
    background_color: "#101820",
    theme_color: "#101820",
    icons: [
      {
        src: "/images/logo.webp",
        sizes: "512x512",
        type: "image/webp",
      },
    ],
  };
}
