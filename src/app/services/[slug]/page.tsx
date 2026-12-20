import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { SERVICE_METADATA } from "@/data/services";
import { BUSINESS_INFO } from "@/lib/utils";
import { en } from "@/locales/en";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaisriramtransport.vercel.app";

export function generateStaticParams() {
  return SERVICE_METADATA.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = en.services.items.find((s) => s.slug === slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  const pageTitle = `${service.title} in Chennai & Tamil Nadu`;
  return {
    title: pageTitle,
    description: service.overview,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      type: "website",
      url: `${siteUrl}/services/${service.slug}`,
      title: pageTitle,
      description: service.overview,
      siteName: "JAI SRI RAM TRANSPORT",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: service.overview,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = en.services.items.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = en.services.items.filter((s) => s.slug !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.overview,
        provider: {
          "@type": "LocalBusiness",
          name: BUSINESS_INFO.name,
          telephone: [...BUSINESS_INFO.phones],
          email: BUSINESS_INFO.email,
        },
        areaServed: {
          "@type": "State",
          name: "Tamil Nadu",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteUrl}/#services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `${siteUrl}/services/${service.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <main className="flex-1 bg-[#101820] px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-5xl">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Services</span>
        </Link>

        <h1 className="mt-6 font-heading text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {service.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-lg">
          {service.overview}
        </p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#222B35] p-5 sm:mt-10 sm:p-8">
          <h2 className="font-heading text-lg font-bold text-white sm:text-xl">
            Operational Highlights
          </h2>
          <ul className="mt-5 space-y-3.5">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="text-sm text-slate-200 sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d95512] sm:w-auto"
            >
              <span>Request a Transport Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`tel:${BUSINESS_INFO.phones[0].replace(/\s+/g, "")}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#101820] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent sm:w-auto"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{BUSINESS_INFO.phones[0]}</span>
            </a>
          </div>
        </div>

        <section className="mt-14 border-t border-white/10 pt-10 sm:mt-16">
          <h2 className="font-heading text-lg font-bold text-white sm:text-xl">
            Other Transportation Services
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="glass-hover-card rounded-xl border border-white/10 bg-[#222B35] p-5 hover:border-accent/60"
              >
                <h3 className="font-heading text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
