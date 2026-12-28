import { LOCATIONS_PART_1 } from "./locations-part1";
import { LOCATIONS_PART_2 } from "./locations-part2";
import type { LocationData } from "./locations-types";

export type { LocationData, LocationSection, LocationFaq } from "./locations-types";

export const LOCATIONS: LocationData[] = [...LOCATIONS_PART_1, ...LOCATIONS_PART_2];

export function getLocationBySlug(slug: string): LocationData | undefined {
  return LOCATIONS.find((loc) => loc.slug === slug);
}
