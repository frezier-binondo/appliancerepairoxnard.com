import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, MapPin, Navigation, CheckCircle2, Wrench, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { LOCATIONS, getLocationBySlug } from "@/data/locations";
import { getServiceBySlug } from "@/data/services";
import { getCityServicesByCity } from "@/data/location-services";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import {
  CallCtaBanner,
  CallerPrepGrid,
  DirectDispatchCard,
  RelatedLinksBox,
  RichParagraph,
} from "@/components/ConversionBlocks";

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return {};

  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    alternates: {
      canonical: `/locations/${loc.slug}`,
    },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      url: `${SITE_CONFIG.domain}/locations/${loc.slug}`,
      images: [{ url: loc.heroImage }],
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);

  if (!loc) {
    notFound();
  }

  const cityServices = getCityServicesByCity(loc.slug);

  const localSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${SITE_CONFIG.name} — ${loc.city} Service Area`,
    url: `${SITE_CONFIG.domain}/locations/${loc.slug}`,
    telephone: "+1-805-292-2849",
    image: loc.heroImage,
    areaServed: {
      "@type": "City",
      name: `${loc.city}, ${loc.state}`,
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
        name: `${loc.city}, ${loc.state}`,
        item: `${SITE_CONFIG.domain}/locations/${loc.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[localSchema, breadcrumbSchema]} />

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
          <span className="text-forest-900">
            {loc.city}, {loc.state}
          </span>
        </div>
      </div>

      {/* Dark Cypress City Hero */}
      <section className="bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-coral-400/30 bg-coral-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-coral-300">
              <MapPin className="h-3.5 w-3.5 text-coral-400" />
              ZIPs: {loc.zipCodes.join(", ")} &bull; Direct Phone Dispatch
            </span>

            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {loc.heroHeadline}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {loc.heroSubheadline}
            </p>

            <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-forest-200 sm:text-sm">
              <Navigation className="h-4 w-4 shrink-0 text-coral-400" />
              {loc.distanceFromOxnard}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={SITE_CONFIG.phoneHref}
                className="cta-pulse inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-7 py-4 text-base font-extrabold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:from-coral-400 hover:to-coral-500"
              >
                <Phone className="h-5 w-5" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <span className="text-xs font-medium text-forest-200">{loc.corridorNote}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <Image
                src={loc.heroImage}
                alt={loc.heroImageAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reference-Style Two-Column Inner Layout: lg:col-span-8 Content + lg:col-span-4 Sticky Dispatch Sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Main Left Column */}
          <div className="space-y-12 lg:col-span-8">
            {/* Neighborhoods & Local Appliance Factors */}
            <Reveal>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <span className="inline-block rounded-full bg-forest-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
                  Local {loc.city} Coverage
                </span>
                <h2 className="mt-3 font-heading text-2xl font-extrabold text-forest-950">
                  {loc.city} Neighborhoods &amp; Local Factors Affecting Appliances
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {loc.neighborhoods.map((hood) => (
                    <span
                      key={hood}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-forest-200 bg-forest-50/70 px-3 py-1.5 text-xs font-bold text-forest-900"
                    >
                      <MapPin className="h-3.5 w-3.5 text-coral-500" />
                      {hood}
                    </span>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {loc.localFactors.map((factor) => (
                    <div
                      key={factor.title}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
                    >
                      <h3 className="font-heading text-base font-extrabold text-forest-950">
                        {factor.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {factor.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* All 9 Dedicated Services in This City */}
            <Reveal>
              <section className="rounded-3xl border border-forest-200 bg-forest-50/70 p-6 shadow-xs sm:p-8">
                <span className="inline-block rounded-full bg-forest-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
                  9 Dedicated {loc.city} Service Pages
                </span>
                <h2 className="mt-3 font-heading text-2xl font-extrabold text-forest-950 sm:text-3xl">
                  Appliance Repair Services Available in {loc.city}, {loc.state}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Select an appliance below for {loc.city}-specific diagnostics, local field
                  examples, neighborhood coverage, and caller preparation checklists.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {cityServices.map((entry) => {
                    const svc = getServiceBySlug(entry.serviceSlug);
                    if (!svc) return null;
                    return (
                      <article
                        key={entry.serviceSlug}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-forest-500/50 hover:shadow-md"
                      >
                        <div className="relative h-36 w-full overflow-hidden bg-forest-950">
                          <Image
                            src={svc.heroImage}
                            alt={`${svc.name} in ${loc.city}, CA`}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 22vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/30 to-transparent" />
                          <div className="absolute inset-x-0 bottom-0 p-3.5">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-coral-300">
                              {loc.city}, {loc.state}
                            </span>
                            <h3 className="font-heading text-base font-extrabold text-white">
                              {svc.name}
                            </h3>
                          </div>
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-4">
                          <p className="text-xs leading-relaxed text-slate-600">
                            {entry.cardSnippet}
                          </p>
                          <div className="mt-4 pt-2 border-t border-slate-100">
                            <Link
                              href={`/locations/${loc.slug}/${svc.slug}`}
                              className="body-link text-xs"
                            >
                              {svc.shortName} Repair in {loc.city}{" "}
                              <ArrowRight className="ml-0.5 inline h-3 w-3 align-text-bottom" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            </Reveal>

            {/* Deep Localized Editorial Sections */}
            <div className="space-y-12">
              {loc.sections.map((section, idx) => (
                <Reveal key={section.heading} delayMs={idx * 60}>
                  <article className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                    <h2 className="font-heading text-2xl font-extrabold text-forest-950 sm:text-3xl">
                      {section.heading}
                    </h2>

                    {section.image && (
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200">
                        <Image
                          src={section.image}
                          alt={section.imageAlt || section.heading}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 66vw"
                        />
                      </div>
                    )}

                    <div className="space-y-4">
                      {section.paragraphs.map((segs, pIdx) => (
                        <RichParagraph key={pIdx} segments={segs} />
                      ))}
                    </div>

                    {section.bullets && (
                      <div className="rounded-2xl border border-forest-200 bg-forest-50/75 p-5">
                        <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-forest-700">
                          <Wrench className="h-4 w-4 text-coral-500" /> Core Services Dispatched to{" "}
                          {loc.city}
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {section.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm text-slate-700"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Caller Prep */}
            <Reveal>
              <CallerPrepGrid
                whenToCall={loc.whenToCall}
                whatToHaveReady={loc.whatToHaveReady}
              />
            </Reveal>

            {/* City FAQs */}
            <Reveal>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-heading text-2xl font-extrabold text-forest-950">
                  {loc.city} Appliance Repair Questions
                </h2>
                <div className="mt-5 divide-y divide-slate-200">
                  {loc.faqs.map((faq) => (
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

          {/* Sticky Right Dispatch Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <DirectDispatchCard
              ribbon={`${loc.city.toUpperCase()} SERVICE ROUTE`}
              badge={`ZIPs: ${loc.zipCodes.join(", ")}`}
              title={`Book ${loc.city} Dispatch`}
              subtitle={`Call directly to confirm our next Oxnard-to-${loc.city} route window and verify model parts.`}
              contextNote={`Serving ${loc.city} (${loc.zipCodes.join(", ")}) from our Oxnard hub`}
            />
          </aside>
        </div>

        {/* Full-Width Directory & Pre-Footer CTA */}
        <div className="mt-14 space-y-12">
          <Reveal>
            <RelatedLinksBox
              title={`Related Services, Neighboring Markets & Official ${loc.city} Resource`}
              internalLinks={loc.internalLinks}
              externalLink={loc.externalLink}
            />
          </Reveal>

          <Reveal>
            <CallCtaBanner
              heading={`Need Appliance Repair in ${loc.city}, ${loc.state}? Call Directly.`}
              body={`Skip web forms and talk straight with our local Oxnard-based Ventura County dispatch at ${SITE_CONFIG.phoneDisplay}. Have your model tag ready for faster route confirmation.`}
            />
          </Reveal>
        </div>
      </div>
    </>
  );
}
