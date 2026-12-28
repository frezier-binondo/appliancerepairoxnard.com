export interface CityServiceFaq {
  question: string;
  answer: string;
}

export interface CityServiceEntry {
  citySlug: string;
  serviceSlug: string;
  metaTitle: string;
  metaDescription: string;
  heroSubheadline: string;
  cardSnippet: string;
  localHookHeading: string;
  localParagraphs: string[];
  fieldScenarioTitle: string;
  fieldScenarioBody: string;
  neighborhoodFocusHeading: string;
  neighborhoodFocusBody: string;
  localDiagnosticHighlights: string[];
  relatedServiceSlugs: [string, string, string];
  faqs: [CityServiceFaq, CityServiceFaq];
}
