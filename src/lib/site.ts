// Structural, code-level routing data only. All editable text (names, blurbs,
// descriptions) lives in src/content/defaults.ts and can be edited from /admin.
// Slugs, paths and the slug -> content page mapping stay here because they
// drive actual route matching.
import type { AreaPageKey, ServicePageKey } from "@/content/defaults";

export type ServiceSlug = "residential" | "commercial" | "dock" | "drone-cleaning";

export const SERVICE_ROUTES: Array<{ slug: ServiceSlug; path: string }> = [
  { slug: "residential", path: "/residential" },
  { slug: "commercial", path: "/commercial" },
  { slug: "dock", path: "/dock" },
  { slug: "drone-cleaning", path: "/drone-cleaning" },
];

export function getServicePath(slug: ServiceSlug): string {
  return SERVICE_ROUTES.find((s) => s.slug === slug)!.path;
}

export type LocationSlug =
  | "downtown-charleston"
  | "mount-pleasant"
  | "james-island"
  | "west-ashley"
  | "daniel-island"
  | "folly-beach"
  | "sullivans-island"
  | "isle-of-palms"
  | "summerville"
  | "north-charleston";

export const LOCATION_ROUTES: Array<{ slug: LocationSlug; path: string }> = [
  { slug: "downtown-charleston", path: "/service-areas/downtown-charleston" },
  { slug: "mount-pleasant", path: "/service-areas/mount-pleasant" },
  { slug: "james-island", path: "/service-areas/james-island" },
  { slug: "west-ashley", path: "/service-areas/west-ashley" },
  { slug: "daniel-island", path: "/service-areas/daniel-island" },
  { slug: "folly-beach", path: "/service-areas/folly-beach" },
  { slug: "sullivans-island", path: "/service-areas/sullivans-island" },
  { slug: "isle-of-palms", path: "/service-areas/isle-of-palms" },
  { slug: "summerville", path: "/service-areas/summerville" },
  { slug: "north-charleston", path: "/service-areas/north-charleston" },
];

// Groups the (long) list of areas in the header menu and on the service-areas
// page. Every location slug should appear exactly once.
export const LOCATION_GROUPS: Array<{ label: string; slugs: LocationSlug[] }> = [
  { label: "Charleston", slugs: ["downtown-charleston", "west-ashley", "james-island"] },
  {
    label: "East Cooper & Beaches",
    slugs: ["mount-pleasant", "daniel-island", "sullivans-island", "isle-of-palms"],
  },
  { label: "Islands & Inland", slugs: ["folly-beach", "north-charleston", "summerville"] },
];

/** Which content page holds each service's text. */
export const SERVICE_PAGE: Record<ServiceSlug, ServicePageKey> = {
  residential: "residential",
  commercial: "commercial",
  dock: "dock",
  "drone-cleaning": "drone",
};

/** Which content page holds each service area's text. */
export const LOCATION_PAGE: Record<LocationSlug, AreaPageKey> = {
  "downtown-charleston": "downtownCharleston",
  "mount-pleasant": "mountPleasant",
  "james-island": "jamesIsland",
  "west-ashley": "westAshley",
  "daniel-island": "danielIsland",
  "folly-beach": "follyBeach",
  "sullivans-island": "sullivansIsland",
  "isle-of-palms": "isleOfPalms",
  summerville: "summerville",
  "north-charleston": "northCharleston",
};

export function getLocationPath(slug: LocationSlug): string {
  return LOCATION_ROUTES.find((l) => l.slug === slug)!.path;
}

/** Menu links. The visible labels are editable (site.header.nav). */
export const NAV = [
  { to: "/", key: "home" },
  { to: "/services", key: "services" },
  { to: "/service-areas", key: "serviceAreas" },
  { to: "/", hash: "reviews", key: "reviews" },
  { to: "/gallery", key: "gallery" },
  { to: "/team", key: "team" },
] as const;
