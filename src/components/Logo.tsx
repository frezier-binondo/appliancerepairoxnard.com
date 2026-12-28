import Link from "next/link";
import { Wrench } from "lucide-react";

interface LogoProps {
  variant?: "light" | "dark";
}

export function Logo({ variant = "dark" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className="group inline-flex min-w-0 items-center gap-2.5 focus:outline-none sm:gap-3"
      aria-label="Appliance Repair Oxnard Home"
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-md transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11 ${
          isLight
            ? "bg-forest-700 ring-1 ring-forest-400/30 shadow-black/30"
            : "bg-gradient-to-br from-forest-700 to-forest-900 shadow-forest-900/20"
        }`}
      >
        <Wrench className="h-4 w-4 text-coral-300 sm:h-5 sm:w-5" aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span
          className={`font-heading text-[13px] font-extrabold tracking-tight whitespace-nowrap sm:text-lg ${
            isLight ? "text-white" : "text-forest-950"
          }`}
        >
          Appliance Repair Oxnard
        </span>
        <span
          className={`text-[10px] font-bold tracking-wide whitespace-nowrap sm:text-xs ${
            isLight ? "text-forest-300" : "text-forest-600"
          }`}
        >
          Ventura County Service
        </span>
      </span>
    </Link>
  );
}
