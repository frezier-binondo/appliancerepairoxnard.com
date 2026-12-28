import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, HelpCircle, ExternalLink } from "lucide-react";
import { SITE_CONFIG, IMAGES } from "@/lib/site-config";
import { FAQS } from "@/data/faq";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import {
  CallCtaBanner,
  CallerPrepGrid,
  DirectDispatchCard,
  RelatedLinksBox,
} from "@/components/ConversionBlocks";

export const metadata: Metadata = {
  title: "Appliance Repair FAQs | Appliance Repair Oxnard, CA",
  description:
    "Read 10 clear answers about appliance repair estimates, phone-only scheduling, parts sourcing, brands serviced, safety checks, and Ventura County coverage. Call (805) 292-2849.",
  alternates: {
    canonical: "/faq",
  },
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
      { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_CONFIG.domain}/faq` },
    ],
  };

  return (
    <>
      <JsonLd data={[faqSchema, breadcrumbSchema]} />

      {/* Breadcrumb Bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs font-semibold text-slate-500 sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-forest-700 hover:underline">
            Home
          </Link>
          <span className="mx-2 text-slate-300">&gt;</span>
          <span className="text-forest-900">Frequently Asked Questions</span>
        </div>
      </div>

      {/* Dark Cypress FAQ Hero */}
      <section className="bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-coral-400/30 bg-coral-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-coral-300">
              <HelpCircle className="h-3.5 w-3.5 text-coral-400" /> 10 Straightforward Answers
            </span>

            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Oxnard Appliance Repair Frequently Asked Questions
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Clear, honest answers to the 10 most common questions Oxnard and Ventura County
              homeowners ask before calling{" "}
              <strong className="text-white">{SITE_CONFIG.phoneDisplay}</strong>—covering diagnostic
              visits, parts availability, gas and electrical safety, and our phone-only dispatch
              model.
            </p>

            <div className="mt-7">
              <a
                href={SITE_CONFIG.phoneHref}
                className="cta-pulse inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-7 py-4 text-base font-extrabold text-white shadow-lg transition-all hover:from-coral-400 hover:to-coral-500"
              >
                <Phone className="h-5 w-5" />
                Still Have a Question? Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <Image
                src={IMAGES.technician}
                alt="Appliance technician answering homeowner diagnostic questions in Oxnard"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reference-Style Two-Column FAQ Layout: lg:col-span-8 Accordion + lg:col-span-4 Sticky Dispatch Sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <Reveal>
              <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
                Customer Policy &amp; Service Transparency
              </span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-forest-950 sm:text-3xl">
                10 Essential Questions Answered Before You Book
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                California homeowners have strong consumer protections when hiring residential
                appliance repair technicians—you can review state consumer guidance anytime via the{" "}
                <a
                  href="https://bhgs.dca.ca.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link-external"
                >
                  California Bureau of Household Goods and Services (BHGS)
                  <ExternalLink className="ml-1 inline h-3.5 w-3.5 align-text-top" />
                </a>
                . Below are transparent answers to how our Oxnard team operates every day.
              </p>
            </Reveal>

            <FaqAccordion items={FAQS} />

            <Reveal>
              <CallerPrepGrid
                whenToCall={[
                  "You want direct answers on your exact appliance model without filling out a web form.",
                  "A refrigerator or freezer is losing cold air, or water is leaking onto your floor.",
                  "A gas stove, oven, or clothes dryer shows unsafe heat, ignition delay, or burning odors.",
                  "An error code returns after a simple power cycle and halts normal operation.",
                ]}
                whatToHaveReady={[
                  "Brand and exact model number sticker (inside the door frame or cabinet wall).",
                  "Whether the appliance uses natural gas, propane, or 120V/240V electric power.",
                  "Any flashing error codes and a quick timeline of when the symptom started.",
                  "Your Oxnard or Ventura County address and gate/parking instructions.",
                ]}
              />
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <DirectDispatchCard
              ribbon="ASK DISPATCH DIRECTLY"
              badge="No Chatbots • No Lead Forms"
              title="Speak With Scheduling"
              subtitle="Have a specific question about your model number or route window? Call our Oxnard line directly."
            />
          </aside>
        </div>

        <div className="mt-14 space-y-12">
          <Reveal>
            <RelatedLinksBox
              internalLinks={[
                {
                  label: "All 9 Oxnard Appliance Services",
                  href: "/services",
                  note: "Browse refrigerator, washer, dryer, dishwasher, oven & range silos.",
                },
                {
                  label: "Oxnard & 5 Nearby City Locations",
                  href: "/locations",
                  note: "Check service routes in Ventura, Camarillo, Port Hueneme, Santa Paula & Thousand Oaks.",
                },
                {
                  label: "Refrigerator Repair in Oxnard",
                  href: "/services/refrigerator-repair",
                  note: "Priority diagnostics for warm fridges, water leaks, and ice makers.",
                },
                {
                  label: "Appliance Care Blog Guides",
                  href: "/blog",
                  note: "Read local tips on salt air, hard water, and dryer vent safety.",
                },
                {
                  label: "Contact Us & Oxnard Map",
                  href: "/contact",
                  note: "Phone-only scheduling hours and direct Google Map.",
                },
              ]}
              externalLink={{
                label: "California Bureau of Household Goods and Services (BHGS)",
                href: "https://bhgs.dca.ca.gov/",
                note: "Official California Department of Consumer Affairs resource for appliance service consumers.",
              }}
            />
          </Reveal>

          <Reveal>
            <CallCtaBanner
              heading="Get Direct Answers by Phone in Two Minutes"
              body="No automated chat bots, no lead forms. Call (805) 292-2849 directly to ask about your model, confirm today's Oxnard or Ventura County route window, and schedule a technician."
            />
          </Reveal>
        </div>
      </div>
    </>
  );
}
