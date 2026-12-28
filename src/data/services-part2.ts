import { IMAGES } from "@/lib/site-config";
import type { ServiceData } from "./services-types";

export const SERVICES_PART_2: ServiceData[] = [
  {
    slug: "oven-repair",
    name: "Oven Repair",
    shortName: "Oven",
    metaTitle: "Oven Repair in Oxnard, CA",
    metaDescription:
      "Oven not heating, baking unevenly, or showing error codes in Oxnard, CA? Call (805) 292-2849 for gas and electric oven repair across Ventura County.",
    primaryKeyword: "oven repair Oxnard",
    secondaryKeywords: [
      "oven not heating",
      "electric oven repair",
      "gas oven repair",
      "wall oven repair",
    ],
    heroHeadline: "Oven Repair in Oxnard, CA",
    heroSubheadline:
      "Dependable gas and electric oven diagnostics for weak igniters, burned-out bake elements, inaccurate temperatures, locked doors, and wall-oven control faults in Oxnard.",
    heroImage: IMAGES.oven,
    heroImageAlt: "Built-in modern kitchen oven ready for accurate baking temperatures",
    cardSummary:
      "Gas bake igniters, electric bake/broil elements, temperature sensors, thermal cut-offs, door hinges, and control boards for single, double, and wall ovens.",
    symptoms: [
      {
        title: "Gas Oven Takes Forever to Preheat or Won't Ignite",
        detail:
          "Weak silicon-carbide bake igniters are the number-one gas oven failure—they may still glow orange yet draw too little electrical current to open the gas safety valve.",
      },
      {
        title: "Electric Oven Won't Bake or Only Broils",
        detail:
          "A blistered or open lower bake element, failed relay on the electronic control board, or tripped high-limit thermal fuse stops cavity heating.",
      },
      {
        title: "Baked Goods Burn on One Side or Undercook",
        detail:
          "Drifting RTD temperature probes, stalled convection fan motors, or warped door hinges leaking cavity heat cause wide temperature swings.",
      },
      {
        title: "Oven Door Stuck Locked After Self-Clean",
        detail:
          "High-heat self-cleaning cycles routinely stress thermal cut-offs and motorized door latch switches, leaving the cavity locked shut or completely dead.",
      },
    ],
    sections: [
      {
        heading: "Why Gas & Electric Ovens Lose Heating Accuracy Over Time",
        image: IMAGES.kitchenStainless,
        imageAlt: "Modern stainless steel kitchen with built-in cooking appliances",
        paragraphs: [
          [
            {
              type: "text",
              content:
                "Whether you bake weekly family dinners in Oxnard's Rose Park or host holiday gatherings in a RiverPark kitchen with double built-in wall ovens, consistent cavity heat matters. Inside a gas oven, the bake igniter ages gradually every time the burner cycles on and off. Eventually it draws 2.6 or 2.8 amps instead of the 3.2+ amps required to open the bi-metal gas safety valve—causing delayed ignition, faint unburned gas odor, or total failure to heat. Inside an electric wall oven, hidden bake elements tucked beneath the oven floor and high-wattage relays on the control board endure extreme thermal cycling, especially if the self-clean cycle has been used frequently.",
            },
          ],
          [
            {
              type: "text",
              content:
                "Because cooking appliances involve either natural gas lines or 240-volt high-current electrical circuits, guesswork is never worth the risk. Manufacturers publish helpful basic error-code and calibration references—such as the ",
            },
            {
              type: "link",
              content: "GE Appliances official range and oven support hub",
              href: "https://www.geappliances.com/ge/service-and-support/ranges-ovens-cooktops.htm",
              external: true,
            },
            {
              type: "text",
              content:
                "—that can help homeowners confirm simple settings like Sabbath mode or control lock before scheduling service. When the problem is an internal igniter, element, sensor, or relay, calling a trained technician protects both your appliance and your household. If your range's surface burners are also clicking or failing to light, review our ",
            },
            {
              type: "link",
              content: "stove and range repair service",
              href: "/services/stove-range-repair",
            },
            {
              type: "text",
              content: " or dedicated ",
            },
            {
              type: "link",
              content: "cooktop repair page",
              href: "/services/cooktop-repair",
            },
            {
              type: "text",
              content: ".",
            },
          ],
        ],
      },
      {
        heading: "Precision Testing for Built-In Wall Ovens and Freestanding Ranges",
        image: IMAGES.technician,
        imageAlt: "Technician performing multimeter testing on an oven circuit",
        paragraphs: [
          [
            {
              type: "text",
              content:
                "During an Oxnard oven diagnostic visit, our technician uses an amp clamp to measure live gas igniter draw rather than guessing by brightness alone, measures RTD temperature sensor resistance at room temperature against manufacturer ohmic tables, and verifies actual cavity temperature swings with a digital thermocouple. On electric ovens, we verify full 240V supply, inspect element terminals for heat discoloration, and test cooling blower fans that protect wall-oven electronics inside tight cabinetry.",
            },
          ],
          [
            {
              type: "text",
              content:
                "Many Oxnard homeowners hesitate before repairing a built-in wall oven because replacing one often requires costly cabinet carpentry when cutout dimensions no longer match modern models. In most cases, replacing a bake igniter, hidden bake element, thermal fuse, temperature sensor, or convection fan restores factory performance cleanly without touching your kitchen millwork. Read more about evaluating repair lifespan in our ",
            },
            {
              type: "link",
              content: "repair vs. replace homeowner guide",
              href: "/blog/repair-or-replace-major-home-appliances",
            },
            {
              type: "text",
              content: ".",
            },
          ],
        ],
        bullets: [
          "Gas bake and broil igniter amp-draw testing and safety valve verification",
          "Hidden and exposed electric bake/broil element resistance testing",
          "RTD oven temperature sensor calibration and convection fan motor repair",
          "Door lock latch, hinge tension, gasket seal, and cooling blower service",
        ],
      },
      {
        heading: "Local Coverage Across Oxnard, Camarillo & Ventura",
        paragraphs: [
          [
            {
              type: "text",
              content:
                "We dispatch directly from Oxnard to kitchens in ",
            },
            {
              type: "link",
              content: "Ventura",
              href: "/locations/ventura",
            },
            {
              type: "text",
              content: ", ",
            },
            {
              type: "link",
              content: "Camarillo",
              href: "/locations/camarillo",
            },
            {
              type: "text",
              content:
                ", Port Hueneme, Santa Paula, and Thousand Oaks. If your oven failed just ahead of a busy week or family dinner, skip slow contact forms and call (805) 292-2849 directly—or check our ",
            },
            {
              type: "link",
              content: "service FAQ",
              href: "/faq",
            },
            {
              type: "text",
              content: " to see how diagnostic visits and parts ordering work.",
            },
          ],
        ],
      },
    ],
    whenToCall: [
      "You smell persistent unburned gas when trying to preheat—turn off the oven and ventilate immediately.",
      "The oven takes 25+ minutes to reach 350°F or stalls far below the set temperature.",
      "An electric element sparks, glows brightly in only one spot, or shows visible cracks/blisters.",
      "Error codes (such as F1, F3, F7, F9, or E1) flash on the clock display or the door locks shut.",
      "The cooling fan on a built-in wall oven stops running or screeches loudly during baking.",
    ],
    whatToHaveReady: [
      "Whether your oven is gas, electric, dual-fuel, freestanding, or a single/double built-in wall oven.",
      "Brand and model tag (usually on the frame behind the oven door or along the bottom storage drawer rail).",
      "Whether broil still works when bake does not (a very helpful diagnostic clue!).",
      "Any error code displayed and whether the issue started right after using the self-clean cycle.",
      "Clear countertop and floor space directly in front of the oven.",
    ],
    brandsNote:
      "We repair gas, electric, and dual-fuel ovens from GE, Whirlpool, KitchenAid, Frigidaire, Samsung, LG, Maytag, Bosch, Thermador, Viking, Wolf, and JennAir.",
    faqs: [
      {
        question: "Why did my oven completely die right after running Self-Clean?",
        answer:
          "Self-clean cycles push cavity temperatures close to 850°F–900°F. If the internal cooling fan is sluggish or airflow is tight, the one-time high-limit thermal fuse trips to protect your cabinetry and wiring, cutting power until the fuse and cooling path are serviced.",
      },
      {
        question: "If my gas oven igniter glows orange, can it still be bad?",
        answer:
          "Yes. An igniter can glow visibly orange yet lack enough electrical amperage to trigger the gas safety valve open. Measuring exact amp draw with a meter confirms whether the igniter has weakened.",
      },
      {
        question: "Why does my electric oven work on Broil but not Bake?",
        answer:
          "Bake and broil use separate heating elements and separate relays on the control board. When broil heats normally but bake stays cold, the lower bake element or its dedicated relay is usually the culprit.",
      },
    ],
    internalLinks: [
      {
        label: "Stove & Range Repair in Oxnard",
        href: "/services/stove-range-repair",
        note: "Gas burner ignition, spark modules, and dual-fuel range service.",
      },
      {
        label: "Cooktop Repair in Oxnard",
        href: "/services/cooktop-repair",
        note: "Gas, radiant glass, and induction countertop cooking units.",
      },
      {
        label: "Repair or Replace Appliance Guide",
        href: "/blog/repair-or-replace-major-home-appliances",
        note: "When fixing a built-in wall oven makes far more sense than remodeling.",
      },
      {
        label: "Camarillo Appliance Repair",
        href: "/locations/camarillo",
        note: "Dedicated Ventura County service routes in Camarillo.",
      },
      {
        label: "Appliance Repair FAQs",
        href: "/faq",
        note: "Transparent answers about estimates, parts, and service visits.",
      },
    ],
    externalLink: {
      label: "GE Appliances Range & Oven Support",
      href: "https://www.geappliances.com/ge/service-and-support/ranges-ovens-cooktops.htm",
      note: "Official manufacturer troubleshooting, temperature calibration, and owner manuals.",
    },
  },
  {
    slug: "stove-range-repair",
    name: "Stove & Range Repair",
    shortName: "Stove & Range",
    metaTitle: "Stove & Range Repair in Oxnard, CA",
    metaDescription:
      "Gas stove clicking constantly, burner not lighting, or electric range heating issues in Oxnard, CA? Call (805) 292-2849 for local Ventura County range repair.",
    primaryKeyword: "stove and range repair Oxnard",
    secondaryKeywords: [
      "gas stove repair",
      "electric stove repair",
      "range repair",
      "stove burner not lighting",
    ],
    heroHeadline: "Stove & Range Repair in Oxnard, CA",
    heroSubheadline:
      "Reliable repair for gas, electric, and dual-fuel kitchen ranges—fixing relentless burner clicking, weak flames, dead radiant elements, and temperature switch failures.",
    heroImage: IMAGES.stoveRange,
    heroImageAlt: "Modern kitchen gas range and stainless steel cooking surface",
    cardSummary:
      "Surface spark modules, burner igniter switches, gas regulators, radiant glass elements, infinite heat switches, and dual-fuel range diagnostics.",
    symptoms: [
      {
        title: "Gas Burners Click Nonstop Even When Turned Off",
        detail:
          "Boil-overs or cleaning sprays frequently short out moisture-sensitive spark switches beneath the control knobs, locking the spark module into continuous clicking.",
      },
      {
        title: "Surface Burner Sparks Weakly or Never Lights",
        detail:
          "Cracked ceramic electrodes, clogged brass burner ports, failing spark modules, or faulty burner valves interrupt smooth ignition.",
      },
      {
        title: "Electric Coil or Glass Radiant Burner Stuck on High",
        detail:
          "Welded contacts inside an infinite heat switch cause a burner to scorch pans on full power regardless of where the knob is turned.",
      },
      {
        title: "Yellow Tipped Flames or Uneven Gas Flame Ring",
        detail:
          "Misaligned burner caps, grease-blocked ports, or an aging gas pressure regulator affect combustion quality and cooking control.",
      },
    ],
    sections: [
      {
        heading: "Safe, Accurate Gas & Electric Range Repair in Oxnard Kitchens",
        image: IMAGES.heroKitchen,
        imageAlt: "Bright residential kitchen featuring a modern stove and range",
        paragraphs: [
          [
            {
              type: "text",
              content:
                "A stove and range sits at the center of daily home cooking across Oxnard—from freestanding gas ranges in Fremont North and El Rio to pro-style dual-fuel 36-inch ranges in custom Channel Islands Harbor kitchens. When a surface burner refuses to light, clicks endlessly after wiping down the control panel, or scorches every pan because an electric switch stuck on high, cooking becomes frustrating and potentially hazardous.",
            },
          ],
          [
            {
              type: "text",
              content:
                "Gas appliance safety always comes first. Before attempting any cleaning or troubleshooting around a gas stove, homeowners should review ",
            },
            {
              type: "link",
              content: "SoCalGas natural gas appliance safety guidelines",
              href: "https://www.socalgas.com/stay-safe/safety-and-prevention/natural-gas-appliance-safety",
              external: true,
            },
            {
              type: "text",
              content:
                ", which outline proper flame appearance (crisp blue flames rather than lazy yellow ones) and immediate steps to take if you ever detect a sulfur or rotten-egg gas smell. For mechanical, ignition, and electrical failures where gas supply is safe, our technicians provide thorough in-home diagnostics across ",
            },
            {
              type: "link",
              content: "Oxnard and nearby Ventura County neighborhoods",
              href: "/locations",
            },
            {
              type: "text",
              content: ".",
            },
          ],
        ],
      },
      {
        heading: "Solving Surface Ignition, Dual-Fuel & Control Problems",
        image: IMAGES.cooktop,
        imageAlt: "Close-up of clean kitchen cooking range and countertop",
        paragraphs: [
          [
            {
              type: "text",
              content:
                "Dual-fuel ranges combine gas surface burners with an electric convection oven cavity—meaning they require diagnostic proficiency across both gas ignition components and 240-volt heating circuits. On gas stove tops, we inspect individual burner switch harnesses, test spark module output leads, check ceramic igniter electrodes for hairline cracks that ground spark prematurely, and verify burner valve shutoff integrity.",
            },
          ],
          [
            {
              type: "text",
              content:
                "On smooth-top electric ranges, lifting the glass ceran top requires careful handling to protect the perimeter trim and glass surface. Underneath, we test dual-zone radiant elements, element thermal limiters, infinite switches, and main terminal blocks. If the cooking problem is isolated specifically inside the baking cavity below, see our dedicated ",
            },
            {
              type: "link",
              content: "Oxnard oven repair service",
              href: "/services/oven-repair",
            },
            {
              type: "text",
              content:
                ", or if you have a standalone countertop burner deck, visit our ",
            },
            {
              type: "link",
              content: "cooktop repair page",
              href: "/services/cooktop-repair",
            },
            {
              type: "text",
              content: ".",
            },
          ],
        ],
        bullets: [
          "Spark module, igniter switch harness, and ceramic electrode replacement",
          "Gas burner valve, orifice alignment, and pressure regulator inspection",
          "Glass-top radiant element, limiter, and infinite control switch diagnostics",
          "Dual-fuel 240V terminal block, control relay, and oven cavity coordination",
        ],
      },
      {
        heading: "Direct Phone Scheduling for Oxnard & Nearby Markets",
        paragraphs: [
          [
            {
              type: "text",
              content:
                "Whether you are calling from Oxnard, ",
            },
            {
              type: "link",
              content: "Santa Paula",
              href: "/locations/santa-paula",
            },
            {
              type: "text",
              content: ", or ",
            },
            {
              type: "link",
              content: "Thousand Oaks",
              href: "/locations/thousand-oaks",
            },
            {
              type: "text",
              content:
                ", our phone-only dispatch lets you describe your range type (freestanding, slide-in, pro-style, gas, or electric) in sixty seconds so we come prepared. Have your model number ready and call (805) 292-2849, or review our ",
            },
            {
              type: "link",
              content: "Contact & Dispatch guidelines",
              href: "/contact",
            },
            {
              type: "text",
              content: " before dialing.",
            },
          ],
        ],
      },
    ],
    whenToCall: [
      "You smell gas when all knobs are turned completely off—evacuate, do not flip switches, and contact SoCalGas immediately.",
      "Burner igniters click continuously for hours after a spill or cleaning.",
      "An electric burner heats to maximum cherry-red glow even when set to Low or Simmer.",
      "Multiple burners stop sparking or electric elements go completely dead at once.",
      "Control knobs feel jammed, loose, or fail to shut a burner down cleanly.",
    ],
    whatToHaveReady: [
      "Whether your range is all-gas, all-electric (coil or glass top), or dual-fuel.",
      "Brand and model number (usually found on the lower drawer frame or behind the oven door rim).",
      "Which exact burners are affected (front-left, rear-right, or all burners) and whether the oven works.",
      "Whether any boil-over or heavy liquid cleaning happened right before the symptom began.",
      "Confirmation of whether the range is standard 30-inch or pro-style 36–48-inch.",
    ],
    brandsNote:
      "We service freestanding, slide-in, and pro-style ranges from GE, Whirlpool, KitchenAid, Samsung, LG, Frigidaire, Bosch, Viking, Thermador, Wolf, and JennAir.",
    faqs: [
      {
        question: "Why won't my gas stove stop clicking after I cleaned the knobs?",
        answer:
          "Water or degreasing spray frequently seeps down the control valve shafts into the small spark ignition switches. Sometimes unplugging the stove for 24–48 hours lets moisture evaporate; if clicking resumes once plugged back in, the switch harness needs replacement.",
      },
      {
        question: "Why does one burner refuse to light while the other three work fine?",
        answer:
          "If you hear clicking at the working burners but see no spark at the problem burner, the issue is usually a cracked ceramic igniter electrode, detached spark wire, or a single failed channel on the spark module.",
      },
      {
        question: "Can a cracked glass stove top be repaired?",
        answer:
          "A cracked ceramic glass cooktop panel cannot be patched safely because heat expansion can worsen cracks and expose live heating coils. The entire glass top assembly must be replaced—call us with your model number so we can check OEM glass availability.",
      },
    ],
    internalLinks: [
      {
        label: "Oven Repair in Oxnard",
        href: "/services/oven-repair",
        note: "Bake igniter, electric element, and temperature sensor diagnostics.",
      },
      {
        label: "Cooktop Repair Services",
        href: "/services/cooktop-repair",
        note: "Dedicated countertop gas, radiant, and induction cooktop service.",
      },
      {
        label: "Santa Paula Service Area",
        href: "/locations/santa-paula",
        note: "Local appliance service serving Santa Paula homes.",
      },
      {
        label: "Thousand Oaks Service Area",
        href: "/locations/thousand-oaks",
        note: "Ventura County dispatch for Thousand Oaks kitchens.",
      },
      {
        label: "Contact & Phone Scheduling",
        href: "/contact",
        note: "Direct phone line (805) 292-2849 with no web forms.",
      },
    ],
    externalLink: {
      label: "SoCalGas Natural Gas Appliance Safety",
      href: "https://www.socalgas.com/stay-safe/safety-and-prevention/natural-gas-appliance-safety",
      note: "Official Southern California Gas Company guidance on safe range flames and gas odor response.",
    },
  },
  {
    slug: "freezer-repair",
    name: "Freezer Repair",
    shortName: "Freezer",
    metaTitle: "Freezer Repair in Oxnard, CA",
    metaDescription:
      "Upright or chest freezer not freezing, frosting over, or warming up in Oxnard, CA? Call (805) 292-2849 for local Ventura County freezer diagnostics.",
    primaryKeyword: "freezer repair Oxnard",
    secondaryKeywords: [
      "freezer not freezing",
      "chest freezer repair",
      "upright freezer repair",
      "garage freezer repair",
    ],
    heroHeadline: "Freezer Repair in Oxnard, CA",
    heroSubheadline:
      "Rapid diagnostics for upright, chest, built-in, and garage-ready freezers experiencing warming temperatures, heavy frost buildup, loud fans, or door gasket leaks.",
    heroImage: IMAGES.freezer,
    heroImageAlt: "Residential kitchen cooling and freezer storage setup",
    cardSummary:
      "Thermostats, defrost heaters, evaporator fans, door seals, start relays, and compressor diagnostics for upright, chest, and column freezers.",
    symptoms: [
      {
        title: "Frozen Food Turning Soft or Melting Above 0°F",
        detail:
          "Caused by a failing evaporator fan, bad thermostat or thermistor, weak compressor start relay, or sealed-system cooling decline.",
      },
      {
        title: "Thick White Frost Covering Shelves and Back Panel",
        detail:
          "Warm humid air sneaking past a torn magnetic door gasket—or a failed automatic defrost heater/timer—coats coils until cold airflow stops.",
      },
      {
        title: "Freezer Runs Constantly Without Shutting Off",
        detail:
          "Dust-choked condenser coils, high garage ambient temperatures in summer, or a stuck temperature control force nonstop compressor run time.",
      },
      {
        title: "High-Temperature Alarm Beeping Intermittently",
        detail:
          "Built-in upright and column freezers trigger alerts when internal sensors drift above safe thresholds due to door ajar switches or cooling faults.",
      },
    ],
    sections: [
      {
        heading: "Protecting Bulk Frozen Food in Oxnard & Garage Installations",
        image: IMAGES.modernFridge,
        imageAlt: "Modern stainless steel refrigerator and freezer unit",
        paragraphs: [
          [
            {
              type: "text",
              content:
                "Many Oxnard families keep a secondary upright or chest freezer in the garage or laundry room stocked with bulk meats, coastal catch, and weekly meal prep. Yet garage environments present unique challenges across Ventura County: warm summer afternoons inland toward Camarillo and Santa Paula raise ambient heat around condenser coils, while salty marine dampness near Port Hueneme and Oxnard Shores accelerates corrosion on exposed relay terminals and copper tubing.",
            },
          ],
          [
            {
              type: "text",
              content:
                "When a standalone freezer stops holding 0°F, time is critical. According to ",
            },
            {
              type: "link",
              content: "FoodSafety.gov freezer thawing and outage guidance",
              href: "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage",
              external: true,
            },
            {
              type: "text",
              content:
                ", a completely full, unopened freezer keeps food safely frozen for roughly 48 hours (and about 24 hours if half-full), making rapid phone scheduling essential. Calling (805) 292-2849 lets us triage active freezer failures quickly across ",
            },
            {
              type: "link",
              content: "our Oxnard and Ventura County coverage area",
              href: "/locations",
            },
            {
              type: "text",
              content:
                ". If your freezer compartment is attached to a kitchen refrigerator, see our ",
            },
            {
              type: "link",
              content: "Oxnard refrigerator repair service",
              href: "/services/refrigerator-repair",
            },
            {
              type: "text",
              content: " as well.",
            },
          ],
        ],
      },
      {
        heading: "How We Diagnose Upright, Chest & Built-In Column Freezers",
        image: IMAGES.technician,
        imageAlt: "Technician testing freezer compressor start relay and thermostat",
        paragraphs: [
          [
            {
              type: "text",
              content:
                "Frost-free upright freezers rely on a synchronized defrost cycle—combining a timer or electronic board, defrost bi-metal thermostat, and calrod/glass heating element—to melt away frost every 8 to 12 hours of compressor runtime. When any link in that circuit fails, ice seals off the evaporator fins, choking airflow while the compressor runs hot. Chest freezers, on the other hand, use static wall coils and mechanical cold controls; they rarely suffer defrost heater failures, so warming symptoms point more directly toward cold-control thermostats, start relays, door seal air leaks, or sealed-system wear.",
            },
          ],
          [
            {
              type: "text",
              content:
                "Our technician inspects door gasket seal contact all the way around the perimeter, checks condenser coil airflow, tests compressor start/overload relays, and measures evaporator frost coverage. If a unit has a non-economical internal cabinet refrigerant leak (common on older budget chest freezers with foamed-in wall tubing), we tell you honestly during diagnosis rather than recommending a costly dead-end repair. For more guidance on making smart repair decisions, see our ",
            },
            {
              type: "link",
              content: "repair vs. replace appliance article",
              href: "/blog/repair-or-replace-major-home-appliances",
            },
            {
              type: "text",
              content: " and our ",
            },
            {
              type: "link",
              content: "coastal cooling maintenance tips",
              href: "/blog/coastal-salt-air-refrigerator-care-oxnard",
            },
            {
              type: "text",
              content: ".",
            },
          ],
        ],
        bullets: [
          "Frost-free upright defrost heater, bi-metal thermostat, and control board testing",
          "Compressor start relay, overload protector, and run-capacitor verification",
          "Evaporator fan motor replacement and air-duct ice blockage clearing",
          "Magnetic door gasket inspection and cabinet leveling for airtight closure",
        ],
      },
      {
        heading: "Fast Service Across Oxnard, Port Hueneme & Ventura",
        paragraphs: [
          [
            {
              type: "text",
              content:
                "We service upright, chest, drawer, and built-in column freezers across Oxnard, ",
            },
            {
              type: "link",
              content: "Port Hueneme",
              href: "/locations/port-hueneme",
            },
            {
              type: "text",
              content: ", ",
            },
            {
              type: "link",
              content: "Ventura",
              href: "/locations/ventura",
            },
            {
              type: "text",
              content:
                ", Camarillo, Santa Paula, and Thousand Oaks. Keep the door closed until our technician arrives and call (805) 292-2849 directly for priority cooling scheduling.",
            },
          ],
        ],
      },
    ],
    whenToCall: [
      "Ice cream turns soft or frozen packages feel pliable on upper shelves.",
      "Thick frost or solid ice sheets build up rapidly inside a frost-free upright freezer.",
      "The high-temperature alarm sounds or the digital display climbs above 10°F.",
      "The compressor clicks repeatedly without starting, or the exterior walls feel unusually hot.",
      "Puddles form around the base of a garage or kitchen freezer.",
    ],
    whatToHaveReady: [
      "Whether it is an upright frost-free, manual-defrost chest, or built-in column freezer.",
      "Brand and model tag (inside the upper interior wall or on the rear cabinet plate).",
      "Whether the freezer is located inside a climate-controlled room or a garage.",
      "Whether the outlet is on a GFCI circuit (verify the GFCI reset button hasn't tripped first!).",
      "Approximate age of the freezer and how long temperatures have been rising.",
    ],
    brandsNote:
      "We diagnose and repair residential freezers from Frigidaire, Whirlpool, GE, Maytag, Kenmore, Amana, Sub-Zero, Thermador, Bosch, and Electrolux.",
    faqs: [
      {
        question: "Why did my garage freezer stop cooling during a hot or cold snap?",
        answer:
          "Standard freezers are calibrated for indoor room temperatures (roughly 55°F–95°F). Unless a model is specifically rated 'garage-ready,' extreme garage heat stresses the compressor, while chilly winter nights can trick the thermostat into shutting off too long.",
      },
      {
        question: "Should I defrost the freezer completely before the technician arrives?",
        answer:
          "If it is a frost-free upright freezer, leave it plugged in unless water is leaking near wiring—seeing the frost pattern helps confirm whether the issue is defrost-related or sealed-system related.",
      },
      {
        question: "Why is my freezer tripping the garage GFCI outlet?",
        answer:
          "Garage GFCI outlets can nuisance-trip as compressor motors age or when moisture enters a defrost heater sheathing. Testing insulation resistance determines whether the freezer component or the wall GFCI is at fault.",
      },
    ],
    internalLinks: [
      {
        label: "Refrigerator Repair in Oxnard",
        href: "/services/refrigerator-repair",
        note: "Full kitchen fridge cooling, water line, and ice maker diagnostics.",
      },
      {
        label: "Coastal Refrigerator & Cooling Care Blog",
        href: "/blog/coastal-salt-air-refrigerator-care-oxnard",
        note: "Protecting coils and cooling components in Oxnard's marine climate.",
      },
      {
        label: "Repair or Replace Appliance Guide",
        href: "/blog/repair-or-replace-major-home-appliances",
        note: "Smart criteria for deciding when to repair an older freezer.",
      },
      {
        label: "Port Hueneme Service Area",
        href: "/locations/port-hueneme",
        note: "Local dispatch for coastal Port Hueneme homes.",
      },
      {
        label: "Ventura Service Area",
        href: "/locations/ventura",
        note: "Fast residential cooling diagnostics across Ventura.",
      },
    ],
    externalLink: {
      label: "FoodSafety.gov Freezer Thawing & Outage Safety",
      href: "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage",
      note: "Official USDA/FDA guidance on safely keeping or discarding thawing frozen food.",
    },
  },
  {
    slug: "cooktop-repair",
    name: "Cooktop Repair",
    shortName: "Cooktop",
    metaTitle: "Cooktop Repair in Oxnard, CA",
    metaDescription:
      "Gas, electric glass, or induction cooktop not heating or sparking in Oxnard, CA? Call (805) 292-2849 for countertop cooktop diagnostics in Ventura County.",
    primaryKeyword: "cooktop repair Oxnard",
    secondaryKeywords: [
      "induction cooktop repair",
      "electric cooktop repair",
      "gas cooktop repair",
      "cooktop burner repair",
    ],
    heroHeadline: "Cooktop Repair in Oxnard, CA",
    heroSubheadline:
      "Dedicated diagnostics for built-in gas, smooth-top radiant electric, and magnetic induction cooktops across Oxnard and Ventura County kitchens.",
    heroImage: IMAGES.cooktop,
    heroImageAlt: "Sleek built-in kitchen cooktop installed in a stone countertop",
    cardSummary:
      "Induction power modules, touch-glass controls, gas spark modules, radiant heating zones, simmer controllers, and downdraft cooktop diagnostics.",
    symptoms: [
      {
        title: "Induction Zone Flashes Pan Error or Shuts Down",
        detail:
          "Often caused by overheating inverter cooling fans, failed IGBT power boards, or mismatched magnetic cookware triggering fault codes.",
      },
      {
        title: "Radiant Glass Burner Cycles Erratically or Never Glows",
        detail:
          "Open ribbon heating elements, tripped glass-surface thermal limiters, or bad touch-control relays stop zones from heating evenly.",
      },
      {
        title: "Gas Cooktop Clicks Continuously or Won't Hold Simmer",
        detail:
          "Damp spark ignition switches, faulty re-ignition modules, or sticking simmer potentiometers disrupt low-heat flame stability.",
      },
      {
        title: "Touchpad Unresponsive or Half of the Cooktop Is Dead",
        detail:
          "Loss of one 120V power leg, moisture under the user interface board, or a failed power relay board disables paired burner zones.",
      },
    ],
    sections: [
      {
        heading: "Built-In Cooktop Expertise Without Countertop Headaches",
        image: IMAGES.stoveRange,
        imageAlt: "Built-in gas and electric kitchen cooking deck",
        paragraphs: [
          [
            {
              type: "text",
              content:
                "Built-in cooktops set into quartz, granite, or marble islands are a signature feature of modern kitchens across Oxnard's RiverPark, Oxnard Shores, Camarillo, and Thousand Oaks. Unlike a freestanding range that slides cleanly away from the wall, a drop-in gas, electric radiant, or induction cooktop is fitted into a precise stone cutout above drawers or a built-in wall oven. Replacing a cooktop often means hunting for an exact cutout match or paying a stone fabricator to modify expensive countertops—which is why accurate component-level repair is almost always the preferred first choice.",
            },
          ],
          [
            {
              type: "text",
              content:
                "Modern induction and touch-glass cooktops pack sophisticated power electronics directly beneath the glass deck. Adequate under-counter ventilation is critical: if utensils or drawer dividers crowd the cooling intake vents beneath an induction unit, power modules overheat and throw fault codes. Homeowners can check brand-specific ventilation clearances and cookware requirements via resources like the ",
            },
            {
              type: "link",
              content: "Bosch Home Appliances official owner support center",
              href: "https://www.bosch-home.com/us/owner-support",
              external: true,
            },
            {
              type: "text",
              content:
                ". When a cooktop needs hands-on electrical or gas troubleshooting, our technicians handle every countertop lift carefully—and if your wall oven below is acting up as well, we coordinate smoothly with our ",
            },
            {
              type: "link",
              content: "Oxnard oven repair service",
              href: "/services/oven-repair",
            },
            {
              type: "text",
              content: ".",
            },
          ],
        ],
      },
      {
        heading: "Diagnostics Across Gas, Radiant Electric & Induction Cooktops",
        image: IMAGES.tools,
        imageAlt: "Precision diagnostic equipment for built-in cooktop repair",
        paragraphs: [
          [
            {
              type: "text",
              content:
                "Every cooktop technology has distinct failure modes. On gas cooktops—especially premium 5- and 6-burner models with automatic re-ignition—we test spark modules, flame-sensing electrodes, simmer control boards, and brass gas valves. On smooth-top radiant electric decks, we inspect ribbon elements, temperature limiters, infinite switches, and touch-panel relays. On magnetic induction units, we test incoming 240V balance, internal cooling blowers, coil temperature sensors, and inverter generator boards.",
            },
          ],
          [
            {
              type: "text",
              content:
                "If your kitchen instead uses a single freestanding or slide-in cooking unit, visit our ",
            },
            {
              type: "link",
              content: "stove and range repair page",
              href: "/services/stove-range-repair",
            },
            {
              type: "text",
              content:
                ". You can also browse our ",
            },
            {
              type: "link",
              content: "complete 9-service Oxnard appliance hub",
              href: "/services",
            },
            {
              type: "text",
              content:
                " to see every kitchen and laundry appliance our local technicians support.",
            },
          ],
        ],
        bullets: [
          "Induction power generator board, cooling fan, and sensor diagnostics",
          "Radiant glass ribbon heating element and thermal limiter replacement",
          "Gas cooktop spark module, re-ignition board, and simmer valve repair",
          "Touch-glass user interface testing and 240V junction box power verification",
        ],
      },
      {
        heading: "Phone-Only Dispatch Throughout Oxnard & Ventura County",
        paragraphs: [
          [
            {
              type: "text",
              content:
                "We service residential cooktops across Oxnard, ",
            },
            {
              type: "link",
              content: "Thousand Oaks",
              href: "/locations/thousand-oaks",
            },
            {
              type: "text",
              content: ", ",
            },
            {
              type: "link",
              content: "Camarillo",
              href: "/locations/camarillo",
            },
            {
              type: "text",
              content:
                ", Ventura, Port Hueneme, and Santa Paula. Call (805) 292-2849 directly to speak with scheduling—or check our ",
            },
            {
              type: "link",
              content: "Appliance Repair FAQ page",
              href: "/faq",
            },
            {
              type: "text",
              content: " for answers about diagnostic expectations and OEM parts.",
            },
          ],
        ],
      },
    ],
    whenToCall: [
      "An induction cooktop flashes persistent E/F fault codes or trips the 240V circuit breaker.",
      "A gas cooktop burner fails to hold a steady low flame, clicks endlessly, or fails to ignite.",
      "Half of an electric or induction cooktop stops heating while the other side still responds.",
      "Touch controls freeze, beep randomly, or display 'Loc' permanently despite reset attempts.",
      "You notice heat discoloration, sparking beneath glass, or a burnt electrical smell under the counter.",
    ],
    whatToHaveReady: [
      "Cooktop fuel type: natural gas, electric radiant glass, electric coil, or induction.",
      "Brand and model number (usually located on a sticker on the underside pan—visible by opening the top cabinet drawer beneath the cooktop with a flashlight!).",
      "Any fault code shown on the glass display and which specific zones fail.",
      "Whether a built-in oven or storage drawers sit directly underneath the cooktop.",
      "Confirmation that the top drawer under the cooktop can be emptied briefly for safe access.",
    ],
    brandsNote:
      "We diagnose and repair built-in gas, radiant, and induction cooktops from Bosch, Thermador, GE, KitchenAid, Whirlpool, Samsung, LG, Frigidaire, JennAir, Viking, Wolf, and Miele.",
    faqs: [
      {
        question: "Where do I find the model number on a built-in cooktop?",
        answer:
          "Look on the metal pan underneath the cooktop by opening the cabinet doors or top drawer directly below it and shining a phone flashlight upward. Keep a photo of that tag handy when calling (805) 292-2849.",
      },
      {
        question: "Why does my induction cooktop flash a symbol and refuse to heat my pan?",
        answer:
          "First test your cookware with a refrigerator magnet—induction requires ferrous magnetic metal on the pan bottom. If previously working magnetic pans suddenly fail to register, the induction coil sensor or power module requires diagnosis.",
      },
      {
        question: "Can you lift a cooktop out without damaging my quartz countertop?",
        answer:
          "Yes. Our technicians use non-marring lifting wedges and padded counter blankets whenever underside access requires raising the deck from the cutout.",
      },
    ],
    internalLinks: [
      {
        label: "Oven Repair in Oxnard",
        href: "/services/oven-repair",
        note: "Wall oven and built-in baking cavity diagnostics.",
      },
      {
        label: "Stove & Range Repair",
        href: "/services/stove-range-repair",
        note: "Freestanding, slide-in, and dual-fuel range repair.",
      },
      {
        label: "All Oxnard Appliance Services",
        href: "/services",
        note: "Browse all 9 residential kitchen and laundry repair silos.",
      },
      {
        label: "Thousand Oaks Service Area",
        href: "/locations/thousand-oaks",
        note: "Local service routes across Thousand Oaks kitchens.",
      },
      {
        label: "Camarillo Service Area",
        href: "/locations/camarillo",
        note: "Appliance diagnostics throughout Camarillo neighborhoods.",
      },
    ],
    externalLink: {
      label: "Bosch Home Appliances Official Cooktop Support",
      href: "https://www.bosch-home.com/us/owner-support",
      note: "Official manufacturer manuals, induction cookware tips, and ventilation guidelines.",
    },
  },
];
