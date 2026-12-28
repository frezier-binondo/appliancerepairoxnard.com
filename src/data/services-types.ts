import type { TextSegment } from "@/components/ConversionBlocks";

export interface ServiceSection {
  heading: string;
  image?: string;
  imageAlt?: string;
  paragraphs: TextSegment[][];
  bullets?: string[];
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceData {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  heroImageAlt: string;
  cardSummary: string;
  symptoms: { title: string; detail: string }[];
  sections: ServiceSection[];
  whenToCall: string[];
  whatToHaveReady: string[];
  brandsNote: string;
  faqs: ServiceFaq[];
  internalLinks: { label: string; href: string; note: string }[];
  externalLink: { label: string; href: string; note: string };
}
