import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight, Wrench, ExternalLink, CheckCircle2, MapPin } from "lucide-react";
import { SITE_CONFIG, IMAGES } from "@/lib/site-config";
import { SERVICES } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import {
  CallCtaBanner,
  CallerPrepGrid,
  RelatedLinksBox,
} from "@/components/ConversionBlocks";

export const metadata: Metadata = {
  title: "Appliance Repair Services in Oxnard, CA",
  description:
    "Explore all 9 residential appliance repair services in Oxnard, CA: refrigerator, washer, dryer, dishwasher, oven, stove/range, freezer, and cooktop. Call (805) 292-2849.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_CONFIG.domain}/services` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Breadcrumb Bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs font-semibold text-slate-500 sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-forest-700 hover:underline">
            Home
          </Link>
          <span className="mx-2 text-slate-300">&gt;</span>
          <span className="text-forest-900">Appliance Repair Services</span>
        </div>
      </div>

      {/* Dark Cypress Hero */}
      <section className="bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-coral-400/30 bg-coral-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-coral-300">
              9 Dedicated Residential Silos &bull; Oxnard, CA
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Complete Residential Appliance Repair Services in Oxnard, CA
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Starting from a clear 9-service silo structure, every major cooling, laundry, and
              cooking appliance has a dedicated diagnostic guide below. Call{" "}
              <strong className="text-white">{SITE_CONFIG.phoneDisplay}</strong> directly to confirm
              availability and skip slow online lead forms.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.phoneHref}
                className="cta-pulse inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-7 py-4 text-base font-extrabold text-white shadow-lg transition-all hover:from-coral-400 hover:to-coral-500"
              >
                <Phone className="h-5 w-5" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                href="/locations"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                View Service Areas
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <Image
                src={IMAGES.kitchenStainless}
                alt="Complete suite of modern kitchen appliances repaired in Oxnard"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* All 9 Service Silos (Reference Overlay Card Style) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
              9 Dedicated Repair Sub-Pages
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-forest-950">
              Select Your Appliance Category
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Each sub-page below outlines common failure symptoms, what our technician tests during
              an Oxnard service call, safety signs requiring immediate help, and what to check
              before dialing {SITE_CONFIG.phoneDisplay}.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.slug} delayMs={(idx % 3) * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-forest-500/50 hover:shadow-xl">
                <div className="relative h-48 w-full overflow-hidden bg-forest-950">
                  <Image
                    src={service.heroImage}
                    alt={service.heroImageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-coral-300">
                      Oxnard &amp; Ventura County
                    </span>
                    <h3 className="mt-0.5 font-heading text-xl font-extrabold text-white">
                      {service.name}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-sm leading-relaxed text-slate-600">{service.cardSummary}</p>
                    <p className="mt-4 text-xs font-extrabold uppercase tracking-wider text-forest-800">
                      Frequent Failures We Resolve:
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                      {service.symptoms.slice(0, 3).map((sym) => (
                        <li key={sym.title} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-coral-500" />
                          <span>{sym.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest-50 px-4 py-3 text-sm font-bold text-forest-700 transition-colors group-hover:bg-forest-700 group-hover:text-white"
                    >
                      Open {service.shortName} Guide
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Reference-style 5-Column City Hubs Strip */}
        <Reveal className="mt-16 rounded-2xl border border-forest-200 bg-forest-50/80 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-xl font-extrabold text-forest-950">
                All 9 Services Dispatched Across Oxnard &amp; 5 Nearby Markets
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Select your city below to review local ZIP codes and dispatch routing.
              </p>
            </div>
            <Link href="/locations" className="body-link text-sm whitespace-nowrap">
              View All Locations &rarr;
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="flex items-center justify-between rounded-xl border border-forest-200/80 bg-white px-4 py-3 text-sm font-bold text-forest-900 transition-all hover:border-coral-400 hover:text-coral-600 hover:shadow-sm"
              >
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-coral-500" />
                  {loc.city}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Editorial Diagnostics Methodology */}
      <section className="border-y border-slate-200/80 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-forest-700">
                <Wrench className="h-4 w-4 text-coral-500" /> Component-Level Diagnostics Over
                Parts-Swapping
              </div>
              <h2 className="font-heading text-3xl font-extrabold text-forest-950">
                How We Approach Kitchen &amp; Laundry Appliance Diagnostics Across Oxnard
              </h2>

              <p className="text-base leading-relaxed text-slate-700">
                Residential appliances have evolved rapidly over the past decade. Today&apos;s
                kitchens across Oxnard,{" "}
                <Link href="/locations/camarillo" className="body-link">
                  Camarillo
                </Link>
                , and{" "}
                <Link href="/locations/ventura" className="body-link">
                  Ventura
                </Link>{" "}
                mix straightforward mechanical components with variable-speed inverter compressors,
                optical water-turbidity sensors, silicon-carbide gas igniters, and multi-board touch
                controls. When one of these systems fails, guessing which part caused the symptom
                wastes money and leads to repeat breakdowns. Our service methodology starts with
                live meter testing—checking voltage supply, sensor resistance, amp draw, airflow
                velocity, and mechanical drainage before quoting any replacement component.
              </p>

              <p className="text-base leading-relaxed text-slate-700">
                We organize our residential coverage into three interconnected home systems so
                homeowners can find targeted information quickly:
              </p>

              <ul className="space-y-3 text-base leading-relaxed text-slate-700">
                <li>
                  <strong className="text-forest-950">Food Preservation &amp; Cooling:</strong>{" "}
                  Dedicated{" "}
                  <Link href="/services/refrigerator-repair" className="body-link">
                    refrigerator repair
                  </Link>{" "}
                  and{" "}
                  <Link href="/services/freezer-repair" className="body-link">
                    upright and chest freezer repair
                  </Link>{" "}
                  focusing on defrost circuits, evaporator fans, compressor relays, door gaskets,
                  and mineral-scaled ice maker valves.
                </li>
                <li>
                  <strong className="text-forest-950">Laundry Room Reliability:</strong> Coordinated{" "}
                  <Link href="/services/washer-repair" className="body-link">
                    washing machine repair
                  </Link>
                  ,{" "}
                  <Link href="/services/dryer-repair" className="body-link">
                    gas and electric dryer repair
                  </Link>
                  , and{" "}
                  <Link href="/services/washer-dryer-repair" className="body-link">
                    stacked washer &amp; dryer pair diagnostics
                  </Link>{" "}
                  addressing beach-sand drain clogs, unbalanced spin cycles, weak gas burner coils,
                  and overheated exhaust ducts.
                </li>
                <li>
                  <strong className="text-forest-950">Kitchen Cooking &amp; Cleanup:</strong> Careful{" "}
                  <Link href="/services/dishwasher-repair" className="body-link">
                    dishwasher repair
                  </Link>
                  ,{" "}
                  <Link href="/services/oven-repair" className="body-link">
                    built-in and freestanding oven repair
                  </Link>
                  ,{" "}
                  <Link href="/services/stove-range-repair" className="body-link">
                    stove &amp; range repair
                  </Link>
                  , and{" "}
                  <Link href="/services/cooktop-repair" className="body-link">
                    gas, radiant, and induction cooktop repair
                  </Link>{" "}
                  designed to protect custom cabinetry and stone countertops.
                </li>
              </ul>

              <p className="text-base leading-relaxed text-slate-700">
                Homeowner safety guides every repair decision we make. Whenever you notice recalled
                models, burning electrical odors, or recurring thermal shutdowns, checking official
                safety advisories—such as the{" "}
                <a
                  href="https://www.cpsc.gov/Safety-Education/Safety-Guides/Home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link-external"
                >
                  U.S. Consumer Product Safety Commission (CPSC) Home Safety Guides
                  <ExternalLink className="ml-1 inline h-3.5 w-3.5 align-text-top" />
                </a>
                —helps protect your family before power or gas is restored. And if an older appliance
                is approaching the end of its practical lifespan, our technicians provide honest
                repair-versus-replace guidance rather than pushing an uneconomical fix.
              </p>
            </Reveal>

            <Reveal delayMs={100} className="space-y-6 lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
                <Image
                  src={IMAGES.tools}
                  alt="Precision appliance testing meters and tools"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              <div className="rounded-2xl border border-forest-200 bg-forest-50/75 p-6">
                <h3 className="font-heading text-lg font-extrabold text-forest-950">
                  Why Phone-Only Dispatch Works Better for Repairs
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  Every appliance breakdown has small details a generic web form misses—like whether
                  a dryer is gas or 240V electric, whether a washer is stacked inside a narrow
                  hallway closet, or whether a fridge freezer is still cold while the fresh-food
                  drawer warms up. Talking directly at{" "}
                  <a href={SITE_CONFIG.phoneHref} className="body-link">
                    {SITE_CONFIG.phoneDisplay}
                  </a>{" "}
                  lets us capture those exact details in two minutes and arrive prepared.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Caller Prep + CTA + Related Links */}
      <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <CallerPrepGrid
            whenToCall={[
              "Cooling appliances warm above safe food temperatures (40°F fridge / 0°F freezer) or build heavy back-wall frost.",
              "Water leaks from a washer, dishwasher, or refrigerator supply valve onto flooring or cabinetry.",
              "Gas ovens or stoves emit a faint gas odor, delay ignition, or click endlessly after spills (call SoCalGas first for active gas smells).",
              "Dryers run scorching hot, smell like burning lint, shut off early, or tumble without heat.",
              "Built-in wall ovens or cooktops display persistent error codes or trip 240V breakers.",
            ]}
            whatToHaveReady={[
              "Exact appliance brand and model tag (take a quick phone photo of the rating sticker).",
              "Fuel/power type: natural gas, propane (LP), 120V plug-in, or 240V electric.",
              "Any blinking lights, digital fault codes, or unusual mechanical sounds.",
              "Access notes: stacked laundry closet, garage installation, or gated HOA entry.",
            ]}
          />
        </Reveal>

        <Reveal>
          <CallCtaBanner
            heading="Speak Directly With Local Oxnard Appliance Scheduling"
            body="Skip online forms and waiting games. Call (805) 292-2849 with your appliance brand and model number ready to check our next open Oxnard or Ventura County arrival window."
          />
        </Reveal>

        <Reveal>
          <RelatedLinksBox
            internalLinks={[
              {
                label: "Oxnard & 5 Nearby City Locations",
                href: "/locations",
                note: "See neighborhoods covered across Oxnard, Ventura, Camarillo & more.",
              },
              {
                label: "Port Hueneme Service Area",
                href: "/locations/port-hueneme",
                note: "Coastal dispatch minutes south of Oxnard.",
              },
              {
                label: "Repair or Replace Homeowner Guide",
                href: "/blog/repair-or-replace-major-home-appliances",
                note: "Smart criteria for deciding when to repair an older unit.",
              },
              {
                label: "10 Appliance Repair FAQs",
                href: "/faq",
                note: "Answers on diagnostic fees, parts, brands, and scheduling.",
              },
              {
                label: "Contact Us & Service Map",
                href: "/contact",
                note: "Direct phone dispatch hours and Oxnard map.",
              },
            ]}
            externalLink={{
              label: "CPSC Home & Appliance Safety Guides",
              href: "https://www.cpsc.gov/Safety-Education/Safety-Guides/Home",
              note: "Official U.S. Consumer Product Safety Commission safety checklists and recall alerts.",
            }}
          />
        </Reveal>
      </section>
    </>
  );
}
