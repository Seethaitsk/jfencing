import { Metadata } from "next";
import BarbedWireFencingClient from "../services/barbed-wire-fencing/BarbedWireFencingClient";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "Barbed Wire Fencing in Chennai | U Fence & Square Fence Contractors",
  description:
    "Looking for Barbed Wire Fencing in Chennai? JFencing provides U Fence, Square Fence, and professional barbed wire fencing services across Chennai and Tamil Nadu.",
  alternates: {
    canonical: `${siteConfig.domain}/barbed-wire-fencing-chennai`,
  },
  openGraph: {
    title: "Barbed Wire Fencing in Chennai | U Fence & Square Fence Contractors",
    description:
      "Looking for Barbed Wire Fencing in Chennai? JFencing provides U Fence, Square Fence, and professional barbed wire fencing services across Chennai and Tamil Nadu.",
    url: `${siteConfig.domain}/barbed-wire-fencing-chennai`,
    images: ["/images/services/ss2.png"],
  },
};

export default function BarbedWireFencingChennaiPage() {
  return (
    <>
      <SEOJsonLd
        type="Service"
        data={{
          name: "Barbed Wire Fencing Contractors in Chennai",
          description:
            "Looking for Barbed Wire Fencing in Chennai? JFencing provides U Fence, Square Fence, and professional barbed wire fencing services across Chennai and Tamil Nadu.",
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
