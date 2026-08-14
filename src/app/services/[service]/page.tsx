import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { constructSEO } from "@/lib/seo";
import { servicesData } from "@/data/services";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

interface ServicePageProps {
  params: Promise<{ service: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((s) => ({
    service: s.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const service = servicesData.find((s) => s.slug === resolvedParams.service);
  if (!service) return {};

  return constructSEO({
    title: `${service.name} Installation & Supply`,
    description: service.description,
    path: `/services/${service.slug}`,
    image: service.heroImage,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const service = servicesData.find((s) => s.slug === resolvedParams.service);

  if (!service) {
    notFound();
  }

  return (
    <>
      <SEOJsonLd
        type="Service"
        data={{
          name: service.name,
          description: service.description,
          provider: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.domain,
          },
          areaServed: locationsData.map((loc) => loc.name),
        }}
      />

      {/* Hero Header */}
      <section className="inner-hero py-20 md:py-28 px-4 md:px-8 text-white relative">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest mb-4">
            <i className="fas fa-shield-halved text-brand-orange" />
            {service.name}
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase max-w-4xl leading-tight">
            {service.title}
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            {service.subtitle}
          </p>
          <div className="mt-6">
            <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: service.name }]} />
          </div>
        </div>
      </section>

      {/* Service Main Overview */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-extrabold text-brand-dark mb-4">Overview & Engineering Excellence</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {service.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-brand-light rounded-xl border border-gray-200">
                  <i className="fas fa-check-circle text-brand-orange text-sm shrink-0" />
                  <span className="text-xs font-bold text-brand-dark">{benefit}</span>
                </div>
              ))}
            </div>
            <Link href="/contact" className="btn-pill btn-pill-orange">
              Request Free Estimate
              <span className="btn-icon-wrapper">
                <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
              </span>
            </Link>
          </div>

          <div className="lg:col-span-5 relative h-96 rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
            <Image src={service.heroImage} alt={service.name} fill className="object-cover" />
          </div>
        </div>

        {/* Specifications & Key Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-16 border-t border-gray-200">
          <div>
            <h3 className="text-2xl font-extrabold text-brand-dark mb-6 flex items-center gap-3">
              <i className="fas fa-list-check text-brand-orange" /> Technical Specifications
            </h3>
            <div className="bg-brand-dark text-white p-6 rounded-2xl space-y-4">
              {service.specifications.map((spec, idx) => (
                <div key={idx} className="flex justify-between items-center py-2 border-b border-white/10 text-sm">
                  <span className="text-gray-400 font-medium">{spec.label}</span>
                  <span className="font-bold text-brand-orange">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-extrabold text-brand-dark mb-6 flex items-center gap-3">
              <i className="fas fa-layer-group text-brand-orange" /> Key Applications
            </h3>
            <div className="space-y-4">
              {service.applications.map((app, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-gray-200 shadow-sm flex items-center gap-4">
                  <span className="w-8 h-8 rounded-full bg-brand-orange/10 text-brand-orange font-bold flex items-center justify-center text-xs">
                    0{idx + 1}
                  </span>
                  <span className="font-extrabold text-brand-dark text-sm">{app}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Location SEO Quick-Links */}
        <div className="mt-16 p-8 rounded-3xl bg-brand-dark text-white border border-white/10">
          <h3 className="text-xl font-extrabold mb-3 text-white">
            Available {service.name} Services by Location
          </h3>
          <p className="text-sm text-gray-400 mb-6">
            We provide full turnkey supply and installation of {service.name.toLowerCase()} across major regions in South India. Select a location below for specific local coverage details:
          </p>
          <div className="flex flex-wrap gap-4">
            {locationsData.map((loc) => (
              <Link
                key={loc.slug}
                href={`/services/${service.slug}/${loc.slug}`}
                className="btn-pill btn-pill-outline text-xs py-2 px-4 border-white/20 hover:border-brand-orange"
              >
                {service.name} in {loc.name}
                <span className="btn-icon-wrapper w-6 h-6">
                  <i className="fas fa-arrow-right text-[10px]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
