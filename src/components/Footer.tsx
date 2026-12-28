import Link from "next/link";
import { Phone, MapPin, Clock, ExternalLink, ShieldCheck, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { SITE_CONFIG } from "@/lib/site-config";

const FOOTER_SERVICES = [
  { label: "Refrigerator Repair", href: "/services/refrigerator-repair" },
  { label: "Washer Repair", href: "/services/washer-repair" },
  { label: "Dryer Repair", href: "/services/dryer-repair" },
  { label: "Washer & Dryer Repair", href: "/services/washer-dryer-repair" },
  { label: "Dishwasher Repair", href: "/services/dishwasher-repair" },
  { label: "Oven Repair", href: "/services/oven-repair" },
  { label: "Stove & Range Repair", href: "/services/stove-range-repair" },
  { label: "Freezer Repair", href: "/services/freezer-repair" },
  { label: "Cooktop Repair", href: "/services/cooktop-repair" },
];

const FOOTER_LOCATIONS = [
  { label: "Ventura, CA", href: "/locations/ventura" },
  { label: "Camarillo, CA", href: "/locations/camarillo" },
  { label: "Port Hueneme, CA", href: "/locations/port-hueneme" },
  { label: "Santa Paula, CA", href: "/locations/santa-paula" },
  { label: "Thousand Oaks, CA", href: "/locations/thousand-oaks" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-coral-500 bg-forest-950 pb-24 pt-16 text-slate-300 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tier 1: Top Footer Promo Card (matching reference layout) */}
        <div className="mb-14 flex flex-col justify-between gap-6 rounded-2xl border border-forest-700/80 bg-gradient-to-r from-forest-800 to-forest-900 p-6 shadow-xl sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-coral-400/30 bg-coral-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-coral-300">
              Oxnard &amp; Ventura County Dispatch
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
              Need Appliance Repair in Oxnard Today?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              Phone-only scheduling with zero web forms. Speak straight with local dispatch to
              verify your model number and confirm today&apos;s arrival window.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-coral-500 px-6 py-3.5 text-base font-extrabold text-white shadow-lg shadow-coral-500/30 transition-all hover:-translate-y-0.5 hover:bg-coral-400"
            >
              <Phone className="h-4 w-4" />
              {SITE_CONFIG.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
            >
              Dispatch Hours &amp; Info
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Tier 2: 4-Column Links Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-forest-800/80 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand, Bio & Hours */}
          <div>
            <Logo variant="light" />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Local residential appliance diagnostics and repair serving Oxnard (93030–93036) and
              five neighboring Ventura County cities. Transparent estimates, phone-only dispatch,
              and methodical troubleshooting.
            </p>
            <div className="mt-5 space-y-2 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest-400" />
                <span>Phone-only scheduling — zero lead forms</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral-400" />
                <span>Oxnard, Ventura, Camarillo, Port Hueneme, Santa Paula &amp; Thousand Oaks</span>
              </p>
              {SITE_CONFIG.hours.map((row) => (
                <p key={row.days} className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-300" />
                  <span>
                    <strong className="text-white">{row.days}:</strong> {row.time}
                  </span>
                </p>
              ))}
            </div>
          </div>

          {/* Col 2: Repair Services Silo */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Repair Services Silo
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-coral-300 hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/services"
                  className="font-bold text-forest-300 transition-colors hover:text-coral-300 hover:underline underline-offset-4"
                >
                  View All Services Hub &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Ventura County Cities + Helpful Resources */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Ventura County Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LOCATIONS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-coral-300 hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-0.5">
                <Link
                  href="/locations"
                  className="font-bold text-forest-300 transition-colors hover:text-coral-300 hover:underline underline-offset-4"
                >
                  Oxnard &amp; All Areas &rarr;
                </Link>
              </li>
            </ul>

            <h3 className="mt-7 font-heading text-sm font-bold uppercase tracking-wider text-white">
              Helpful Resources
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/blog"
                  className="text-slate-300 transition-colors hover:text-coral-300 hover:underline underline-offset-4"
                >
                  Appliance Care Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-slate-300 transition-colors hover:text-coral-300 hover:underline underline-offset-4"
                >
                  10 Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-300 transition-colors hover:text-coral-300 hover:underline underline-offset-4"
                >
                  Contact &amp; Dispatch Info
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Dispatch & Official Authorities */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Dispatch &amp; Authorities
            </h3>
            <div className="mt-4 rounded-2xl border border-forest-700/80 bg-forest-900/90 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-forest-300">
                Central Oxnard Phone Line
              </p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="mt-1.5 inline-flex items-center gap-2 text-xl font-extrabold text-coral-300 transition-colors hover:text-white"
              >
                <Phone className="h-5 w-5 text-coral-400" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <p className="mt-1.5 text-xs text-slate-400">
                Direct phone booking for Oxnard &amp; nearby cities.
              </p>
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-forest-300">
              Official Consumer Links
            </p>
            <ul className="mt-3 space-y-2.5 text-xs">
              <li>
                <a
                  href="https://www.oxnard.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link-dark inline-flex items-center gap-1"
                >
                  City of Oxnard Official Portal <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://bhgs.dca.ca.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link-dark inline-flex items-center gap-1"
                >
                  CA Bureau of Household Goods (BHGS) <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.energystar.gov/saveathome"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link-dark inline-flex items-center gap-1"
                >
                  U.S. EPA ENERGY STAR Efficiency <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Tier 3: Full-Width Visible Territory Map Block */}
        <div className="mt-12 rounded-2xl border border-forest-800 bg-forest-900/70 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-base font-extrabold text-white sm:text-lg">
                Oxnard, CA &amp; Ventura County Service Territory Map
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                Centered in Oxnard (93030–93036) with daily routes into Ventura, Camarillo, Port
                Hueneme, Santa Paula &amp; Thousand Oaks.
              </p>
            </div>
            <a
              href={SITE_CONFIG.mapShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-coral-400/40 bg-coral-500/15 px-4 py-2.5 text-xs font-bold text-coral-300 transition-colors hover:bg-coral-500 hover:text-white"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border border-forest-700/70 bg-forest-950 shadow-inner">
            <iframe
              title="Appliance Repair Oxnard Service Area Map"
              src={SITE_CONFIG.mapEmbedUrl}
              width="100%"
              height="260"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full border-0"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>Direct Map Pin: Oxnard, California</span>
            <a
              href={SITE_CONFIG.mapShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="body-link-dark inline-flex items-center gap-1 text-xs"
            >
              https://maps.app.goo.gl/7Cf1CJVwxBoK3Ff89
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Tier 4: Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-forest-800/80 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {year} {SITE_CONFIG.name}. All rights reserved. Residential appliance diagnostics
            in Oxnard &amp; Ventura County, CA.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/" className="hover:text-white hover:underline">
              Home
            </Link>
            <span>&bull;</span>
            <Link href="/services" className="hover:text-white hover:underline">
              Services
            </Link>
            <span>&bull;</span>
            <Link href="/locations" className="hover:text-white hover:underline">
              Locations
            </Link>
            <span>&bull;</span>
            <Link href="/sitemap.xml" className="hover:text-white hover:underline">
              Sitemap
            </Link>
            <span>&bull;</span>
            <Link href="/contact" className="hover:text-white hover:underline">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
