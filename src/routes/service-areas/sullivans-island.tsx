import { createFileRoute } from "@tanstack/react-router";
import { ServiceAreaPage } from "@/components/site/ServiceAreaPage";
import { DEFAULTS } from "@/content/defaults";
import { getLocationPath } from "@/lib/site";
import { buildBreadcrumbSchema, jsonLdScript } from "@/lib/schema";

// SEO (head()/JSON-LD) stays in code: it reads the bundled DEFAULTS, not
// Content Studio edits.
const location = DEFAULTS.sullivansIsland.about;
const path = getLocationPath("sullivans-island");

export const Route = createFileRoute("/service-areas/sullivans-island")({
  head: () => ({
    meta: [
      { title: "Exterior Cleaning in Sullivan's Island, SC · Hydro Hive" },
      {
        name: "description",
        content:
          "Gentle soft washing and pressure washing for Sullivan's Island homes, from historic cottages to new builds. Free estimates from a locally owned crew.",
      },
      { property: "og:title", content: "Sullivan's Island Exterior Cleaning · Hydro Hive" },
      { property: "og:description", content: location.short },
      { property: "og:url", content: path },
    ],
    links: [{ rel: "canonical", href: path }],
    scripts: [
      jsonLdScript(
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
          { name: location.name, path },
        ]),
      ),
    ],
  }),
  component: () => <ServiceAreaPage slug="sullivans-island" />,
});
