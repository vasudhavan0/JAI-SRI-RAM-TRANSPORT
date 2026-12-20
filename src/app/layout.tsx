import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { BUSINESS_INFO } from "@/lib/utils";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaisriramtransport.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101820",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default:
      "JAI SRI RAM TRANSPORT | Goods Transport Services in Chennai & Tamil Nadu",
    template: "%s | JAI SRI RAM TRANSPORT",
  },
  description:
    "JAI SRI RAM TRANSPORT provides reliable goods transport services in Chennai and industrial transportation services across Tamil Nadu with ~30 years of experience.",
  keywords: [
    "Goods Transport Services in Chennai",
    "Industrial Transportation Services Tamil Nadu",
    "Warehouse-to-Warehouse Transportation",
    "Factory Goods Transportation",
    "E-commerce Warehouse Transportation",
    "Commercial Goods Transport",
    "Manufacturing Logistics Transportation",
    "Regular Transportation Contracts Chennai",
  ],
  authors: [{ name: "JAI SRI RAM TRANSPORT" }],
  icons: {
    icon: "/images/logo.webp",
    shortcut: "/images/logo.webp",
    apple: "/images/logo.webp",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["ta_IN"],
    siteName: "JAI SRI RAM TRANSPORT",
    title: "JAI SRI RAM TRANSPORT | 30 Years of Moving Businesses Forward",
    description:
      "Reliable road goods transportation across Tamil Nadu for manufacturing, industrial, warehouse, and corporate clients.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_INFO.name,
    url: siteUrl,
    email: BUSINESS_INFO.email,
    telephone: [...BUSINESS_INFO.phones],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "State",
      name: "Tamil Nadu",
    },
    description:
      "Commercial and industrial road goods transportation across Chennai and Tamil Nadu with approximately 30 years of experience.",
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
