import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, Navigation, ExternalLink, CheckCircle2, ArrowRight } from "lucide-react";
import { SITE_CONFIG, IMAGES } from "@/lib/site-config";
import { LOCATIONS } from "@/data/locations";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import {
  CallCtaBanner,
  CallerPrepGrid,
  RelatedLinksBox,
} from "@/components/ConversionBlocks";

export const metadata: Metadata = {
  title: "Appliance Repair Service Areas",
  description:
    "Explore Oxnard neighborhoods (93030–93036) and 5 nearby Ventura County service areas: Ventura, Camarillo, Port Hueneme, Santa Paula, and Thousand Oaks. Call (805) 292-2849.",
  alternates: {
    canonical: "/locations",
  },
};

const OXNARD_NEIGHBORHOODS = [
  {
    area: "Channel Islands Harbor, Oxnard Shores & Silver Strand (93035)",
    detail:
      "Immediate beachfront and harbor communities where marine-layer moisture and salt air place heavier stress on refrigerator door gaskets, underside condenser coils, garage freezers, and beach-sand-loaded washing machine drain pumps.",
  },
  {
    area: "RiverPark & The Collection Corridor (93036)",
    detail:
      "Modern master-planned townhomes and single-family homes heavily outfitted with stacked front-load laundry closets, counter-depth French-door refrigerators, multi-zone cooktops, and quiet built-in dishwashers.",
  },
  {
    area: "Rose Park, Fremont North & Historic Downtown (93030)",
    detail:
      "Classic Oxnard residential neighborhoods pairing sturdy freestanding gas ranges, top-load washers, and upright garage freezers with remodeled stainless kitchen suites.",
  },
  {
    area: "Southwinds, Pleasant Valley & College Park (93033)",
    detail:
      "Busy multi-generational family homes near Saviers Road and Channel Islands Blvd where daily high-volume laundry and heavy kitchen cooking demand reliable washer, dryer, oven, and stove diagnostics.",
  },
  {
    area: "El Rio, Nyeland Acres & North Oxnard (93036)",
    detail:
      "Ranch properties and residential pockets bordering Highway 101 and agricultural fields where airborne dust coats condenser fins rapidly and mineral-rich water challenges dishwasher inlet valves.",
  },
];

export default function LocationsHubPage() {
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
          <span className="text-forest-900">Locations &amp; Service Areas</span>
        </div>
      </div>

      {/* Centered Dark Cypress Hero */}
      <section className="bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-coral-400/30 bg-coral-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-coral-300">
              <MapPin className="h-3.5 w-3.5 text-coral-400" /> Oxnard Dispatch + 5 Nearby Cities
            </span>

            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Appliance Repair Service Areas: Oxnard &amp; Nearby Ventura County
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Anchored in Oxnard (ZIPs 93030, 93033, 93035, and 93036), our local technicians serve
              every coastal and inland Oxnard neighborhood plus five surrounding Ventura County
              markets—Ventura, Camarillo, Port Hueneme, Santa Paula, and Thousand Oaks. Call{" "}
              <strong className="text-white">{SITE_CONFIG.phoneDisplay}</strong> directly to confirm
              route timing for your address.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.phoneHref}
                className="cta-pulse inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-7 py-4 text-base font-extrabold text-white shadow-lg transition-all hover:from-coral-400 hover:to-coral-500"
              >
                <Phone className="h-5 w-5" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={SITE_CONFIG.mapShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                View Oxnard Map <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <Image
                src={IMAGES.oxnardCoast}
                alt="Oxnard coastal shoreline and Ventura County service area"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5 Nearby Market Cards Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
              5 Dedicated Nearby City Guides
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-forest-950">
              Nearby Ventura County Markets We Serve From Oxnard
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Select your city below to review local ZIP codes, neighborhoods covered, regional
              climate and water factors affecting appliances, and direct phone dispatch tips.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((loc, idx) => (
            <Reveal key={loc.slug} delayMs={(idx % 3) * 70}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-forest-500/50 hover:shadow-xl">
                <div className="relative h-48 w-full overflow-hidden bg-forest-950">
                  <Image
                    src={loc.heroImage}
                    alt={loc.heroImageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-coral-300">
                      ZIPs: {loc.zipCodes.join(", ")}
                    </span>
                    <h3 className="mt-0.5 font-heading text-xl font-extrabold text-white">
                      {loc.city}, {loc.state}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-sm leading-relaxed text-slate-600">{loc.cardSummary}</p>
                    <p className="mt-3 text-xs font-medium text-slate-500">
                      <Navigation className="mr-1 inline h-3.5 w-3.5 text-coral-500" />
                      {loc.distanceFromOxnard}
                    </p>
                  </div>
                  <div className="mt-5 pt-2">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest-50 px-4 py-3 text-sm font-bold text-forest-700 transition-colors group-hover:bg-forest-700 group-hover:text-white"
                    >
                      Explore {loc.city} Hub
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {/* Oxnard Core Hub Card */}
          <Reveal delayMs={220}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-forest-800 bg-gradient-to-br from-forest-900 to-forest-950 p-7 text-white shadow-lg">
              <div>
                <span className="rounded-full bg-coral-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-coral-300">
                  Home Base &bull; 93030–93036
                </span>
                <h3 className="mt-4 font-heading text-2xl font-extrabold text-white">
                  Oxnard, California
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Every Oxnard ZIP code receives daily local dispatch—from coastal harbor condos on
                  Victoria Avenue to family neighborhoods along Rose Avenue, Gonzales Road, and
                  Channel Islands Boulevard.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-forest-200">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-coral-400" />
                    Priority cooling &amp; active leak scheduling
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-coral-400" />
                    Phone-only local dispatch—no form queues
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-coral-400" />
                    Courtesy call before arrival
                  </li>
                </ul>
              </div>
              <a
                href={SITE_CONFIG.phoneHref}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-5 py-3.5 text-base font-extrabold text-white transition-colors hover:from-coral-400 hover:to-coral-500"
              >
                <Phone className="h-4 w-4" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Deep Locally Optimized Content on Oxnard Neighborhoods & Microclimates */}
      <section className="border-y border-slate-200/80 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
          <Reveal className="space-y-5">
            <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
              Hyper-Local Oxnard Coverage Guide
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-forest-950">
              How Oxnard&apos;s Geography Shapes Home Appliance Wear &amp; Dispatch Routes
            </h2>

            <p className="text-base leading-relaxed text-slate-700">
              Oxnard is Ventura County&apos;s largest and most geographically varied coastal city,
              stretching from oceanfront dunes and harbor marinas on the west to master-planned
              residential corridors along Highway 101 and agricultural greenbelts bordering
              Camarillo and Santa Paula to the east. Because our dispatch hub is based directly in
              Oxnard rather than fifty miles away in the San Fernando Valley, our technicians know
              how dramatically residential appliance wear changes from one Oxnard neighborhood to
              the next—and how to route smoothly around morning commuter traffic on Rice Avenue,
              Victoria Avenue, Oxnard Boulevard, and US-101.
            </p>

            <p className="text-base leading-relaxed text-slate-700">
              Homes west of Victoria Avenue in Oxnard Shores, Hollywood Beach, Silver Strand, and
              around Channel Islands Harbor experience cool marine layers and salt-bearing sea air
              nearly every morning. Over time, that ocean humidity attacks rubber refrigerator door
              gaskets, accelerates surface corrosion on exposed garage freezer relay terminals, and
              turns light dust on condenser coils into a dense insulating crust. Simultaneously,
              beach sand rinsed off towels and wetsuits settles inside washing machine drain pumps
              and front-load rubber boots. Farther inland across RiverPark, Fremont North, Rose
              Park, Southwinds, and El Rio, warmer sunny afternoons increase compressor duty cycles
              while mineral-hard Ventura County water steadily deposits calcium scale inside
              dishwasher spray manifolds, heating elements, and ice maker inlet valves. For official
              municipal utility services, water notices, and neighborhood resources, local residents
              can consult the{" "}
              <a
                href="https://www.oxnard.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="body-link-external"
              >
                City of Oxnard official website
                <ExternalLink className="ml-1 inline h-3.5 w-3.5 align-text-top" />
              </a>
              .
            </p>
          </Reveal>

          <Reveal className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {OXNARD_NEIGHBORHOODS.map((n) => (
              <div
                key={n.area}
                className="rounded-2xl border border-forest-200/70 bg-forest-50/50 p-6"
              >
                <h3 className="font-heading text-lg font-extrabold text-forest-950">{n.area}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{n.detail}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="space-y-5">
            <h2 className="font-heading text-2xl font-extrabold text-forest-950 sm:text-3xl">
              Connecting Every Ventura County Home to the Right Repair Specialist
            </h2>

            <div className="relative aspect-[16/8] w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <Image
                src={IMAGES.suburbanNeighborhood}
                alt="Residential Ventura County neighborhood served by Appliance Repair Oxnard"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 960px"
              />
            </div>

            <p className="text-base leading-relaxed text-slate-700">
              No matter which side of the Santa Clara River or Conejo Grade you call home, every
              service route carries the exact same diagnostic discipline and residential coverage.
              Coastal households in Oxnard Shores and{" "}
              <Link href="/locations/port-hueneme" className="body-link">
                Port Hueneme
              </Link>{" "}
              frequently call us for{" "}
              <Link href="/services/refrigerator-repair" className="body-link">
                refrigerator cooling and gasket repair
              </Link>{" "}
              alongside{" "}
              <Link href="/services/washer-repair" className="body-link">
                condo washing machine drain troubleshooting
              </Link>
              . Across the bridge in{" "}
              <Link href="/locations/ventura" className="body-link">
                Ventura
              </Link>
              , historic Midtown cottages and hillside Clearpoint homes rely on us for both classic
              gas range ignition and modern built-in European kitchen appliances. Heading inland
              along Highway 101 into{" "}
              <Link href="/locations/camarillo" className="body-link">
                Camarillo
              </Link>{" "}
              and up the grade into{" "}
              <Link href="/locations/thousand-oaks" className="body-link">
                Thousand Oaks
              </Link>
              , built-in double wall ovens, induction island cooktops, and upstairs townhome laundry
              towers lead our weekly dispatch schedule—while up Highway 126 in{" "}
              <Link href="/locations/santa-paula" className="body-link">
                Santa Paula
              </Link>
              , valley heat and orchard dust make garage freezer and{" "}
              <Link href="/services/dryer-repair" className="body-link">
                clothes dryer heating &amp; airflow service
              </Link>{" "}
              top household priorities.
            </p>

            <p className="text-base leading-relaxed text-slate-700">
              Because we run a genuinely local, phone-only schedule rather than farming jobs out to
              unknown third-party subcontractors, we are transparent about service boundaries and
              realistic arrival windows. If you live in an outer canyon, gated retirement community
              like Leisure Village, beachfront alley along Pierpont or Hollywood Beach, or a
              multi-building HOA in RiverPark, mentioning gate codes and parking access when you
              dial{" "}
              <a href={SITE_CONFIG.phoneHref} className="body-link">
                {SITE_CONFIG.phoneDisplay}
              </a>{" "}
              helps our technician arrive smoothly and on time. Before your visit, you can also
              explore our{" "}
              <Link href="/services/dishwasher-repair" className="body-link">
                dishwasher repair guide
              </Link>{" "}
              or{" "}
              <Link href="/services/oven-repair" className="body-link">
                gas &amp; electric oven repair checklist
              </Link>{" "}
              to see what to verify safely ahead of time.
            </p>
          </Reveal>

          <Reveal className="space-y-6">
            <h2 className="font-heading text-2xl font-extrabold text-forest-950 sm:text-3xl">
              How Our Oxnard Dispatch Coordinates Coastal, Suburban &amp; Valley Routes
            </h2>

            <p className="text-base leading-relaxed text-slate-700">
              Efficient local appliance service depends just as much on realistic Ventura County
              routing as it does on multimeter expertise. Rather than overbooking technicians across
              impossible hundred-mile loops from Los Angeles to Santa Barbara, we cluster morning
              and afternoon service windows along natural local corridors radiating out from Oxnard.
              Coastal calls along Harbor Boulevard, Channel Islands Boulevard, Ventura Road, and
              Victoria Avenue—covering Oxnard Shores, Silver Strand, Hollywood Beach,{" "}
              <Link href="/locations/port-hueneme" className="body-link">
                Port Hueneme
              </Link>
              , and Pierpont Bay in{" "}
              <Link href="/locations/ventura" className="body-link">
                Ventura
              </Link>
              —are grouped cleanly so residents dealing with warming refrigerators or condo washer
              leaks get punctual arrivals without afternoon freeway bottlenecks.
            </p>

            <p className="text-base leading-relaxed text-slate-700">
              Eastbound corridors follow US-101 past Rice Avenue and Pleasant Valley into{" "}
              <Link href="/locations/camarillo" className="body-link">
                Camarillo
              </Link>{" "}
              (Mission Oaks, Camarillo Heights, Village at the Park, and Leisure Village) and climb
              the Conejo Grade into Newbury Park and{" "}
              <Link href="/locations/thousand-oaks" className="body-link">
                Thousand Oaks
              </Link>
              , while Heritage Valley routes track Highway 126 and Telegraph Road directly into{" "}
              <Link href="/locations/santa-paula" className="body-link">
                Santa Paula
              </Link>{" "}
              and Harvest at Limoneira. Because every route departs from Oxnard stocked with common
              residential wear components—gas bake igniters, thermal fuses, dryer belts and rollers,
              drain pumps, water inlet solenoids, and refrigerator start relays—many routine repairs
              finish cleanly on the very first visit.
            </p>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-forest-200/70 bg-forest-50/60 p-5">
                <h3 className="font-heading text-base font-extrabold text-forest-950">
                  Coastal Marine Zone
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  Oxnard Shores, Silver Strand, Hollywood Beach, Channel Islands Harbor, Port
                  Hueneme, and Pierpont. Higher salt-air oxidation on garage electrical terminals,
                  heavier refrigerator defrost loads, and beach sand accumulating inside washer
                  drain pumps and front-load boots.
                </p>
              </div>
              <div className="rounded-2xl border border-forest-200/70 bg-forest-50/60 p-5">
                <h3 className="font-heading text-base font-extrabold text-forest-950">
                  Oxnard Plain &amp; Pleasant Valley
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  RiverPark, Rose Park, Fremont North, Southwinds, El Rio, and Camarillo. A mix of
                  stacked townhome laundry closets, mineral-hard municipal water scaling dishwasher
                  valves and heaters, and breezy afternoon dust coating underside refrigerator coils.
                </p>
              </div>
              <div className="rounded-2xl border border-forest-200/70 bg-forest-50/60 p-5">
                <h3 className="font-heading text-base font-extrabold text-forest-950">
                  Inland Heritage &amp; Conejo Valleys
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  Santa Paula, Newbury Park, and Thousand Oaks. Hotter 90°F+ summer afternoons
                  pushing garage freezers and kitchen compressors harder, long two-story rooftop
                  dryer vent runs, and built-in double wall ovens or island induction cooktops.
                </p>
              </div>
            </div>

            <p className="text-base leading-relaxed text-slate-700">
              Homeowners across every Oxnard ZIP code—93030, 93033, 93035, and 93036—also face
              distinct access considerations depending on housing style. Waterfront homes in Mandalay
              Bay and Seabridge often have tight guest parking and custom built-in refrigeration
              fitted flush with cabinetry; RiverPark townhomes frequently stack full-size washers and
              dryers inside second-floor hallway closets; older Southwinds and Rose Park ranch homes
              commonly house standalone chest freezers and gas ranges in garages or utility porches.
              Taking thirty seconds on the phone at{" "}
              <a href={SITE_CONFIG.phoneHref} className="body-link">
                {SITE_CONFIG.phoneDisplay}
              </a>{" "}
              to mention your neighborhood, gate code, and unit placement ensures your technician
              arrives with the right floor runners, lifting straps, and diagnostic instruments.
            </p>

            <p className="text-base leading-relaxed text-slate-700">
              Not sure whether your street sits inside our core Oxnard service area or one of our
              five nearby Ventura County markets? Simply call {SITE_CONFIG.phoneDisplay} directly.
              We will confirm coverage immediately, explain our diagnostic visit fee upfront, and
              match you with the earliest open arrival window—no online forms, no waiting days for
              an email confirmation. You can also browse our{" "}
              <Link href="/faq" className="body-link">
                10 most frequently asked service questions
              </Link>{" "}
              or explore our{" "}
              <Link href="/blog" className="body-link">
                Oxnard homeowner appliance maintenance blog
              </Link>{" "}
              while preparing for your visit.
            </p>
          </Reveal>

          {/* Interactive Oxnard Service Area Map */}
          <Reveal>
            <div className="rounded-3xl border border-forest-200 bg-forest-50/70 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-heading text-2xl font-extrabold text-forest-950">
                    Oxnard &amp; Ventura County Dispatch Map
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Centered in Oxnard with direct highway access across US-101, PCH, and Highway
                    126.
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.mapShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link-external text-sm whitespace-nowrap"
                >
                  Open Full Google Map <ExternalLink className="ml-1 inline h-3.5 w-3.5" />
                </a>
              </div>
              <div className="mt-5 overflow-hidden rounded-2xl border border-forest-200 bg-white shadow-sm">
                <iframe
                  title="Oxnard and Ventura County Appliance Repair Coverage Map"
                  src={SITE_CONFIG.mapEmbedUrl}
                  width="100%"
                  height="360"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />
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
              "Your fridge or garage freezer stops holding cold temperatures anywhere in Oxnard or our 5 nearby cities.",
              "A washer or dishwasher leaks in an upstairs townhome or coastal condo where floor damage spreads quickly.",
              "A clothes dryer overheats, smells like burning lint, or requires two cycles to finish a normal load.",
              "A gas range clicks nonstop or a built-in wall oven stalls during preheat.",
            ]}
            whatToHaveReady={[
              "Your city, street address, ZIP code, and any HOA gate or visitor parking notes.",
              "Exact appliance brand and model number label.",
              "Brief description of the symptom, error code, and whether it is gas or electric.",
              "Preferred morning or afternoon arrival window when calling (805) 292-2849.",
            ]}
          />
        </Reveal>

        <Reveal>
          <CallCtaBanner
            heading="Check Today's Route Window in Oxnard or Nearby Cities"
            body="Calling (805) 292-2849 connects you straight to local Ventura County dispatch—confirm route availability in Oxnard, Ventura, Camarillo, Port Hueneme, Santa Paula, or Thousand Oaks in under two minutes."
          />
        </Reveal>

        <Reveal>
          <RelatedLinksBox
            internalLinks={[
              {
                label: "Ventura Appliance Repair",
                href: "/locations/ventura",
                note: "Daily routes serving 93001, 93003, and 93004.",
              },
              {
                label: "Camarillo Appliance Repair",
                href: "/locations/camarillo",
                note: "US-101 dispatch across 93010 and 93012 neighborhoods.",
              },
              {
                label: "Port Hueneme Appliance Repair",
                href: "/locations/port-hueneme",
                note: "Immediate coastal service in 93041 beach communities.",
              },
              {
                label: "All 9 Oxnard Repair Services",
                href: "/services",
                note: "Explore cooling, laundry, and kitchen appliance silos.",
              },
              {
                label: "Contact & Dispatch Hours",
                href: "/contact",
                note: "Direct phone line (805) 292-2849 with hours and map.",
              },
            ]}
            externalLink={{
              label: "City of Oxnard Official Website",
              href: "https://www.oxnard.org/",
              note: "Official municipal utilities, water services, and community updates for Oxnard, CA.",
            }}
          />
        </Reveal>
      </section>
    </>
  );
}
