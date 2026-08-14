import { Metadata } from "next";
import ChainLinkFencingClient from "../services/chain-link-fencing/ChainLinkFencingClient";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "Chain Link Fencing Contractors in Chennai | GI & PVC Coated Mesh",
  description:
    "Looking for Chain Link Fencing in Chennai? JFencing provides GI & PVC coated chain link fencing, heavy duty mesh & RCC post installation across Tamil Nadu.",
  alternates: {
    canonical: `${siteConfig.domain}/chain-link-fencing-chennai`,
  },
  openGraph: {
    title: "Chain Link Fencing Contractors in Chennai | GI & PVC Coated Mesh",
    description:
      "Looking for Chain Link Fencing in Chennai? JFencing provides GI & PVC coated chain link fencing, heavy duty mesh & RCC post installation across Tamil Nadu.",
    url: `${siteConfig.domain}/chain-link-fencing-chennai`,
    images: ["/images/services/ss1.png"],
  },
};

export default function ChainLinkFencingChennaiPage() {
  return (
    <>
      <SEOJsonLd
        type="Service"
        data={{
          name: "Chain Link Fencing Contractors in Chennai",
          description:
            "Professional Chain Link Fencing contractors in Chennai providing GI Chain Link, PVC Coated Mesh, Heavy Duty Fencing, and RCC Cement Post installation.",
          provider: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.domain,
          },
          areaServed: ["Chennai", "Chengalpattu", "Kanchipuram", "Coimbatore", "Madurai", "Tamil Nadu"],
        }}
      />
      <ChainLinkFencingClient />
    </>
  );
}
