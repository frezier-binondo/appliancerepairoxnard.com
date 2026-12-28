import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, AlertTriangle, CheckCircle2, Wrench, MapPin, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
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
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${SITE_CONFIG.domain}/services/${service.slug}`,
      images: [{ url: service.heroImage }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} in Oxnard, CA`,
    serviceType: service.name,
    description: service.metaDescription,
    provider: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.name,
      telephone: "+1-805-292-2849",
      url: SITE_CONFIG.domain,
    },
    areaServed: {
      "@type": "City",
      name: "Oxnard, CA",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_CONFIG.domain}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: `${SITE_CONFIG.domain}/services/${service.slug}`,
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
          <Link href="/services" className="hover:text-forest-700 hover:underline">
            Services
          </Link>
          <span className="mx-2 text-slate-300">&gt;</span>
          <span className="text-forest-900">{service.name}</span>
        </div>
      </div>

      {/* Dark Cypress Service Hero */}
      <section className="bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-coral-400/30 bg-coral-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-coral-300">
              Oxnard &amp; Ventura County &bull; Phone-Only Dispatch
            </span>

            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {service.heroHeadline}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {service.heroSubheadline}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={SITE_CONFIG.phoneHref}
                className="cta-pulse inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-7 py-4 text-base font-extrabold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:from-coral-400 hover:to-coral-500"
              >
                <Phone className="h-5 w-5" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <span className="text-xs font-medium text-forest-200">
                Direct local scheduling &bull; Zero lead forms
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <Image
                src={service.heroImage}
                alt={service.heroImageAlt}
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
            {/* Common Symptoms Grid */}
            <Reveal>
              <span className="inline-block rounded-full bg-coral-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-coral-600">
                Common Failure Symptoms
              </span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-forest-950 sm:text-3xl">
                Signs Your {service.shortName} Needs Professional Diagnostics
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.symptoms.map((sym) => (
                  <div
                    key={sym.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:border-forest-300 hover:shadow-md"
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
            </Reveal>

            {/* Deep Editorial Sections */}
            <div className="space-y-12">
              {service.sections.map((section, idx) => (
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
                          <Wrench className="h-4 w-4 text-coral-500" /> What Our Technician Checks
                        </p>
                        <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                whenToCall={service.whenToCall}
                whatToHaveReady={service.whatToHaveReady}
              />
            </Reveal>

            {/* City-Service Silo Links (Connect Parent Service to All 5 Nearby City Pages) */}
            <Reveal>
              <section className="rounded-2xl border border-forest-200 bg-forest-50/75 p-6 shadow-xs sm:p-8">
                <span className="inline-block rounded-full bg-forest-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
                  Nearby Ventura County Coverage
                </span>
                <h2 className="mt-3 font-heading text-xl font-extrabold text-forest-950 sm:text-2xl">
                  {service.name} Across 5 Nearby Cities
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Outside Oxnard? Select your city below for dedicated local {service.shortName.toLowerCase()}{" "}
                  diagnostics, neighborhood notes, and route details.
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {LOCATIONS.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}/${service.slug}`}
                      className="flex items-center justify-between rounded-xl border border-forest-200/80 bg-white px-4 py-3 text-sm font-bold text-forest-900 transition-all hover:border-coral-400 hover:text-coral-600 hover:shadow-xs"
                    >
                      <span className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 shrink-0 text-coral-500" />
                        <span>
                          {service.shortName} in {loc.city}
                        </span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* Brands Box */}
            <Reveal>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-heading text-xl font-extrabold text-forest-950">
                  {service.shortName} Brands We Service in Oxnard
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {service.brandsNote}
                </p>
              </div>
            </Reveal>

            {/* Service FAQs */}
            <Reveal>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-heading text-2xl font-extrabold text-forest-950">
                  {service.name} Frequently Asked Questions
                </h2>
                <div className="mt-5 divide-y divide-slate-200">
                  {service.faqs.map((faq) => (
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

          {/* Sticky Right Sidebar (Reference Layout) */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <DirectDispatchCard
              ribbon={`${service.shortName.toUpperCase()} DISPATCH`}
              badge="Oxnard & Ventura County"
              title={`Schedule ${service.shortName} Service`}
              subtitle={`Have your ${service.shortName.toLowerCase()} brand and model tag handy and tap below to speak straight with local dispatch.`}
            />
          </aside>
        </div>

        {/* Full-Width Related Directory & Pre-Footer CTA */}
        <div className="mt-14 space-y-12">
          <Reveal>
            <RelatedLinksBox
              title="Related Oxnard Services, Nearby Cities & Official Resource"
              internalLinks={service.internalLinks}
              externalLink={service.externalLink}
            />
          </Reveal>

          <Reveal>
            <CallCtaBanner
              heading={`Need ${service.name} in Oxnard Today?`}
              body={`Skip web forms and speak directly with local scheduling at ${SITE_CONFIG.phoneDisplay}. Have your model number sticker handy so we can check part compatibility before dispatching.`}
            />
          </Reveal>
        </div>
      </div>
    </>
  );
}
