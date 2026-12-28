export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  relatedHref: string;
  relatedLabel: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "how-scheduling-works",
    question: "Why is Appliance Repair Oxnard phone-only with no online lead forms?",
    answer:
      "When a refrigerator is warming up or a washing machine is stuck full of water, filling out a web form and waiting hours or days for an email reply only slows everything down. Calling (805) 292-2849 directly connects you with local scheduling immediately. In a two-minute phone call, we verify your Oxnard or Ventura County address, record your exact brand and model number, confirm whether the symptom is an urgent cooling or leak issue, check truck stock for common wear parts, and give you a clear arrival window on the spot.",
    relatedHref: "/contact",
    relatedLabel: "View Contact & Phone Dispatch Hours",
  },
  {
    id: "diagnostic-fee-and-estimates",
    question: "How do diagnostic visits and repair estimates work?",
    answer:
      "Every service call begins with a thorough on-site diagnostic inspection using electrical multimeters, amp clamps, and temperature probes—never guesswork. We disclose our standard diagnostic fee clearly over the phone before you book so there are zero surprises. Once our technician identifies the root cause, you receive a clear, itemized explanation of the failed component, expected part availability, and total repair price before any repair work proceeds. If you decide not to move forward with the repair, you only owe the diagnostic visit fee.",
    relatedHref: "/services",
    relatedLabel: "Explore All 9 Appliance Repair Services",
  },
  {
    id: "what-to-have-ready",
    question: "What information should I have ready before calling (805) 292-2849?",
    answer:
      "Having four quick details handy speeds up your call and helps our technician arrive prepared: (1) your appliance brand and exact model number (typically printed on a sticker inside the fridge wall, around the washer/dryer/oven door frame, or underneath a cooktop), (2) whether a cooking or drying unit is gas or electric, (3) any alphanumeric error codes, leaks, or unusual noises you observed, and (4) any HOA gate code, stacked-closet setup, or parking notes at your Oxnard or Ventura County address.",
    relatedHref: "/services/refrigerator-repair",
    relatedLabel: "See Refrigerator Diagnostic Checklist",
  },
  {
    id: "areas-served",
    question: "Which cities and neighborhoods around Oxnard do you serve?",
    answer:
      "Our local dispatch is centered in Oxnard—covering Channel Islands Harbor, Oxnard Shores, Silver Strand, Hollywood Beach, RiverPark, Rose Park, Fremont North, Southwinds, and El Rio (ZIPs 93030–93036). From Oxnard, our technicians also run dedicated residential routes across five nearby Ventura County markets: Ventura (93001, 93003, 93004), Camarillo (93010, 93012), Port Hueneme (93041), Santa Paula (93060), and Thousand Oaks / Newbury Park (91360, 91362, 91320).",
    relatedHref: "/locations",
    relatedLabel: "View Oxnard & 5 Nearby City Service Areas",
  },
  {
    id: "brands-serviced",
    question: "Which residential appliance brands do your technicians repair?",
    answer:
      "We service the vast majority of major residential kitchen and laundry brands found in Ventura County homes, including Whirlpool, LG, Samsung, GE Appliances, Maytag, KitchenAid, Frigidaire, Bosch, Kenmore, Electrolux, Amana, Speed Queen, JennAir, Sub-Zero, Thermador, Viking, and Miele. Because parts availability varies on older or specialty models, giving us your exact model number on the phone allows us to verify serviceability and part sourcing before dispatching.",
    relatedHref: "/services/oven-repair",
    relatedLabel: "Check Built-In & Standard Oven Repair",
  },
  {
    id: "parts-and-oem-sourcing",
    question: "Do technicians carry replacement parts on the truck, or do parts have to be ordered?",
    answer:
      "Our service vehicles stock high-frequency residential wear items such as gas oven igniters, dryer thermal fuses, heating elements, belts, rollers, common drain pumps, water inlet valves, and refrigerator start relays so many straightforward repairs can be completed during the first visit. For model-specific control boards, specialty built-in sensors, door gaskets, or glass cooktop panels, we order genuine OEM-grade components from regional distributors and schedule a prompt return visit as soon as the part arrives.",
    relatedHref: "/services/dryer-repair",
    relatedLabel: "Read About Dryer Heating & Wear Parts",
  },
  {
    id: "repair-vs-replace",
    question: "Will your technician tell me honestly if an appliance is not worth repairing?",
    answer:
      "Yes—always. After testing your machine, we review the exact repair cost alongside the appliance's age, overall cabinet condition, and installation type. For example, replacing a failed bake igniter or evaporator fan on a quality six-year-old built-in appliance is almost always smart. Conversely, if a twelve-year-old budget freestanding unit has a sealed-system internal refrigerant leak or major structural drum damage, we will tell you straight up so you can put your money toward a replacement instead.",
    relatedHref: "/blog/repair-or-replace-major-home-appliances",
    relatedLabel: "Read Our Repair or Replace Guide",
  },
  {
    id: "urgent-safety-situations",
    question: "When should I unplug an appliance or shut off gas/water before help arrives?",
    answer:
      "Safety always comes before diagnostics. If you smell natural gas (sulfur/rotten-egg odor), do not flip light switches or attempt repairs—leave the area and contact SoCalGas immediately. If you see electrical sparks, smell burning plastic, or have water leaking actively near electrical outlets or onto hardwood flooring, turn off the local water shutoff valve or circuit breaker right away. Otherwise—for issues like a warming refrigerator or an error code—leaving the unit powered helps the technician inspect live fault codes and frost patterns.",
    relatedHref: "/services/stove-range-repair",
    relatedLabel: "See Gas Stove & Range Safety Checklist",
  },
  {
    id: "stacked-and-builtin-units",
    question: "Can you repair stacked condo washers/dryers and built-in kitchen appliances?",
    answer:
      "Yes. Many condos and townhomes in Oxnard, Port Hueneme, Ventura, and Camarillo have stacked laundry towers inside hallway closets, as well as built-in wall ovens, counter-depth refrigerators, and island cooktops fitted into stone countertops. Just let our scheduler know during your phone call if a unit is stacked, panel-ready, or built into tight millwork so the technician arrives prepared with padded floor protection and proper lifting tools.",
    relatedHref: "/services/washer-dryer-repair",
    relatedLabel: "Learn About Stacked Washer & Dryer Repair",
  },
  {
    id: "coastal-and-hard-water-wear",
    question: "Why do Oxnard appliances experience frequent mineral buildup and coastal corrosion?",
    answer:
      "Oxnard combines two demanding local environmental factors: salty coastal marine air blowing inland from Channel Islands Harbor and mineral-rich municipal water supplies across Ventura County. Coastal dampness accelerates rust on exposed garage terminals and forces refrigerator defrost heaters to work harder, while calcium deposits gradually restrict dishwasher spray arms, heating elements, and washer inlet screens. Routine coil vacuuming, monthly citric-acid descaling, and prompt gasket repairs dramatically extend appliance life.",
    relatedHref: "/blog/hard-water-dishwasher-washer-oxnard",
    relatedLabel: "Read Our Oxnard Hard Water Maintenance Blog",
  },
];
