import { Metadata } from "next";
import ConcertinaCoilClient from "../services/concertina-coil-fencing/ConcertinaCoilClient";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "Concertina Coil Fencing Contractors in Chennai | Razor Wire Security",
  description:
    "Protect your property with high-security Concertina Coil Fencing in Chennai & Tamil Nadu. Expert razor wire installation for factories, warehouses & industrial sites.",
  alternates: {
    canonical: `${siteConfig.domain}/concertina-coil-fencing-chennai`,
  },
  openGraph: {
    title: "Concertina Coil Fencing Contractors in Chennai | Razor Wire Security",
    description:
      "Protect your property with high-security Concertina Coil Fencing in Chennai & Tamil Nadu. Expert razor wire installation for factories, warehouses & industrial sites.",
    url: `${siteConfig.domain}/concertina-coil-fencing-chennai`,
    images: ["/images/services/ss3.png"],
  },
};

export default function ConcertinaCoilChennaiPage() {
  return (
    <>
      <SEOJsonLd
        type="Service"
        data={{
          name: "Concertina Coil Fencing Contractors in Chennai",
          description:
            "Professional Concertina Coil Fencing contractors in Chennai providing Wall Top Razor Wire, Double Coil, Heavy Duty Concertina Fencing, and Industrial Perimeter Security.",
          provider: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.domain,
          },
          areaServed: ["Chennai", "Coimbatore", "Madurai", "Salem", "Trichy", "Tamil Nadu"],
        }}
      />
      <ConcertinaCoilClient />
    </>
  );
}
