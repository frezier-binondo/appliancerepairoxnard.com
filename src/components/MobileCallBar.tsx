"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Phone, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function MobileCallBar() {
  const [showFloating, setShowFloating] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloating(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop Floating Bottom-Right Call Pill — appears cleanly after hero scroll, sits above iframes */}
      <div
        className={`fixed bottom-6 right-6 z-50 hidden transition-all duration-300 sm:block ${
          showFloating
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <a
          href={SITE_CONFIG.phoneHref}
          className="cta-pulse group flex items-center gap-3 rounded-full bg-gradient-to-r from-coral-500 to-coral-600 py-2.5 pl-3 pr-5 text-white shadow-2xl shadow-coral-600/35 ring-2 ring-white/25 transition-all hover:-translate-y-0.5 hover:from-coral-400 hover:to-coral-500"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-950 text-coral-300 transition-transform group-hover:scale-105">
            <Phone className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-coral-100">
              Oxnard Direct Dispatch
            </span>
            <span className="text-base font-extrabold tracking-tight text-white">
              {SITE_CONFIG.phoneDisplay}
            </span>
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Dual-Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-2 border-t border-forest-800 bg-forest-950/95 px-3 py-2.5 backdrop-blur-md sm:hidden">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-4 py-3 text-sm font-extrabold text-white shadow-lg shadow-coral-500/30 active:scale-[0.99]"
        >
          <Phone className="h-4 w-4 shrink-0" />
          <span>Call {SITE_CONFIG.phoneDisplay}</span>
        </a>
        <Link
          href="/contact"
          className="flex items-center justify-center gap-1.5 rounded-xl border border-forest-700 bg-forest-900 px-3.5 py-3 text-xs font-bold text-forest-200 active:scale-[0.99]"
        >
          <MapPin className="h-4 w-4 text-coral-400" />
          <span>Dispatch</span>
        </Link>
      </div>
    </>
  );
}
