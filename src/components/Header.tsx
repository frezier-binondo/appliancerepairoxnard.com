"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Phone, Menu, X, ChevronDown, MapPin, ShieldCheck, Clock } from "lucide-react";
import { Logo } from "./Logo";
import { SITE_CONFIG } from "@/lib/site-config";

const SERVICE_NAV = [
  { name: "Refrigerator Repair", href: "/services/refrigerator-repair" },
  { name: "Washer Repair", href: "/services/washer-repair" },
  { name: "Dryer Repair", href: "/services/dryer-repair" },
  { name: "Washer & Dryer Repair", href: "/services/washer-dryer-repair" },
  { name: "Dishwasher Repair", href: "/services/dishwasher-repair" },
  { name: "Oven Repair", href: "/services/oven-repair" },
  { name: "Stove & Range Repair", href: "/services/stove-range-repair" },
  { name: "Freezer Repair", href: "/services/freezer-repair" },
  { name: "Cooktop Repair", href: "/services/cooktop-repair" },
];

const LOCATION_NAV = [
  { name: "Ventura, CA", href: "/locations/ventura" },
  { name: "Camarillo, CA", href: "/locations/camarillo" },
  { name: "Port Hueneme, CA", href: "/locations/port-hueneme" },
  { name: "Santa Paula, CA", href: "/locations/santa-paula" },
  { name: "Thousand Oaks, CA", href: "/locations/thousand-oaks" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<"services" | "locations" | null>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-xs backdrop-blur-md">
      {/* Top Utility Bar — Reference Layout with Cypress Gradient */}
      <div className="bg-gradient-to-r from-forest-950 via-forest-800 to-forest-950 text-slate-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1.5 text-[11px] sm:px-6 sm:py-2 sm:text-xs lg:px-8">
          <div className="flex items-center gap-x-3">
            <span className="inline-flex items-center gap-1 font-medium text-forest-200">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-forest-400" />
              <span className="hidden xs:inline sm:inline">Phone-Only Direct Dispatch</span>
              <span className="sm:hidden">Oxnard Dispatch</span>
            </span>
            <span className="hidden text-forest-600 sm:inline">|</span>
            <span className="hidden items-center gap-1.5 font-medium text-slate-200 sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-coral-400" />
              Serving Oxnard &amp; Ventura County, CA
            </span>
            <span className="hidden text-forest-600 md:inline">|</span>
            <span className="hidden items-center gap-1.5 font-medium text-slate-200 md:inline-flex">
              <Clock className="h-3.5 w-3.5 text-coral-300" />
              7-Day Residential Scheduling
            </span>
          </div>

          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-bold text-coral-300 transition-colors hover:text-white"
          >
            <Phone className="h-3 w-3 text-coral-400 sm:h-3.5 sm:w-3.5" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
        <Logo variant="dark" />

        {/* Center Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          <Link
            href="/"
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              isActive("/")
                ? "bg-forest-50 text-forest-700"
                : "text-slate-700 hover:bg-forest-50/70 hover:text-forest-700"
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div className="group relative">
            <Link
              href="/services"
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                isActive("/services")
                  ? "bg-forest-50 text-forest-700"
                  : "text-slate-700 hover:bg-forest-50/70 hover:text-forest-700"
              }`}
            >
              Services
              <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
            </Link>
            <div className="pointer-events-none invisible absolute left-0 top-full w-64 pt-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
              <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-forest-950/10">
                <Link
                  href="/services"
                  className="mb-1 block rounded-xl bg-forest-50 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-forest-700 hover:bg-forest-100"
                >
                  All 9 Repair Services &rarr;
                </Link>
                {SERVICE_NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      pathname === item.href
                        ? "bg-coral-50 font-semibold text-coral-600"
                        : "text-slate-700 hover:bg-forest-50 hover:text-forest-800"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Locations Dropdown */}
          <div className="group relative">
            <Link
              href="/locations"
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                isActive("/locations")
                  ? "bg-forest-50 text-forest-700"
                  : "text-slate-700 hover:bg-forest-50/70 hover:text-forest-700"
              }`}
            >
              Locations
              <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
            </Link>
            <div className="pointer-events-none invisible absolute left-0 top-full w-60 pt-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
              <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-forest-950/10">
                <Link
                  href="/locations"
                  className="mb-1 block rounded-xl bg-forest-50 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-forest-700 hover:bg-forest-100"
                >
                  Oxnard &amp; Service Areas &rarr;
                </Link>
                {LOCATION_NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      pathname === item.href
                        ? "bg-coral-50 font-semibold text-coral-600"
                        : "text-slate-700 hover:bg-forest-50 hover:text-forest-800"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/blog"
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              isActive("/blog")
                ? "bg-forest-50 text-forest-700"
                : "text-slate-700 hover:bg-forest-50/70 hover:text-forest-700"
            }`}
          >
            Blog &amp; Guides
          </Link>

          <Link
            href="/faq"
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              isActive("/faq")
                ? "bg-forest-50 text-forest-700"
                : "text-slate-700 hover:bg-forest-50/70 hover:text-forest-700"
            }`}
          >
            FAQ
          </Link>

          <Link
            href="/contact"
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              isActive("/contact")
                ? "bg-forest-50 text-forest-700"
                : "text-slate-700 hover:bg-forest-50/70 hover:text-forest-700"
            }`}
          >
            Contact Us
          </Link>
        </nav>

        {/* Right 2-Line Dispatch CTA Button + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={SITE_CONFIG.phoneHref}
            className="hidden shrink-0 items-center gap-3 rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-4 py-2 text-white shadow-md shadow-coral-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-coral-600 hover:to-coral-700 sm:inline-flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-950/25">
              <Phone className="h-4 w-4 text-white" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] font-bold uppercase tracking-wider text-coral-100">
                Direct Dispatch
              </span>
              <span className="text-sm font-extrabold tracking-tight text-white whitespace-nowrap">
                {SITE_CONFIG.phoneDisplay}
              </span>
            </span>
          </a>

          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-coral-500 px-2.5 py-2 text-xs font-extrabold text-white shadow-sm sm:hidden"
            aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-forest-950 transition-colors hover:bg-forest-50 sm:h-10 sm:w-10 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-3.5 py-2.5 text-base font-semibold ${
                isActive("/") ? "bg-forest-50 text-forest-800" : "text-slate-800"
              }`}
            >
              Home
            </Link>

            <div>
              <div className="flex items-center justify-between">
                <Link
                  href="/services"
                  onClick={() => setMobileOpen(false)}
                  className={`flex-1 rounded-xl px-3.5 py-2.5 text-base font-semibold ${
                    isActive("/services") ? "bg-forest-50 text-forest-800" : "text-slate-800"
                  }`}
                >
                  Services (9)
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileSub(mobileSub === "services" ? null : "services")}
                  className="rounded-lg p-2.5 text-slate-600 hover:bg-forest-50"
                  aria-label="Toggle services submenu"
                >
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      mobileSub === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
              {mobileSub === "services" && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-forest-500/30 pl-3">
                  {SERVICE_NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-forest-50"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between">
                <Link
                  href="/locations"
                  onClick={() => setMobileOpen(false)}
                  className={`flex-1 rounded-xl px-3.5 py-2.5 text-base font-semibold ${
                    isActive("/locations") ? "bg-forest-50 text-forest-800" : "text-slate-800"
                  }`}
                >
                  Locations (5 Nearby Cities)
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileSub(mobileSub === "locations" ? null : "locations")}
                  className="rounded-lg p-2.5 text-slate-600 hover:bg-forest-50"
                  aria-label="Toggle locations submenu"
                >
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      mobileSub === "locations" ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
              {mobileSub === "locations" && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-forest-500/30 pl-3">
                  {LOCATION_NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-forest-50"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-3.5 py-2.5 text-base font-semibold ${
                isActive("/blog") ? "bg-forest-50 text-forest-800" : "text-slate-800"
              }`}
            >
              Blog &amp; Guides
            </Link>
            <Link
              href="/faq"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-3.5 py-2.5 text-base font-semibold ${
                isActive("/faq") ? "bg-forest-50 text-forest-800" : "text-slate-800"
              }`}
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-3.5 py-2.5 text-base font-semibold ${
                isActive("/contact") ? "bg-forest-50 text-forest-800" : "text-slate-800"
              }`}
            >
              Contact Us
            </Link>

            <a
              href={SITE_CONFIG.phoneHref}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-4 py-3.5 text-base font-extrabold text-white shadow-md"
            >
              <Phone className="h-5 w-5" />
              Tap to Call {SITE_CONFIG.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
