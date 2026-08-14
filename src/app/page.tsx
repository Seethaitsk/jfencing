import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import SectorsSection from "@/components/home/SectorsSection";
import ServicesSection from "@/components/home/ServicesSection";
import Projects from "@/components/home/Projects";
import VideoSection from "@/components/home/VideoSection";
import LocationCoverage from "@/components/home/LocationCoverage";
import Testimonials from "@/components/home/Testimonials";
import FAQSection from "@/components/home/FAQSection";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { siteConfig } from "@/config/siteConfig";

export default function HomePage() {
  const organizationSchema = {
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.domain,
    logo: `${siteConfig.domain}/images/home/ss3.png`,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jayam Fencing, Chinnasalem",
      addressLocality: "Chinnasalem",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <SEOJsonLd type="Organization" data={organizationSchema} />
      <Hero />
      <AboutSection />
      <SectorsSection />
      <ServicesSection />
      <Projects />
      <VideoSection />
      <LocationCoverage />
      <Testimonials />
      <FAQSection />
    </>
  );
}
