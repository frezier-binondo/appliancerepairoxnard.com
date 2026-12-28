import Link from "next/link";
import {
  Phone,
  ClipboardCheck,
  ShieldAlert,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Clock,
  MapPin,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export interface TextSegment {
  type: "text" | "link";
  content: string;
  href?: string;
  external?: boolean;
}

export function RichParagraph({
  segments,
  className = "text-base leading-relaxed text-slate-700",
}: {
  segments: TextSegment[];
  className?: string;
}) {
  return (
    <p className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === "text" || !seg.href) {
          return <span key={idx}>{seg.content}</span>;
        }
        if (seg.external) {
          return (
            <a
              key={idx}
              href={seg.href}
              target="_blank"
              rel="noopener noreferrer"
              className="body-link-external"
            >
              {seg.content}
              <ExternalLink className="ml-1 inline h-3.5 w-3.5 align-text-top" aria-hidden="true" />
            </a>
          );
        }
        return (
          <Link key={idx} href={seg.href} className="body-link">
            {seg.content}
          </Link>
        );
      })}
    </p>
  );
}

/**
 * Reference-style Direct Phone Dispatch Card (used in Hero right column & sticky inner sidebars).
 * Strictly Phone-Only — ZERO lead forms.
 */
export function DirectDispatchCard({
  ribbon = "PHONE-ONLY DIRECT DISPATCH",
  badge = "Direct Dispatch Hotline",
  title = "Fast Diagnostic Scheduling",
  subtitle = "Skip slow web forms. Speak straight with local Oxnard scheduling to confirm model parts and arrival windows.",
  contextNote,
}: {
  ribbon?: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  contextNote?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl shadow-forest-950/20 sm:p-7">
      {/* Top-right accent ribbon matching reference layout */}
      <div className="mb-4 inline-flex rounded-full bg-coral-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-coral-600 ring-1 ring-coral-200">
        {ribbon}
      </div>

      <p className="text-xs font-bold uppercase tracking-wider text-forest-600">{badge}</p>
      <h2 className="mt-1 font-heading text-2xl font-extrabold text-forest-950">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{subtitle}</p>

      {/* Inner Dark Cypress Dispatch Box */}
      <div className="mt-5 rounded-2xl bg-gradient-to-b from-forest-900 to-forest-950 p-5 text-center text-white shadow-inner">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-coral-500 text-white shadow-lg shadow-coral-500/30">
          <Phone className="h-6 w-6" />
        </div>
        <p className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-forest-300">
          Central Oxnard Dispatch Line
        </p>
        <a
          href={SITE_CONFIG.phoneHref}
          className="mt-1.5 block font-heading text-2xl font-extrabold tracking-tight text-white transition-colors hover:text-coral-300 sm:text-3xl"
        >
          {SITE_CONFIG.phoneDisplay}
        </a>
        <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-slate-300">
          <Clock className="h-3.5 w-3.5 text-coral-300" />
          Mon–Fri 7:30a–7p &bull; Sat 8a–5p &bull; Sun 9a–3p
        </p>

        <a
          href={SITE_CONFIG.phoneHref}
          className="cta-pulse mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-coral-500/30 transition-all hover:from-coral-400 hover:to-coral-500"
        >
          <Phone className="h-4 w-4" />
          Call To Schedule Now
        </a>
      </div>

      {/* Bottom 5-Item Trust Checklist */}
      <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-xs font-medium text-slate-700 sm:text-sm">
        <li className="flex items-start gap-2.5">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
          <span>Direct local dispatch — zero online forms or call centers</span>
        </li>
        <li className="flex items-start gap-2.5">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
          <span>Upfront diagnostic fee &amp; repair quote before work begins</span>
        </li>
        <li className="flex items-start gap-2.5">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
          <span>Meter-tested diagnostics for gas, electric &amp; built-in units</span>
        </li>
        <li className="flex items-start gap-2.5">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
          <span>Courtesy pre-arrival phone call before technician arrives</span>
        </li>
        <li className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral-500" />
          <span>
            {contextNote ||
              "Serving Oxnard, Ventura, Camarillo, Port Hueneme, Santa Paula & Thousand Oaks"}
          </span>
        </li>
      </ul>
    </div>
  );
}

/**
 * Reference-style Centered Dark Pre-Footer CTA Banner
 */
export function CallCtaBanner({
  eyebrow = "Phone-Only Dispatch — No Web Forms",
  heading = "Ready to Restore Your Appliance in Oxnard Today?",
  body = "Speaking directly with our local Ventura County dispatch lets us verify your model tag, check common truck stock, and confirm a realistic arrival window without waiting on email replies.",
}: {
  eyebrow?: string;
  heading?: string;
  body?: string;
}) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-forest-800 via-forest-950 to-forest-900 p-8 text-center text-white shadow-xl sm:p-12">
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-coral-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-forest-400/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-coral-400/30 bg-coral-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-coral-300">
          {eyebrow}
        </span>
        <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
          {heading}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
          {body}
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={SITE_CONFIG.phoneHref}
            className="cta-pulse inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-coral-500/30 transition-all hover:-translate-y-0.5 hover:from-coral-400 hover:to-coral-500 sm:w-auto"
          >
            <Phone className="h-5 w-5" />
            Call {SITE_CONFIG.phoneDisplay} Now
          </a>
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white/20 sm:w-auto"
          >
            Hours &amp; Service Map
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CallerPrepGrid({
  whenToCall,
  whatToHaveReady,
}: {
  whenToCall: string[];
  whatToHaveReady: string[];
}) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-coral-200 bg-coral-50/80 p-6 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral-500 text-white shadow-sm">
            <ShieldAlert className="h-5 w-5" />
          </span>
          <h3 className="font-heading text-lg font-extrabold text-forest-950">
            When Professional Help Is Needed
          </h3>
        </div>
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-800">
          {whenToCall.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-coral-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-forest-200 bg-forest-50/80 p-6 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-700 text-white shadow-sm">
            <ClipboardCheck className="h-5 w-5" />
          </span>
          <h3 className="font-heading text-lg font-extrabold text-forest-950">
            What to Have Ready Before Calling
          </h3>
        </div>
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-800">
          {whatToHaveReady.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-forest-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Reference-style Soft-Tinted Directory & Silos Box
 */
export function RelatedLinksBox({
  title = "Related Services, Locations & Official Resource",
  internalLinks,
  externalLink,
}: {
  title?: string;
  internalLinks: { label: string; href: string; note: string }[];
  externalLink: { label: string; href: string; note: string };
}) {
  return (
    <aside className="rounded-2xl border border-forest-200/80 bg-forest-50/75 p-6 shadow-xs sm:p-8">
      <span className="inline-block rounded-full bg-forest-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest-700">
        Directory &amp; Navigation Silos
      </span>
      <h2 className="mt-2 font-heading text-xl font-extrabold text-forest-950 sm:text-2xl">
        {title}
      </h2>
      <p className="mt-1.5 text-sm text-slate-600">
        Explore connected repair pages across Oxnard and Ventura County, or consult the verified
        official safety and municipal authority below.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {internalLinks.map((item) => (
          <div
            key={item.href}
            className="flex flex-col justify-between rounded-xl border border-forest-200/70 bg-white p-4 transition-all hover:border-forest-500/50 hover:shadow-md"
          >
            <div>
              <Link href={item.href} className="body-link text-sm">
                {item.label}
              </Link>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.note}</p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-forest-700">
              Explore page <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        ))}

        <div className="flex flex-col justify-between rounded-xl border border-coral-200 bg-white p-4 transition-all hover:border-coral-400 hover:shadow-md">
          <div>
            <span className="inline-block rounded-full bg-coral-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-coral-600">
              Official External Authority
            </span>
            <div className="mt-2">
              <a
                href={externalLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="body-link-external text-sm"
              >
                {externalLink.label}
                <ExternalLink className="ml-1 inline h-3.5 w-3.5 align-text-top" />
              </a>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">{externalLink.note}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
