import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  CheckCircle2,
  MapPin,
  Wrench,
  Clock,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
  ExternalLink,
  BookOpen,
  Sparkles,
  Award,
  Gauge,
  Truck,
  Flame,
  Star,
} from "lucide-react";
import { SITE_CONFIG, IMAGES } from "@/lib/site-config";
import { SERVICES } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
import { BLOG_POSTS } from "@/data/blog";
import { FAQS } from "@/data/faq";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  CallCtaBanner,
  CallerPrepGrid,
  DirectDispatchCard,
  RelatedLinksBox,
} from "@/components/ConversionBlocks";

export const metadata: Metadata = {
  title: "Appliance Repair in Oxnard, CA",
  description:
    "Dependable residential appliance repair in Oxnard, CA. Call (805) 292-2849 for refrigerator, washer, dryer, dishwasher, oven, stove, freezer, and cooktop repair.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Appliance Repair in Oxnard, CA",
    description:
      "Phone-only residential appliance repair across Oxnard and Ventura County. Call (805) 292-2849 for fast local diagnostics with no web forms.",
    url: SITE_CONFIG.domain,
    images: [{ url: IMAGES.heroKitchen }],
  },
};

const WHY_CHOOSE_ITEMS = [
  {
    icon: Phone,
    color: "bg-coral-500",
    title: "Direct Phone-Only Dispatch",
    desc: "Skip anonymous web forms and email queues. Speaking directly at (805) 292-2849 lets us triage your symptom and confirm route availability immediately.",
  },
  {
    icon: Gauge,
    color: "bg-forest-500",
    title: "Meter-Verified Diagnostics",
    desc: "We test thermistors, amp draws, gas valves, inlet solenoids, and drainage with calibrated meters—never guessing or swapping parts by trial and error.",
  },
  {
    icon: ShieldCheck,
    color: "bg-emerald-500",
    title: "Upfront, Transparent Quotes",
    desc: "You hear our diagnostic visit fee on the phone before booking, and receive a clear total repair quote covering parts and labor before any repair begins.",
  },
  {
    icon: Truck,
    color: "bg-coral-500",
    title: "Stocked Local Ventura Vans",
    desc: "Common wear items—gas bake igniters, thermal fuses, belts, rollers, drain pumps, and start relays—ride on our local trucks for faster completion.",
  },
  {
    icon: Wrench,
    color: "bg-forest-500",
    title: "Built-In & Coastal Specialists",
    desc: "Experienced with Channel Islands Harbor salt-air corrosion, Oxnard hard-water valve scaling, stacked condo closets, and built-in stone-counter suites.",
  },
  {
    icon: Award,
    color: "bg-emerald-500",
    title: "Honest Repair-vs-Replace Advice",
    desc: "If an aging appliance has a corroded sealed system or discontinued control board, we tell you plainly rather than pushing an uneconomical repair.",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Call for Service",
    desc: "Dial (805) 292-2849 with your brand, model number sticker, and symptom—no online form needed.",
  },
  {
    num: "02",
    title: "Prompt Route Window",
    desc: "We confirm our next Oxnard or Ventura County arrival window and call ahead before pulling up.",
  },
  {
    num: "03",
    title: "Thorough Diagnosis",
    desc: "Our technician tests electrical, airflow, gas, or water circuits and presents an upfront total quote.",
  },
  {
    num: "04",
    title: "Clean Repair & Test",
    desc: "We install OEM-grade parts, verify full cycle performance, and leave your kitchen or laundry spotless.",
  },
];

const REPAIR_VS_REPLACE_ROWS = [
  {
    type: "Refrigerator & Freezer",
    lifespan: "10–14 Years",
    repair: "Evaporator fans, defrost heaters, start relays, door gaskets, ice maker valves, or dampers.",
    replace: "Internal cabinet refrigerant leak or major compressor failure on a 12+ year budget unit.",
  },
  {
    type: "Washing Machine",
    lifespan: "8–12 Years",
    repair: "Drain pumps, lid/door locks, water inlet valves, suspension rods, belts, and sensor switches.",
    replace: "Seized outer tub spider/bearings or corroded frame on an older top-load or front-load washer.",
  },
  {
    type: "Clothes Dryer (Gas/Electric)",
    lifespan: "10–14 Years",
    repair: "Gas valve coils, igniters, heating elements, thermal fuses, drum rollers, belts, and pulleys.",
    replace: "Severely rusted drum or multiple simultaneous motor and electronic control board failures.",
  },
  {
    type: "Dishwasher",
    lifespan: "8–11 Years",
    repair: "Drain pumps, water inlet valves, circulation motors, heating elements, door latches, and seals.",
    replace: "Cracked plastic tub, rusted rack frames, or obsolete main control boards on 10+ year units.",
  },
  {
    type: "Oven, Range & Cooktop",
    lifespan: "13–17 Years",
    repair: "Gas bake igniters, spark switches, electric bake elements, RTD sensors, thermal cut-offs, fans.",
    replace: "Shattered discontinued ceramic glass deck or severe cabinet corrosion; built-ins usually favor repair.",
  },
];

export default function HomePage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.domain,
    telephone: "+1-805-292-2849",
    image: IMAGES.heroKitchen,
    areaServed: [
      { "@type": "City", name: "Oxnard, CA" },
      { "@type": "City", name: "Ventura, CA" },
      { "@type": "City", name: "Camarillo, CA" },
      { "@type": "City", name: "Port Hueneme, CA" },
      { "@type": "City", name: "Santa Paula, CA" },
      { "@type": "City", name: "Thousand Oaks, CA" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Oxnard",
      addressRegion: "CA",
      postalCode: "93030",
      addressCountry: "US",
    },
    hasMap: SITE_CONFIG.mapShareUrl,
    openingHours: ["Mo-Fr 07:30-19:00", "Sa 08:00-17:00", "Su 09:00-15:00"],
  };

  return (
    <>
      <JsonLd data={localBusinessSchema} />

      {/* 1. HERO SECTION — Visible Kitchen Technician Background Photo + Cypress Emerald Scrim */}
      <section className="relative overflow-hidden bg-forest-950 pb-20 pt-12 text-white lg:pb-28 lg:pt-16">
        {/* Clearly Visible Full-Bleed Hero Background Photo */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-technician-kitchen.jpg"
            alt="Appliance Repair Oxnard technician smiling inside a residential kitchen with stainless steel appliances"
            fill
            priority
            className="object-cover object-[center_20%]"
            sizes="100vw"
          />
          {/* Balanced translucent cypress scrim: keeps technician & kitchen clearly visible while preserving crisp text contrast */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-forest-950/82 via-forest-950/48 to-forest-950/55"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-transparent to-forest-950/35"
            aria-hidden="true"
          />
        </div>
        <div
          className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-coral-500/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-coral-400/40 bg-forest-950/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-coral-300 backdrop-blur-sm">
              <Star className="h-3.5 w-3.5 fill-coral-400 text-coral-400" />
              Oxnard &amp; Ventura County&apos;s Dedicated Local Appliance Specialists
            </div>

            <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-md sm:text-5xl lg:text-6xl">
              Appliance Repair in{" "}
              <span className="bg-gradient-to-r from-forest-300 via-coral-300 to-coral-400 bg-clip-text text-transparent">
                Oxnard, CA
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-100 drop-shadow-sm sm:text-lg">
              When a refrigerator stops cooling, a washer leaves standing water on the laundry floor,
              or a gas oven fails before dinner, you need clear answers—not an online lead form that
              disappears into an inbox. Call{" "}
              <strong className="text-white">Appliance Repair Oxnard</strong> directly for methodical
              in-home diagnostics across Oxnard and five neighboring Ventura County cities.
            </p>

            {/* 3-Item Trust Badge Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-forest-950/65 px-3.5 py-3 backdrop-blur-sm">
                <Phone className="h-4 w-4 shrink-0 text-coral-400" />
                <span className="text-xs font-bold text-white">Phone-Only Dispatch</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-forest-950/65 px-3.5 py-3 backdrop-blur-sm">
                <ShieldCheck className="h-4 w-4 shrink-0 text-forest-400" />
                <span className="text-xs font-bold text-white">Upfront Quotes</span>
              </div>
              <div className="col-span-2 flex items-center gap-2.5 rounded-xl border border-white/20 bg-forest-950/65 px-3.5 py-3 backdrop-blur-sm sm:col-span-1">
                <Clock className="h-4 w-4 shrink-0 text-coral-300" />
                <span className="text-xs font-bold text-white">7-Day Scheduling</span>
              </div>
            </div>

            {/* Dual CTA Row */}
            <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
              <a
                href={SITE_CONFIG.phoneHref}
                className="cta-pulse inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-8 py-4 text-base font-extrabold text-white shadow-xl shadow-coral-600/30 transition-all hover:-translate-y-0.5 hover:from-coral-400 hover:to-coral-500 sm:text-lg"
              >
                <Phone className="h-5 w-5" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/20 sm:text-base"
              >
                Dispatch Hours &amp; Map
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="text-xs italic text-slate-300">
              * Clear diagnostic fee disclosed upfront on the phone before booking. Zero online
              forms—speak directly with local Oxnard scheduling.
            </p>
          </div>

          {/* Right Column: Reference-Style Direct Dispatch Card (Phone-Only) */}
          <div className="lg:col-span-5">
            <DirectDispatchCard />
          </div>
        </div>
      </section>

      {/* 2. BRAND TRUST STRIP */}
      <section className="border-y border-slate-200 bg-sage-strip py-6">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">
            Residential Diagnostics for Major &amp; Built-In Kitchen &amp; Laundry Brands
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
            {SITE_CONFIG.brands.map((brand) => (
              <span
                key={brand}
                className="font-heading text-sm font-bold text-forest-950/80 transition-colors hover:text-coral-600 sm:text-base"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER (Matching Reference Vertical Rhythm) */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* 3. INTRO EDITORIAL OVERVIEW */}
        <Reveal>
          <section className="mx-auto max-w-4xl space-y-5 text-center sm:text-left">
            <div className="flex justify-center sm:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
                Oxnard Coastal &amp; Inland Household Care
              </span>
            </div>
            <h2 className="font-heading text-3xl font-extrabold text-forest-950 sm:text-4xl">
              Why Local Oxnard Diagnostics Beat Generic National Call Centers
            </h2>
            <p className="text-base leading-relaxed text-slate-700">
              Appliances in Oxnard do not age the same way appliances age in dry inland suburbs.
              Across coastal neighborhoods like Channel Islands Harbor, Oxnard Shores, Silver
              Strand, and Hollywood Beach, salty marine moisture drifts through kitchen windows and
              garage doors virtually every week of the year. That damp coastal air clings to dust on
              refrigerator condenser coils, accelerates corrosion on exposed freezer relays, and
              forces refrigerator defrost heaters to cycle harder whenever magnetic door gaskets
              stiffen. Move a few miles east into RiverPark, Rose Park, Fremont North, Southwinds,
              or El Rio, and mineral-heavy Ventura County water steadily scales up dishwasher
              heating elements, clogs spray-arm jets, and restricts washing machine inlet screens.
            </p>
            <p className="text-base leading-relaxed text-slate-700">
              Whether you need urgent{" "}
              <Link href="/services/refrigerator-repair" className="body-link">
                refrigerator repair in Oxnard
              </Link>{" "}
              to protect groceries, methodical{" "}
              <Link href="/services/washer-repair" className="body-link">
                washing machine troubleshooting
              </Link>{" "}
              for a locked tub full of water, or safe{" "}
              <Link href="/services/dryer-repair" className="body-link">
                gas and electric dryer service
              </Link>{" "}
              when towels take two cycles, calling{" "}
              <a href={SITE_CONFIG.phoneHref} className="body-link">
                {SITE_CONFIG.phoneDisplay}
              </a>{" "}
              connects you straight to local technicians who understand Oxnard housing layouts. As
              the{" "}
              <a
                href="https://www.energystar.gov/saveathome"
                target="_blank"
                rel="noopener noreferrer"
                className="body-link-external"
              >
                U.S. EPA ENERGY STAR Save at Home guide
                <ExternalLink className="ml-1 inline h-3.5 w-3.5 align-text-top" />
              </a>{" "}
              notes, major kitchen and laundry appliances account for a substantial portion of
              household utility costs—meaning timely component repair protects both your equipment
              and monthly energy bills.
            </p>
          </section>
        </Reveal>

        {/* 4. SERVICES SILO GRID (Reference Card Anatomy: Image Overlay + 3 Bullets + Full-Width Button) */}
        <section className="mt-16">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
              Dedicated Repair Silo Structure
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-forest-950 sm:text-4xl">
              9 Core Appliance Repair Services in Oxnard
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Select your kitchen or laundry appliance below to see symptoms, safety checkpoints,
              and what to have ready before calling {SITE_CONFIG.phoneDisplay}.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delayMs={(idx % 3) * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-forest-500/50 hover:shadow-xl">
                  {/* Top Image with Bottom Gradient Overlay */}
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
                        Oxnard Local Service
                      </span>
                      <h3 className="mt-0.5 font-heading text-xl font-extrabold text-white">
                        {service.name}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {service.cardSummary}
                      </p>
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
                        Explore {service.name}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 5. DARK "WHY CHOOSE US" SHOWCASE (6 Translucent Glass Cards) */}
        <Reveal className="mt-20">
          <section className="rounded-3xl bg-gradient-to-br from-forest-900 to-forest-950 p-8 text-white shadow-2xl sm:p-12">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-block rounded-full border border-coral-400/30 bg-coral-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-coral-300">
                The Oxnard Diagnostic Standard
              </span>
              <h2 className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl">
                Why Oxnard &amp; Ventura County Homeowners Choose Our Team
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                No vague coupon teasers, no third-party lead brokers—just accurate local testing,
                clear communication, and respect for your kitchen and laundry room.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs transition-colors hover:border-coral-400/30 hover:bg-white/10"
                  >
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${item.color} text-white shadow-md`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-extrabold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>
        </Reveal>

        {/* 6. 4-STEP SEAMLESS PROCESS */}
        <section className="mt-20">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
              Seamless Phone-Only Process
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-forest-950 sm:text-4xl">
              From First Phone Call to Working Appliance in 4 Steps
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Fast, transparent residential service across Oxnard ZIPs 93030–93036 and five nearby
              Ventura County markets.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.num} delayMs={idx * 70}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-forest-400 hover:shadow-md">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-forest-700 to-forest-900 font-heading text-sm font-extrabold text-coral-300">
                    {step.num}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-extrabold text-forest-950">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 7. LOCAL COMMUNITY HUBS — 5 Stacked Horizontal City Cards (Reference Anatomy) */}
        <section className="mt-20 border-t border-slate-200 pt-14">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
              Local Ventura County Community Hubs
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-forest-950 sm:text-4xl">
              Centered in Oxnard — Serving 5 Nearby Ventura County Markets
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Alongside daily routes across Channel Islands Harbor, Oxnard Shores, Silver Strand,
              RiverPark, Rose Park, Fremont North, and Southwinds, our technicians dispatch directly
              into these five neighboring cities. Visit our{" "}
              <Link href="/locations" className="body-link">
                full Oxnard &amp; Ventura County Locations Hub
              </Link>{" "}
              for complete street and ZIP details.
            </p>
          </Reveal>

          <div className="mt-10 space-y-6">
            {LOCATIONS.map((loc, idx) => (
              <Reveal key={loc.slug} delayMs={idx * 50}>
                <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-forest-400/60 hover:shadow-lg sm:p-7">
                  <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
                    {/* Left Photo with Corner Hub Badge */}
                    <div className="relative h-56 w-full overflow-hidden rounded-2xl bg-forest-950 lg:col-span-4 lg:h-60">
                      <Image
                        src={loc.heroImage}
                        alt={loc.heroImageAlt}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-forest-950/90 px-3 py-1 text-[11px] font-extrabold text-coral-300 backdrop-blur-xs">
                        ZIPs: {loc.zipCodes.join(", ")}
                      </span>
                    </div>

                    {/* Right Narrative + Neighborhood Chips + Dual Inline Action Links */}
                    <div className="space-y-3 lg:col-span-8">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-forest-600">
                        Ventura County Service Territory
                      </span>
                      <h3 className="font-heading text-2xl font-extrabold text-forest-950">
                        <Link href={`/locations/${loc.slug}`} className="body-link">
                          Appliance Repair in {loc.city}, {loc.state}
                        </Link>
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                        {loc.heroSubheadline} ({loc.distanceFromOxnard}.)
                      </p>

                      <div className="pt-1">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                          Neighborhoods Regularly Visited:
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {loc.neighborhoods.map((hood) => (
                            <span
                              key={hood}
                              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                            >
                              {hood}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 text-sm">
                        <Link href={`/locations/${loc.slug}`} className="body-link">
                          View full {loc.city}, {loc.state} Hub &rarr;
                        </Link>
                        <span className="hidden text-slate-300 sm:inline">|</span>
                        <a href={SITE_CONFIG.phoneHref} className="body-link">
                          Call {loc.city} Dispatch: {SITE_CONFIG.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 8. CARE TIPS CALLOUT (Soft Sage-Tinted Advice Card + 2 White Sub-Cards) */}
        <Reveal className="mt-20">
          <section className="rounded-3xl border border-forest-200 bg-forest-50/80 p-7 sm:p-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
              <Sparkles className="h-3.5 w-3.5 text-coral-500" /> Expert Technician Advice
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-forest-950 sm:text-4xl">
              Appliance Care Tips From Our Oxnard Technicians
            </h2>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-700 sm:text-base">
              Many sudden kitchen and laundry breakdowns across Oxnard can be delayed or avoided
              completely through two quick seasonal habits. Vacuuming coastal dust from underneath
              your refrigerator relieves strain on inverter compressors, while keeping dryer exhaust
              ducts clear and descaling hard-water mineral rings inside your{" "}
              <Link href="/services/dishwasher-repair" className="body-link">
                dishwasher
              </Link>{" "}
              keeps wash pumps and thermal cut-offs healthy year-round. Read deeper guides anytime
              in our{" "}
              <Link href="/blog" className="body-link">
                Oxnard Appliance Care Blog
              </Link>
              .
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-forest-200/80 bg-white p-6 shadow-xs">
                <h3 className="font-heading text-lg font-extrabold text-forest-950">
                  Spring Coil &amp; Door Gasket Check
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Before warmer Ventura County afternoons arrive, vacuum underside refrigerator and
                  garage freezer coils, wipe magnetic gaskets with mild soap, and verify a tight
                  door seal so humid marine air does not ice over evaporator fins.
                </p>
              </div>
              <div className="rounded-2xl border border-forest-200/80 bg-white p-6 shadow-xs">
                <h3 className="font-heading text-lg font-extrabold text-forest-950">
                  Fall Dryer Vent &amp; Hard-Water Descaling
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Confirm strong airflow at your exterior dryer louver flap, scrub waxy fabric
                  softener residue off the lint mesh, rinse manual dishwasher sump filters, and run
                  a monthly citric-acid descaler to protect local inlet valves.
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 9. REPAIR OR REPLACE COMPARISON TABLE (Reference 4-Column Table) */}
        <Reveal className="mt-20">
          <section>
            <div className="max-w-3xl">
              <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
                Honest Homeowner Benchmarks
              </span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-forest-950 sm:text-4xl">
                Repair or Replace? Major Home Appliance Lifespan Guide
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Before spending thousands replacing a built-in wall oven, counter-depth fridge, or
                front-load washer, compare typical residential lifespans against common component
                repairs—or read our full{" "}
                <Link href="/blog/repair-or-replace-major-home-appliances" className="body-link">
                  Oxnard Repair vs. Replace Guide
                </Link>
                .
              </p>
            </div>

            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-forest-900 text-xs uppercase tracking-wider text-white">
                    <tr>
                      <th className="px-5 py-4 font-extrabold">Appliance Type</th>
                      <th className="px-5 py-4 font-extrabold">Average Lifespan</th>
                      <th className="px-5 py-4 font-extrabold">When to Repair</th>
                      <th className="px-5 py-4 font-extrabold">When to Replace</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {REPAIR_VS_REPLACE_ROWS.map((row) => (
                      <tr key={row.type} className="transition-colors hover:bg-forest-50/50">
                        <td className="px-5 py-4 font-heading font-bold text-forest-950">
                          {row.type}
                        </td>
                        <td className="px-5 py-4 font-semibold text-forest-700 whitespace-nowrap">
                          {row.lifespan}
                        </td>
                        <td className="px-5 py-4 leading-relaxed">{row.repair}</td>
                        <td className="px-5 py-4 leading-relaxed text-slate-600">{row.replace}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 10. SAFETY CALLOUT (Terracotta-Blush Warning Box) */}
        <Reveal className="mt-16">
          <section className="rounded-3xl border border-coral-200 bg-coral-50/85 p-6 sm:p-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-coral-500 text-white shadow-md">
                <Flame className="h-6 w-6" />
              </span>
              <div>
                <h2 className="font-heading text-xl font-extrabold text-forest-950 sm:text-2xl">
                  Safety Comes First: When to Stop Using an Appliance Immediately
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-800 sm:text-base">
                  If you ever smell natural gas (sulfur or rotten-egg odor) near a{" "}
                  <Link href="/services/stove-range-repair" className="body-link">
                    gas stove or range
                  </Link>
                  ,{" "}
                  <Link href="/services/oven-repair" className="body-link">
                    oven
                  </Link>
                  , or gas clothes dryer, do not flip light switches or attempt repairs—step outside
                  and notify SoCalGas right away. Likewise, if an electric appliance produces sparks,
                  scorching plastic smells, or repeatedly trips a circuit breaker, or if water leaks
                  near electrical outlets, shut off the breaker or local water valve first and call{" "}
                  <a href={SITE_CONFIG.phoneHref} className="body-link">
                    {SITE_CONFIG.phoneDisplay}
                  </a>{" "}
                  for professional diagnostics.
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 11. PREPARING FOR YOUR TECHNICIAN'S VISIT (Caller Prep Grid) */}
        <section className="mt-16">
          <Reveal>
            <div className="mb-7 max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
                <ShieldAlert className="h-3.5 w-3.5 text-coral-500" /> Fast 60-Second Call Prep
              </span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-forest-950 sm:text-3xl">
                Preparing for Your Phone Call &amp; Technician&apos;s Visit
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Because we run a fast, phone-only schedule, checking the details below before
                dialing helps us verify model compatibility and protect your floors from minute one.
              </p>
            </div>
            <CallerPrepGrid
              whenToCall={[
                "Refrigerator fresh-food temperatures climb above 42°F or upright freezer packages turn soft.",
                "Water actively leaks from a washing machine, dishwasher, or fridge line onto flooring.",
                "A clothes dryer produces scorching odors, overheats the closet, tumbles cold, or takes two cycles.",
                "A gas range clicks relentlessly or an oven takes over 25 minutes to reach 350°F.",
                "Any major appliance trips a circuit breaker repeatedly, sparks, or locks shut with water inside.",
              ]}
              whatToHaveReady={[
                "Exact brand and model number sticker (inside the fridge wall, door frame, or under the cooktop).",
                "Whether a cooking or drying unit runs on natural gas, propane (LP), or 240-volt electric.",
                "Any flashing alphanumeric error codes and how long the issue has been occurring.",
                "Installation access: stacked hallway closet, upstairs laundry room, garage, or built-in cabinetry.",
                "Your Oxnard or Ventura County address, preferred window, and any HOA gate or parking notes.",
              ]}
            />
          </Reveal>
        </section>

        {/* 12. HOME FAQ ACCORDION (Top 6 Questions + Full 10-FAQ Link) */}
        <section className="mt-20 border-t border-slate-200 pt-14">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
              Oxnard Appliance Repair FAQs
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-forest-950 sm:text-4xl">
              Common Questions Before You Call
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Straightforward answers on phone scheduling, estimates, parts, and local coverage.
            </p>
          </Reveal>

          <div className="mx-auto mt-9 max-w-4xl">
            <FaqAccordion items={FAQS.slice(0, 6)} />
            <div className="mt-6 text-center">
              <Link href="/faq" className="body-link text-sm">
                Read All 10 Frequently Asked Questions &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* 13. FEATURED OXNARD BLOG GUIDES */}
        <section className="mt-20">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-forest-700">
                <BookOpen className="h-3.5 w-3.5 text-coral-500" /> Local Homeowner Journal
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-forest-950 sm:text-3xl">
                Oxnard Appliance Maintenance &amp; Safety Articles
              </h2>
            </div>
            <Link href="/blog" className="body-link text-sm whitespace-nowrap">
              View All Blog Articles &rarr;
            </Link>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BLOG_POSTS.map((post, idx) => (
              <Reveal key={post.slug} delayMs={idx * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-forest-400 hover:shadow-lg">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={post.heroImage}
                      alt={post.heroImageAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                      {post.category} &bull; {post.readTime}
                    </span>
                    <h3 className="mt-2 font-heading text-base font-extrabold leading-snug text-forest-950">
                      {post.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 border-t border-slate-100 pt-3">
                      <Link href={`/blog/${post.slug}`} className="body-link text-xs">
                        Read Full Article &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 14. DIRECTORY & SILOS BOX */}
        <Reveal className="mt-16">
          <RelatedLinksBox
            title="Oxnard Appliance Repair Directory & Official Safety Authorities"
            internalLinks={[
              {
                label: "Refrigerator Repair in Oxnard",
                href: "/services/refrigerator-repair",
                note: "Warm fridge compartments, water leaks, ice makers, and defrost failures.",
              },
              {
                label: "Washer & Dryer Repair Hub",
                href: "/services/washer-dryer-repair",
                note: "Stacked closets, front-load leaks, no-heat dryers, and drain pumps.",
              },
              {
                label: "Oxnard & 5 Nearby City Locations",
                href: "/locations",
                note: "Explore Oxnard, Ventura, Camarillo, Port Hueneme, Santa Paula & Thousand Oaks.",
              },
              {
                label: "10 Appliance Repair FAQs",
                href: "/faq",
                note: "Clear answers on estimates, model tags, brands, and scheduling.",
              },
              {
                label: "Contact & Oxnard Service Map",
                href: "/contact",
                note: "Direct phone dispatch at (805) 292-2849 with hours and map.",
              },
            ]}
            externalLink={{
              label: "U.S. EPA ENERGY STAR Save at Home",
              href: "https://www.energystar.gov/saveathome",
              note: "Official federal energy-efficiency tips for residential refrigerators, washers, dryers, and dishwashers.",
            }}
          />
        </Reveal>

        {/* 15. PRE-FOOTER CTA BANNER */}
        <Reveal className="mt-16">
          <CallCtaBanner />
        </Reveal>
      </div>
    </>
  );
}
