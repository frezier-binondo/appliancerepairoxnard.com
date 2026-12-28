import { VENTURA_SERVICES } from "./city-services-ventura";
import { CAMARILLO_SERVICES } from "./city-services-camarillo";
import { PORT_HUENEME_SERVICES } from "./city-services-port-hueneme";
import { SANTA_PAULA_SERVICES } from "./city-services-santa-paula";
import { THOUSAND_OAKS_SERVICES } from "./city-services-thousand-oaks";
import type { CityServiceEntry } from "./city-services-types";

export type { CityServiceEntry, CityServiceFaq } from "./city-services-types";

export const ALL_CITY_SERVICES: CityServiceEntry[] = [
  ...VENTURA_SERVICES,
  ...CAMARILLO_SERVICES,
  ...PORT_HUENEME_SERVICES,
  ...SANTA_PAULA_SERVICES,
  ...THOUSAND_OAKS_SERVICES,
];

export function getCityService(
  citySlug: string,
  serviceSlug: string
): CityServiceEntry | undefined {
  return ALL_CITY_SERVICES.find(
    (entry) => entry.citySlug === citySlug && entry.serviceSlug === serviceSlug
  );
}

export function getCityServicesByCity(citySlug: string): CityServiceEntry[] {
  return ALL_CITY_SERVICES.filter((entry) => entry.citySlug === citySlug);
}

export function getCityServicesByService(serviceSlug: string): CityServiceEntry[] {
  return ALL_CITY_SERVICES.filter((entry) => entry.serviceSlug === serviceSlug);
}
