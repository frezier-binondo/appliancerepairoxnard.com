import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Clock,
  MapPin,
  ExternalLink,
  ClipboardCheck,
  ShieldCheck,
  Navigation,
  Flame,
} from "lucide-react";
import { SITE_CONFIG, IMAGES } from "@/lib/site-config";
import { LOCATIONS } from "@/data/locations";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import {
  CallerPrepGrid,
  DirectDispatchCard,
  RelatedLinksBox,
} from "@/components/ConversionBlocks";

export const metadata: Metadata = {
  title: "Contact Appliance Repair Oxnard | Call (805) 292-2849 | Oxnard, CA",
  description:
    "Phone-only residential appliance repair scheduling in Oxnard, CA and Ventura County. Call (805) 292-2849 directly—no lead forms. View hours, service map, and caller checklist.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Appliance Repair Oxnard",
    url: `${SITE_CONFIG.domain}/contact`,
    mainEntity: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.name,
      telephone: "+1-805-292-2849",
      areaServed: "Oxnard & Ventura County, CA",
      hasMap: SITE_CONFIG.mapShareUrl,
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
        name: "Contact",
        item: `${SITE_CONFIG.domain}/contact`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[contactSchema, breadcrumbSchema]} />

      {/* Breadcrumb Bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs font-semibold text-slate-500 sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-forest-700 hover:underline">
            Home
          </Link>
          <span className="mx-2 text-slate-300">&gt;</span>
          <span className="text-forest-900">Contact Us</span>
        </div>
      </div>

      {/* Dark Cypress Contact Hero */}
      <section className="bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-coral-400/35 bg-coral-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-coral-300">
              Phone-Only Scheduling &bull; Zero Lead Forms
            </span>

            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Call Appliance Repair Oxnard Directly
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              We do not use web contact forms or slow email queues. Calling{" "}
              <strong className="text-white">{SITE_CONFIG.phoneDisplay}</strong> directly is the
              fastest way to describe your appliance symptom, confirm part availability for your
              model, and secure an arrival window across Oxnard and Ventura County.
            </p>
          </div>
        </div>
      </section>

      {/* Reference-Style Contact Split: lg:col-span-7 Info + Map & lg:col-span-5 Direct Dispatch Card */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Column (7 cols): Operating Hours, What Happens When You Call, Safety Warning, Map */}
          <div className="space-y-8 lg:col-span-7">
            {/* Operating Hours Grid */}
            <Reveal>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex items-center gap-2.5 text-forest-700">
                  <Clock className="h-5 w-5 text-coral-500" />
                  <h2 className="font-heading text-xl font-extrabold text-forest-950">
                    Phone Dispatch Hours &amp; Response Expectations
                  </h2>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {SITE_CONFIG.hours.map((row) => (
                    <div
                      key={row.days}
                      className="rounded-2xl border border-forest-200/70 bg-forest-50/60 p-4"
                    >
                      <p className="text-xs font-extrabold uppercase tracking-wider text-forest-700">
                        {row.days}
                      </p>
                      <p className="mt-1.5 text-sm font-bold text-forest-950">{row.time}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  If our phone line is briefly assisting another Oxnard homeowner, leave your name,
                  city, appliance type, and callback number—we return voicemails promptly during
                  operating hours.
                </p>
              </div>
            </Reveal>

            {/* 4-Step Phone Call Flow */}
            <Reveal>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex items-center gap-2.5 text-forest-700">
                  <ClipboardCheck className="h-5 w-5 text-coral-500" />
                  <h2 className="font-heading text-xl font-extrabold text-forest-950">
                    What Happens When You Call{" "}
                    <span className="whitespace-nowrap">{SITE_CONFIG.phoneDisplay}</span>
                  </h2>
                </div>
                <ol className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                  <li>
                    <strong className="text-forest-950">1. Quick Problem Check:</strong> Tell us
                    what appliance failed—whether you need{" "}
                    <Link href="/services/refrigerator-repair" className="body-link">
                      refrigerator cooling diagnostics
                    </Link>
                    ,{" "}
                    <Link href="/services/washer-repair" className="body-link">
                      washer drain repair
                    </Link>
                    , or{" "}
                    <Link href="/services/oven-repair" className="body-link">
                      oven heating service
                    </Link>
                    .
                  </li>
                  <li>
                    <strong className="text-forest-950">2. Model Verification:</strong> Share the
                    brand and model tag so we check common wear parts ahead of arrival.
                  </li>
                  <li>
                    <strong className="text-forest-950">
                      3. Clear Diagnostic Fee &amp; Window:
                    </strong>{" "}
                    We state our diagnostic fee clearly upfront and confirm your arrival window
                    before booking.
                  </li>
                  <li>
                    <strong className="text-forest-950">4. Pre-Arrival Courtesy Call:</strong> Your
                    technician calls before pulling up to your home in Oxnard or nearby Ventura
                    County.
                  </li>
                </ol>
              </div>
            </Reveal>

            {/* Approved Service Boundaries */}
            <Reveal>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex items-center gap-2.5 text-forest-700">
                  <ShieldCheck className="h-5 w-5 text-coral-500" />
                  <h2 className="font-heading text-xl font-extrabold text-forest-950">
                    Approved Service Boundaries
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  We serve every residential ZIP code in Oxnard (93030, 93033, 93035, 93036) plus
                  five surrounding Ventura County cities:
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {LOCATIONS.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="body-link rounded-lg bg-forest-50 px-3 py-1 text-xs"
                    >
                      {loc.city} ({loc.zipCodes[0]})
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Emergency Safety Notice */}
            <Reveal>
              <div className="rounded-2xl border border-coral-200 bg-coral-50/85 p-6">
                <div className="flex items-start gap-3">
                  <Flame className="mt-0.5 h-5 w-5 shrink-0 text-coral-600" />
                  <p className="text-sm leading-relaxed text-slate-800">
                    <strong className="text-forest-950">Gas or Electrical Emergency:</strong> If you
                    smell natural gas, leave the building immediately without flipping switches and
                    notify SoCalGas. For active electrical arcing or flooding, shut off the breaker
                    or water valve before calling us for repair.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Large Interactive Google Map */}
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-6 sm:flex-row sm:items-center">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-700">
                      <MapPin className="h-4 w-4 text-coral-500" /> Local Oxnard Service Map
                    </span>
                    <h2 className="mt-1 font-heading text-2xl font-extrabold text-forest-950">
                      Oxnard &amp; Ventura County Coverage
                    </h2>
                  </div>
                  <a
                    href={SITE_CONFIG.mapShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="body-link-external text-sm whitespace-nowrap"
                  >
                    Open in Google Maps <ExternalLink className="ml-1 inline h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="bg-slate-100">
                  <iframe
                    title="Appliance Repair Oxnard Google Map"
                    src={SITE_CONFIG.mapEmbedUrl}
                    width="100%"
                    height="400"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block w-full border-0"
                  />
                </div>

                <div className="flex flex-col justify-between gap-3 bg-forest-50/60 p-5 text-sm sm:flex-row sm:items-center">
                  <p className="text-slate-600">
                    Mobile in-home residential service dispatched from Oxnard, CA (no walk-in parts
                    counter).
                  </p>
                  <a
                    href={SITE_CONFIG.mapShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-forest-700 hover:underline whitespace-nowrap"
                  >
                    <Navigation className="h-4 w-4 text-coral-500" />
                    Google Maps Link
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column (5 cols): Sticky Phone-Only Dispatch Card + Kitchen Photo */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
            <DirectDispatchCard
              ribbon="PHONE-ONLY SCHEDULING"
              badge="Direct Oxnard Dispatch"
              title="Tap To Call Local Scheduling"
              subtitle="Zero lead forms or automated queues. Call directly to confirm today's Oxnard or Ventura County arrival window."
            />

            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <Image
                src={IMAGES.heroKitchen}
                alt="Modern residential Oxnard kitchen supported by Appliance Repair Oxnard"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </aside>
        </div>

        {/* Caller Prep & Related Links */}
        <div className="mt-14 space-y-12">
          <Reveal>
            <CallerPrepGrid
              whenToCall={[
                "Your refrigerator or freezer is warming above safe food-storage temperatures.",
                "A washer, dishwasher, or fridge line is leaking water onto kitchen or laundry flooring.",
                "A gas stove or oven fails to light smoothly or clicks continuously (call SoCalGas first if you smell raw gas).",
                "A clothes dryer runs cold, overheats the closet, or requires multiple cycles.",
              ]}
              whatToHaveReady={[
                "Brand and exact model number sticker (snap a quick photo with your phone).",
                "Whether the appliance is natural gas, propane, or electric (120V/240V).",
                "Any error codes displayed and whether the unit is built-in or stacked.",
                "Your Oxnard or Ventura County address, gate code, and preferred arrival window.",
              ]}
            />
          </Reveal>

          <Reveal>
            <RelatedLinksBox
              internalLinks={[
                {
                  label: "All 9 Oxnard Repair Services",
                  href: "/services",
                  note: "Review symptoms and diagnostics for kitchen & laundry appliances.",
                },
                {
                  label: "Oxnard & 5 Nearby Locations",
                  href: "/locations",
                  note: "Verify neighborhood coverage across Ventura County.",
                },
                {
                  label: "Dryer Repair in Oxnard",
                  href: "/services/dryer-repair",
                  note: "Gas & electric dryer heating, noise, and vent safety checks.",
                },
                {
                  label: "10 Appliance Repair FAQs",
                  href: "/faq",
                  note: "Answers on diagnostic fees, parts, brands, and scheduling.",
                },
                {
                  label: "Oxnard Homeowner Care Blog",
                  href: "/blog",
                  note: "Coastal care, hard water, and repair-vs-replace guides.",
                },
              ]}
              externalLink={{
                label: "Oxnard Coverage Map on Google Maps",
                href: SITE_CONFIG.mapShareUrl,
                note: "Open our official Oxnard, CA service area pin directly in Google Maps.",
              }}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
