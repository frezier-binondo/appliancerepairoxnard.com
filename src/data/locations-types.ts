import type { TextSegment } from "@/components/ConversionBlocks";

export interface LocationSection {
  heading: string;
  image?: string;
  imageAlt?: string;
  paragraphs: TextSegment[][];
  bullets?: string[];
}

export interface LocationFaq {
  question: string;
  answer: string;
}

export interface LocationData {
  slug: string;
  city: string;
  state: string;
  zipCodes: string[];
  distanceFromOxnard: string;
  corridorNote: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  heroImageAlt: string;
  cardSummary: string;
  neighborhoods: string[];
  localFactors: { title: string; detail: string }[];
  sections: LocationSection[];
  whenToCall: string[];
  whatToHaveReady: string[];
  faqs: LocationFaq[];
  internalLinks: { label: string; href: string; note: string }[];
  externalLink: { label: string; href: string; note: string };
}
