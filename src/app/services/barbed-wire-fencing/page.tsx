import { Metadata } from "next";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import BarbedWireFencingClient from "./BarbedWireFencingClient";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "Barbed Wire Fencing in Chennai | U Fence & Square Fence Contractors",
  description:
    "Looking for Barbed Wire Fencing in Chennai? JFencing provides U Fence, Square Fence, and professional barbed wire fencing services across Chennai and Tamil Nadu.",
  alternates: {
    canonical: `${siteConfig.domain}/services/barbed-wire-fencing`,
  },
  openGraph: {
    title: "Barbed Wire Fencing in Chennai | U Fence & Square Fence Contractors",
    description:
      "Looking for Barbed Wire Fencing in Chennai? JFencing provides U Fence, Square Fence, and professional barbed wire fencing services across Chennai and Tamil Nadu.",
    url: `${siteConfig.domain}/services/barbed-wire-fencing`,
    images: ["/images/services/ss2.png"],
  },
};

export default function BarbedWireFencingPage() {
  return (
    <>
      <SEOJsonLd
        type="Service"
        data={{
          name: "Barbed Wire Fencing",
          description:
            "Professional Barbed Wire Fencing contractors in Chennai and Tamil Nadu providing U Fence, Square Fence, X Model, Box Model, and Standard Barbed Wire Fencing.",
          provider: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.domain,
          },
          areaServed: ["Chennai", "Coimbatore", "Madurai", "Salem", "Trichy", "Tamil Nadu"],
        }}
      />
      <BarbedWireFencingClient />
    </>
  );
}
