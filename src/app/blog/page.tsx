import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, BookOpen, Calendar, Clock, ExternalLink, ArrowRight } from "lucide-react";
import { SITE_CONFIG, IMAGES } from "@/lib/site-config";
import { BLOG_POSTS } from "@/data/blog";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import {
  CallCtaBanner,
  CallerPrepGrid,
  RelatedLinksBox,
} from "@/components/ConversionBlocks";

export const metadata: Metadata = {
  title: "Appliance Repair Blog & Oxnard Homeowner Tips | Appliance Repair Oxnard",
  description:
    "Practical appliance maintenance, coastal care, hard water, and dryer safety articles written for Oxnard and Ventura County homeowners. Call (805) 292-2849 for repair.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_CONFIG.domain}/blog` },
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
          <span className="text-forest-900">Blog &amp; Guides</span>
        </div>
      </div>

      {/* Dark Cypress Blog Hero */}
      <section className="bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-coral-400/30 bg-coral-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-coral-300">
              <BookOpen className="h-3.5 w-3.5 text-coral-400" /> Local Maintenance &amp; Diagnostics
              Journal
            </span>

            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Oxnard Homeowner Appliance Repair &amp; Care Blog
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Straightforward, locally relevant articles explaining how Oxnard&apos;s coastal salt
              air, Ventura County hard water, and everyday usage patterns affect your kitchen and
              laundry appliances—plus clear guidance on when safe DIY upkeep stops and professional
              diagnostics begin.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.phoneHref}
                className="cta-pulse inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-7 py-4 text-base font-extrabold text-white shadow-lg transition-all hover:from-coral-400 hover:to-coral-500"
              >
                <Phone className="h-5 w-5" />
                Need Repair Now? {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <Image
                src={IMAGES.microwaveKitchen}
                alt="Clean modern Oxnard kitchen maintained with proper appliance care"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Blog Articles Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
              Latest Local Guides
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-forest-950">
              Practical Guides for Ventura County Kitchens &amp; Laundry Rooms
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {BLOG_POSTS.map((post, idx) => (
            <Reveal key={post.slug} delayMs={idx * 70}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-forest-500/50 hover:shadow-xl">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-forest-950">
                  <Image
                    src={post.heroImage}
                    alt={post.heroImageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
                    <span className="rounded-full bg-forest-100 px-3 py-1 font-bold text-forest-700">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> {post.publishedDate}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {post.readTime}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-xl font-extrabold leading-snug text-forest-950 sm:text-2xl">
                    {post.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {post.excerpt}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <Link href={`/blog/${post.slug}`} className="body-link text-sm">
                      Read Full Guide <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="text-xs font-bold text-coral-600 hover:underline"
                    >
                      Call {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Editorial Deep-Dive Overview */}
      <section className="border-y border-slate-200/80 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
          <Reveal className="space-y-5">
            <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
              Seasonal Oxnard Appliance Care Calendar
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-forest-950">
              Preventive Habits That Reduce Emergency Breakdowns Across Ventura County
            </h2>

            <p className="text-base leading-relaxed text-slate-700">
              Most homeowners never think about what happens behind a refrigerator toe-grille,
              inside a dryer exhaust transition elbow, or beneath a dishwasher sump filter until an
              appliance suddenly halts right before guests arrive. Yet across thousands of
              residential homes from Oxnard Shores and{" "}
              <Link href="/locations/port-hueneme" className="body-link">
                Port Hueneme
              </Link>{" "}
              eastward through RiverPark and{" "}
              <Link href="/locations/camarillo" className="body-link">
                Camarillo
              </Link>
              , a small handful of repeatable maintenance habits eliminates a surprisingly high
              percentage of avoidable service calls—and helps appliances hold factory efficiency
              years longer.
            </p>

            <p className="text-base leading-relaxed text-slate-700">
              During spring and early summer—right before warmer afternoons arrive—start with
              cooling equipment. Gently vacuum dusty underside condenser coils on kitchen fridges
              and garage freezers, verify that magnetic door gaskets grip cleanly without moisture
              gaps, and replace inline water filters on schedule so ice maker fill valves do not
              starve for pressure. If you already hear constant motor runtime or spot frost coating
              rear freezer vents, skip DIY teardown and review our{" "}
              <Link href="/services/refrigerator-repair" className="body-link">
                Oxnard refrigerator repair checklist
              </Link>{" "}
              before food temperatures climb.
            </p>

            <p className="text-base leading-relaxed text-slate-700">
              In autumn—right ahead of busy holiday baking and heavier winter laundry loads—shift
              attention to heat-producing appliances. Check the exterior dryer exhaust flap while
              running Air Fluff to ensure strong airflow, clean your dishwasher&apos;s manual sump
              screen and run a monthly citric-acid descaler to combat local mineral scale, and test
              oven preheat accuracy weeks before hosting family dinners. When a gas oven takes
              twenty-five minutes to reach 350°F or a clothes dryer takes two cycles, our{" "}
              <Link href="/services/oven-repair" className="body-link">
                Oxnard oven repair
              </Link>{" "}
              and{" "}
              <Link href="/services/dryer-repair" className="body-link">
                Oxnard dryer repair
              </Link>{" "}
              guides explain exactly what failing components cause those symptoms. For additional
              federal energy-saving benchmarks across major household machines, homeowners can
              explore the{" "}
              <a
                href="https://www.energystar.gov/saveathome"
                target="_blank"
                rel="noopener noreferrer"
                className="body-link-external"
              >
                ENERGY STAR Save at Home resource center
                <ExternalLink className="ml-1 inline h-3.5 w-3.5 align-text-top" />
              </a>
              .
            </p>

            <p className="text-base leading-relaxed text-slate-700">
              Just as important as knowing what you can maintain yourself is recognizing the clear
              boundary where professional tools and electrical or gas safety training matter. High
              voltage 240-volt heating circuits inside electric ranges and dryers, pressurized
              refrigeration sealed systems, natural gas safety valves, and complex multi-board
              inverter controls should never be serviced by trial and error. Whenever warning signs
              appear—leaks, burning smells, repeated breaker trips, or error codes—call{" "}
              <a href={SITE_CONFIG.phoneHref} className="body-link">
                {SITE_CONFIG.phoneDisplay}
              </a>{" "}
              directly for fast local diagnostics.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 pt-2 md:grid-cols-3">
              <div className="rounded-2xl border border-forest-200/80 bg-forest-50/70 p-5">
                <h3 className="font-heading text-base font-extrabold text-forest-950">
                  Spring: Cooling &amp; Coil Prep
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Vacuum refrigerator and garage freezer condenser coils before warm Ventura County
                  afternoons arrive, wipe magnetic door gaskets gently with mild soap, and verify
                  at least two inches of rear cabinet airflow.
                </p>
              </div>
              <div className="rounded-2xl border border-forest-200/80 bg-forest-50/70 p-5">
                <h3 className="font-heading text-base font-extrabold text-forest-950">
                  Summer: Water &amp; Laundry Care
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Rinse beach sand out of towels before washing, check braided washer fill hoses for
                  mineral weeping, clean front-load coin traps, and run a monthly citric-acid
                  descaling cycle through hard-working Oxnard dishwashers.
                </p>
              </div>
              <div className="rounded-2xl border border-forest-200/80 bg-forest-50/70 p-5">
                <h3 className="font-heading text-base font-extrabold text-forest-950">
                  Fall &amp; Winter: Heat &amp; Vent Safety
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Confirm brisk airflow at the exterior dryer vent flap, clean burner ports on gas
                  ranges carefully without soaking spark switches, and test oven preheat speed ahead
                  of holiday baking schedules.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Caller Prep, CTA & Links */}
      <section className="mx-auto max-w-5xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <CallerPrepGrid
            whenToCall={[
              "Routine cleaning (lint screen, dishwasher filter, or breaker check) does not resolve the symptom.",
              "A cooling appliance warms above safe thresholds or leaks steadily onto flooring.",
              "Any gas appliance smells unusual, delays ignition, or clicks continuously.",
              "An error code returns immediately after a single power cycle.",
            ]}
            whatToHaveReady={[
              "Appliance brand and model tag (located on the door frame or interior wall).",
              "Any flashing fault codes and how long the symptom has been occurring.",
              "Whether the unit is gas or electric, built-in, stacked, or in a garage.",
              "Your Oxnard or Ventura County address when calling (805) 292-2849.",
            ]}
          />
        </Reveal>

        <Reveal>
          <CallCtaBanner
            heading="Have a Broken Appliance Right Now? Call Local Oxnard Dispatch."
            body="Our articles help you spot problems early—when you need hands-on testing, call (805) 292-2849 directly with zero web forms."
          />
        </Reveal>

        <Reveal>
          <RelatedLinksBox
            internalLinks={[
              {
                label: "All 9 Oxnard Repair Services",
                href: "/services",
                note: "Cooling, laundry, dishwashing, and cooking repair silos.",
              },
              {
                label: "Refrigerator Repair in Oxnard",
                href: "/services/refrigerator-repair",
                note: "Warm fridge, frost buildup, and ice maker diagnostics.",
              },
              {
                label: "Oxnard & 5 Nearby Locations",
                href: "/locations",
                note: "Local service coverage throughout Ventura County.",
              },
              {
                label: "10 Appliance Repair FAQs",
                href: "/faq",
                note: "Honest answers on estimates, parts, and scheduling.",
              },
              {
                label: "Contact & Oxnard Service Map",
                href: "/contact",
                note: "Phone-only scheduling at (805) 292-2849.",
              },
            ]}
            externalLink={{
              label: "ENERGY STAR Save at Home Efficiency Portal",
              href: "https://www.energystar.gov/saveathome",
              note: "Official federal tips on lowering home appliance energy and water consumption.",
            }}
          />
        </Reveal>
      </section>
    </>
  );
}
