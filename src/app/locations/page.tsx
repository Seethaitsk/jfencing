import SEOJsonLd from "@/components/common/SEOJsonLd";
import LocationsView from "@/components/locations/LocationsView";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

export const metadata = constructSEO({
  title: "Locations We Serve - Chennai, Pondicherry, Madurai, Coimbatore & Tamil Nadu",
  description: "Jayam Fencing operates regional installation teams across Chennai, Pondicherry, Madurai, Coimbatore, Erode, and all agricultural & industrial districts in Tamil Nadu.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <SEOJsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
            { "@type": "ListItem", position: 2, name: "Locations", item: `${siteConfig.domain}/locations` },
          ],
        }}
      />
      <LocationsView locations={locationsData} />
    </>
  );
}
