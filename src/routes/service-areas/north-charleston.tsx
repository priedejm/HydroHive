import { createFileRoute } from "@tanstack/react-router";
import { ServiceAreaPage } from "@/components/site/ServiceAreaPage";
import { DEFAULTS } from "@/content/defaults";
import { getLocationPath } from "@/lib/site";
import { buildBreadcrumbSchema, jsonLdScript } from "@/lib/schema";

// SEO (head()/JSON-LD) stays in code: it reads the bundled DEFAULTS, not
// Content Studio edits.
const location = DEFAULTS.northCharleston.about;
const path = getLocationPath("north-charleston");

export const Route = createFileRoute("/service-areas/north-charleston")({
  head: () => ({
    meta: [
      { title: "Exterior Cleaning in North Charleston, SC · Hydro Hive" },
      {
        name: "description",
        content:
          "Pressure washing and soft washing for North Charleston homes, storefronts, and commercial properties. Free estimates from a locally owned crew.",
      },
      { property: "og:title", content: "North Charleston Exterior Cleaning · Hydro Hive" },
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
  component: () => <ServiceAreaPage slug="north-charleston" />,
});
