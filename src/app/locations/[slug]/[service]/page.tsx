import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  MapPin,
  Navigation,
  AlertTriangle,
  CheckCircle2,
  Wrench,
  ClipboardList,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { getLocationBySlug } from "@/data/locations";
import { getServiceBySlug } from "@/data/services";
import { ALL_CITY_SERVICES, getCityService } from "@/data/location-services";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import {
  CallCtaBanner,
  CallerPrepGrid,
  DirectDispatchCard,
  RelatedLinksBox,
} from "@/components/ConversionBlocks";

export function generateStaticParams() {
  return ALL_CITY_SERVICES.map((entry) => ({
    slug: entry.citySlug,
    service: entry.serviceSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; service: string }>;
}): Promise<Metadata> {
  const { slug, service: serviceSlug } = await params;
  const entry = getCityService(slug, serviceSlug);
  const service = getServiceBySlug(serviceSlug);
  if (!entry || !service) return {};

  return {
    title: entry.metaTitle,
    description: entry.metaDescription,
    alternates: {
      canonical: `/locations/${entry.citySlug}/${entry.serviceSlug}`,
    },
    openGraph: {
      title: entry.metaTitle,
      description: entry.metaDescription,
      url: `${SITE_CONFIG.domain}/locations/${entry.citySlug}/${entry.serviceSlug}`,
      images: [{ url: service.heroImage }],
    },
  };
}

export default async function CityServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string; service: string }>;
}) {
  const { slug, service: serviceSlug } = await params;
  const entry = getCityService(slug, serviceSlug);
  const location = getLocationBySlug(slug);
  const service = getServiceBySlug(serviceSlug);

  if (!entry || !location || !service) {
    notFound();
  }

  const relatedInCity = entry.relatedServiceSlugs
    .map((relSlug) => {
      const relService = getServiceBySlug(relSlug);
      const relEntry = getCityService(location.slug, relSlug);
      if (!relService || !relEntry) return null;
      return {
        label: `${relService.name} in ${location.city}`,
        href: `/locations/${location.slug}/${relService.slug}`,
        note: relEntry.cardSnippet,
      };
    })
    .filter((item): item is { label: string; href: string; note: string } => item !== null);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} in ${location.city}, ${location.state}`,
    serviceType: service.name,
    description: entry.metaDescription,
    provider: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.name,
      telephone: "+1-805-292-2849",
      url: SITE_CONFIG.domain,
    },
    areaServed: {
      "@type": "City",
      name: `${location.city}, ${location.state}`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
      {
        "@type": "ListItem",
        position: 2,
        name: "Locations",
        item: `${SITE_CONFIG.domain}/locations`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${location.city}, ${location.state}`,
        item: `${SITE_CONFIG.domain}/locations/${location.slug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: service.name,
        item: `${SITE_CONFIG.domain}/locations/${location.slug}/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema]} />

      {/* Breadcrumb Bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs font-semibold text-slate-500 sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-forest-700 hover:underline">
            Home
          </Link>
          <span className="mx-2 text-slate-300">&gt;</span>
          <Link href="/locations" className="hover:text-forest-700 hover:underline">
            Locations
          </Link>
          <span className="mx-2 text-slate-300">&gt;</span>
          <Link href={`/locations/${location.slug}`} className="hover:text-forest-700 hover:underline">
            {location.city}, {location.state}
          </Link>
          <span className="mx-2 text-slate-300">&gt;</span>
          <span className="text-forest-900">{service.name}</span>
        </div>
      </div>

      {/* Dark Cypress Hero */}
      <section className="bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-coral-400/30 bg-coral-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-coral-300">
              <MapPin className="h-3.5 w-3.5 text-coral-400" />
              {location.city}, {location.state} ({location.zipCodes.join(", ")}) &bull; Phone-Only Dispatch
            </span>

            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {service.name} in {location.city}, {location.state}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {entry.heroSubheadline}
            </p>

            <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-forest-200 sm:text-sm">
              <Navigation className="h-4 w-4 shrink-0 text-coral-400" />
              {location.distanceFromOxnard}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={SITE_CONFIG.phoneHref}
                className="cta-pulse inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-7 py-4 text-base font-extrabold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:from-coral-400 hover:to-coral-500"
              >
                <Phone className="h-5 w-5" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <span className="text-xs font-medium text-forest-200">{location.corridorNote}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <Image
                src={service.heroImage}
                alt={`${service.name} technician serving ${location.city}, CA`}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Content + Sticky Dispatch Sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Main Content (8 cols) */}
          <div className="space-y-10 lg:col-span-8">
            {/* Unique Local City + Service Narrative */}
            <Reveal>
              <article className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <span className="inline-block rounded-full bg-forest-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
                  Local {location.city} Diagnostics
                </span>
                <h2 className="font-heading text-2xl font-extrabold text-forest-950 sm:text-3xl">
                  {entry.localHookHeading}
                </h2>

                {entry.localParagraphs.map((para, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-slate-700">
                    {para}
                  </p>
                ))}

                <p className="text-base leading-relaxed text-slate-700">
                  Every {location.city} visit follows the same meter-tested standard outlined on our
                  main{" "}
                  <Link href={`/services/${service.slug}`} className="body-link">
                    Oxnard &amp; Ventura County {service.name} guide
                  </Link>{" "}
                  and connects directly with our{" "}
                  <Link href={`/locations/${location.slug}`} className="body-link">
                    {location.city} appliance repair hub
                  </Link>
                  . For official manufacturer troubleshooting or consumer safety guidance before your
                  technician arrives, you can also reference{" "}
                  <a
                    href={service.externalLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="body-link-external"
                  >
                    {service.externalLink.label}
                    <ExternalLink className="ml-1 inline h-3.5 w-3.5 align-text-top" />
                  </a>
                  .
                </p>

                {/* Diagnostic Checklist */}
                <div className="rounded-2xl border border-forest-200 bg-forest-50/75 p-5">
                  <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-forest-700">
                    <Wrench className="h-4 w-4 text-coral-500" /> What We Inspect During a{" "}
                    {location.city} {service.shortName} Call
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {entry.localDiagnosticHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>

            {/* Real-World Local Field Scenario Box */}
            <Reveal>
              <section className="rounded-3xl border border-forest-200 bg-forest-50/80 p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-forest-700">
                  <ClipboardList className="h-5 w-5 text-coral-500" />
                  <span className="text-xs font-extrabold uppercase tracking-wider">
                    Local Field Example in {location.city}
                  </span>
                </div>
                <h2 className="mt-2 font-heading text-xl font-extrabold text-forest-950 sm:text-2xl">
                  {entry.fieldScenarioTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {entry.fieldScenarioBody}
                </p>
              </section>
            </Reveal>

            {/* Symptoms Grid */}
            <Reveal>
              <section>
                <span className="inline-block rounded-full bg-coral-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-coral-600">
                  Common Failure Signs
                </span>
                <h2 className="mt-3 font-heading text-2xl font-extrabold text-forest-950 sm:text-3xl">
                  {service.shortName} Symptoms We Diagnose in {location.city}
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {service.symptoms.map((sym) => (
                    <div
                      key={sym.title}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                    >
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-coral-500" />
                        <div>
                          <h3 className="font-heading text-base font-extrabold text-forest-950">
                            {sym.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                            {sym.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* Neighborhood Dispatch & Access Details */}
            <Reveal>
              <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-heading text-2xl font-extrabold text-forest-950">
                  {entry.neighborhoodFocusHeading}
                </h2>
                <p className="text-base leading-relaxed text-slate-700">
                  {entry.neighborhoodFocusBody}
                </p>

                <div className="pt-1">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    {location.city} Neighborhoods Covered:
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {location.neighborhoods.map((hood) => (
                      <span
                        key={hood}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-forest-200 bg-forest-50/70 px-3 py-1.5 text-xs font-bold text-forest-900"
                      >
                        <MapPin className="h-3.5 w-3.5 text-coral-500" />
                        {hood}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="pt-2 text-sm leading-relaxed text-slate-600">
                  Need another appliance inspected during the same {location.city} visit? Explore{" "}
                  {relatedInCity.map((rel, idx) => (
                    <span key={rel.href}>
                      <Link href={rel.href} className="body-link">
                        {rel.label}
                      </Link>
                      {idx < relatedInCity.length - 1 ? ", " : ""}
                    </span>
                  ))}{" "}
                  or review our{" "}
                  <Link href="/faq" className="body-link">
                    10 Appliance Repair FAQs
                  </Link>{" "}
                  before calling{" "}
                  <a href={SITE_CONFIG.phoneHref} className="body-link">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  .
                </p>
              </section>
            </Reveal>

            {/* Caller Prep */}
            <Reveal>
              <CallerPrepGrid
                whenToCall={service.whenToCall}
                whatToHaveReady={service.whatToHaveReady}
              />
            </Reveal>

            {/* Brands Serviced */}
            <Reveal>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-heading text-xl font-extrabold text-forest-950">
                  {service.shortName} Brands Serviced in {location.city}, {location.state}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {service.brandsNote}
                </p>
              </div>
            </Reveal>

            {/* Localized City + Service FAQs */}
            <Reveal>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-heading text-2xl font-extrabold text-forest-950">
                  {service.name} FAQs for {location.city} Homeowners
                </h2>
                <div className="mt-5 divide-y divide-slate-200">
                  {entry.faqs.map((faq) => (
                    <div key={faq.question} className="py-5 first:pt-2 last:pb-0">
                      <h3 className="font-heading text-base font-bold text-forest-950">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sticky Right Dispatch Sidebar (4 cols) */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <DirectDispatchCard
              ribbon={`${location.city.toUpperCase()} • ${service.shortName.toUpperCase()}`}
              badge={`ZIPs: ${location.zipCodes.join(", ")}`}
              title={`Book ${service.shortName} Service in ${location.city}`}
              subtitle={`Call our Oxnard dispatch directly with your ${service.shortName.toLowerCase()} model tag to lock in our next ${location.city} arrival window.`}
              contextNote={`Serving ${location.city} (${location.zipCodes.join(", ")}) directly from Oxnard`}
            />
          </aside>
        </div>

        {/* Full-Width Related Silos & CTA Banner */}
        <div className="mt-14 space-y-12">
          <Reveal>
            <RelatedLinksBox
              title={`Related ${location.city} Services, Parent Silos & Official Resource`}
              internalLinks={[
                {
                  label: `Learn More About ${service.name} (Parent Silo)`,
                  href: `/services/${service.slug}`,
                  note: `Full ${service.shortName.toLowerCase()} troubleshooting, diagnostic process & safety checklist.`,
                },
                {
                  label: `Appliance Repair in ${location.city}, ${location.state}`,
                  href: `/locations/${location.slug}`,
                  note: `All 9 appliance repair services and neighborhood coverage across ${location.city}.`,
                },
                ...relatedInCity,
              ]}
              externalLink={service.externalLink}
            />
          </Reveal>

          <Reveal>
            <CallCtaBanner
              heading={`Need ${service.name} in ${location.city}, ${location.state} Today?`}
              body={`Skip online forms and speak straight with local dispatch at ${SITE_CONFIG.phoneDisplay}. Have your model number ready so we check OEM parts before heading to ${location.city}.`}
            />
          </Reveal>
        </div>
      </div>
    </>
  );
}
