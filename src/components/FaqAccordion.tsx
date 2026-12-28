"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import type { FaqItem } from "@/data/faq";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.id}
            className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
              isOpen
                ? "border-forest-500/50 bg-white shadow-md"
                : "border-slate-200 bg-white hover:border-forest-300"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
            >
              <span className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-forest-800 text-xs font-extrabold text-white">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-heading text-base font-extrabold text-forest-950 sm:text-lg">
                  {item.question}
                </span>
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-forest-600 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-coral-500" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-slate-100 px-5 pb-6 pt-4 sm:px-6 sm:pl-[4.25rem]">
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                    {item.answer}
                  </p>
                  <div className="mt-4">
                    <Link href={item.relatedHref} className="body-link text-sm">
                      {item.relatedLabel}
                      <ArrowRight className="ml-1 inline h-3.5 w-3.5 align-text-bottom" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
