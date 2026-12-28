import { SERVICES_PART_1 } from "./services-part1";
import { SERVICES_PART_2 } from "./services-part2";
import type { ServiceData } from "./services-types";

export type { ServiceData, ServiceSection, ServiceFaq } from "./services-types";

export const SERVICES: ServiceData[] = [...SERVICES_PART_1, ...SERVICES_PART_2];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
