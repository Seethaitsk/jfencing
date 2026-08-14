import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { constructSEO } from "@/lib/seo";
import { servicesData } from "@/data/services";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

interface ServiceLocationProps {
  params: Promise<{ service: string; location: string }>;
}

export async function generateStaticParams() {
  const paramsList: { service: string; location: string }[] = [];
  for (const s of servicesData) {
    for (const l of locationsData) {
      paramsList.push({ service: s.slug, location: l.slug });
    }
  }
  return paramsList;
}

export async function generateMetadata({ params }: ServiceLocationProps) {
  const resolvedParams = await params;
  const service = servicesData.find((s) => s.slug === resolvedParams.service);
  const location = locationsData.find((l) => l.slug === resolvedParams.location);

  if (!service || !location) return {};

  return constructSEO({
    title: `${service.name} Contractors & Suppliers in ${location.name}`,
    description: `Professional ${service.name.toLowerCase()} installation in ${location.name}, ${location.state}. Local installation crews covering ${location.keyAreas.slice(0, 3).join(", ")}. Free site quote!`,
    path: `/services/${service.slug}/${location.slug}`,
    image: location.heroImage || service.heroImage,
  });
}

export default async function ServiceLocationPage({ params }: ServiceLocationProps) {
  const resolvedParams = await params;
  const service = servicesData.find((s) => s.slug === resolvedParams.service);
  const location = locationsData.find((l) => l.slug === resolvedParams.location);

  if (!service || !location) {
    notFound();
  }

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `${siteConfig.name} - ${service.name} in ${location.name}`,
          description: `Top-rated ${service.name.toLowerCase()} contractor serving ${location.name} and surrounding industrial & agricultural hubs.`,
          url: `${siteConfig.domain}/services/${service.slug}/${location.slug}`,
          telephone: location.contactPhone || siteConfig.phone,
          address: {
            "@type": "PostalAddress",
            addressLocality: location.name,
            addressRegion: location.state,
            addressCountry: "IN",
          },
        }}
      />

      {/* Inner Hero Banner */}
      <section className="inner-hero py-20 md:py-28 px-4 md:px-8 text-white relative">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest mb-4">
            <i className="fas fa-location-dot text-brand-orange" />
            {location.name}, {location.state}
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase max-w-4xl leading-tight">
            {service.name} in <span className="text-brand-orange">{location.name}</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            Local installation team offering turn-key {service.name.toLowerCase()} for residential plots, farmlands, and commercial facilities across {location.name}.
          </p>
          <div className="mt-6">
            <Breadcrumb
              items={[
                { label: "Services", href: "/services" },
                { label: service.name, href: `/services/${service.slug}` },
                { label: location.name },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Local Overview & Custom Details */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
              Local Service Coverage
            </div>
            <h2 className="text-3xl font-extrabold text-brand-dark mb-4">
              Why Choose Jfencing for {service.name} in {location.name}?
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">{location.description}</p>

            <div className="p-5 rounded-2xl bg-brand-light border border-gray-200 mb-6">
              <h3 className="font-extrabold text-brand-dark text-sm mb-2 flex items-center gap-2">
                <i className="fas fa-cloud-sun-rain text-brand-orange" /> Climate & Environmental Adaptation
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{location.climateNote}</p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-pill btn-pill-orange">
                Get Local Quote in {location.name}
                <span className="btn-icon-wrapper">
                  <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
                </span>
              </Link>
              <a href={`tel:${location.contactPhone.replace(/[^0-9+]/g, "")}`} className="btn-pill btn-pill-dark">
                Call Local Depot
                <span className="btn-icon-wrapper">
                  <i className="fas fa-phone text-xs" />
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
            <Image
              src={location.heroImage || service.heroImage}
              alt={`${service.name} installation in ${location.name}`}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Local Areas Covered */}
        <div className="p-8 rounded-3xl bg-brand-dark text-white border border-white/10 mb-16">
          <h3 className="text-2xl font-extrabold mb-4 text-white">
            Key Neighborhoods & Industrial Zones Served in {location.name}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {location.keyAreas.map((area, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                <i className="fas fa-location-crosshairs text-brand-orange text-sm" />
                <span className="text-xs font-bold text-gray-200">{area}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Local FAQs */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-extrabold text-brand-dark text-center mb-8">
            Frequently Asked Questions - {location.name}
          </h3>
          <div className="space-y-4">
            {location.faqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
                <h4 className="font-extrabold text-brand-dark text-base mb-2">{faq.question}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
