import { createFileRoute } from "@tanstack/react-router";
import { ServiceAreaPage } from "@/components/site/ServiceAreaPage";
import { DEFAULTS } from "@/content/defaults";
import { getLocationPath } from "@/lib/site";
import { buildBreadcrumbSchema, jsonLdScript } from "@/lib/schema";

// SEO (head()/JSON-LD) stays in code: it reads the bundled DEFAULTS, not
// Content Studio edits.
const location = DEFAULTS.follyBeach.about;
const path = getLocationPath("folly-beach");

export const Route = createFileRoute("/service-areas/folly-beach")({
  head: () => ({
    meta: [
      { title: "Exterior Cleaning in Folly Beach, SC · Hydro Hive" },
      {
        name: "description",
        content:
          "Soft washing and pressure washing for Folly Beach homes and vacation rentals - salt, sand, and mildew removed. Free estimates from a locally owned crew.",
      },
      { property: "og:title", content: "Folly Beach Exterior Cleaning · Hydro Hive" },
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
  component: () => <ServiceAreaPage slug="folly-beach" />,
});
