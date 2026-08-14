import { Metadata } from "next";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import PVCChainLinkClient from "./PVCChainLinkClient";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "PVC Chain Link Fencing Contractors in Chennai | Green & Black Mesh",
  description:
    "Looking for PVC Chain Link Fencing in Chennai? JFencing provides weather-resistant green, black, blue & grey PVC-coated mesh fencing across Tamil Nadu.",
  alternates: {
    canonical: `${siteConfig.domain}/services/pvc-chain-link-fencing`,
  },
  openGraph: {
    title: "PVC Chain Link Fencing Contractors in Chennai | Green & Black Mesh",
    description:
      "Looking for PVC Chain Link Fencing in Chennai? JFencing provides weather-resistant green, black, blue & grey PVC-coated mesh fencing across Tamil Nadu.",
    url: `${siteConfig.domain}/services/pvc-chain-link-fencing`,
    images: ["/images/services/ss1.png"],
  },
};

export default function PVCChainLinkFencingPage() {
  return (
    <>
      <SEOJsonLd
        type="Service"
        data={{
          name: "PVC Chain Link Fencing Contractors in Chennai",
          description:
            "Professional PVC Chain Link Fencing contractors in Chennai providing Green, Black, Heavy-Duty, and Customized PVC Coated Wire Mesh Fencing.",
          provider: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.domain,
          },
          areaServed: ["Chennai", "Chengalpattu", "Kanchipuram", "Coimbatore", "Salem", "Trichy", "Tamil Nadu"],
        }}
      />
      <PVCChainLinkClient />
    </>
  );
}
