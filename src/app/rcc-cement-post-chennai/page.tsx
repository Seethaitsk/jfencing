import { Metadata } from "next";
import RCCCementPostClient from "../services/rcc-cement-post/RCCCementPostClient";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "RCC Cement Pole & Post Contractors in Chennai | Fencing Pillars",
  description:
    "High-strength RCC Cement Posts & Poles in Chennai & Tamil Nadu. Heavy-duty reinforced concrete fencing pillars for farms, industrial plots & boundaries.",
  alternates: {
    canonical: `${siteConfig.domain}/rcc-cement-post-chennai`,
  },
  openGraph: {
    title: "RCC Cement Pole & Post Contractors in Chennai | Fencing Pillars",
    description:
      "High-strength RCC Cement Posts & Poles in Chennai & Tamil Nadu. Heavy-duty reinforced concrete fencing pillars for farms, industrial plots & boundaries.",
    url: `${siteConfig.domain}/rcc-cement-post-chennai`,
    images: ["/images/home/ss.png"],
  },
};

export default function RCCCementPostChennaiPage() {
  return (
    <>
      <SEOJsonLd
        type="Service"
        data={{
          name: "RCC Cement Pole & Post Contractors in Chennai",
          description:
            "Professional RCC Cement Pole & Post contractors in Chennai providing Standard, Heavy-Duty, Corner, End, and Customized Reinforced Concrete Pillars across Tamil Nadu.",
          provider: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.domain,
          },
          areaServed: ["Chennai", "Chengalpattu", "Kanchipuram", "Coimbatore", "Salem", "Trichy", "Tamil Nadu"],
        }}
      />
      <RCCCementPostClient />
    </>
  );
}
