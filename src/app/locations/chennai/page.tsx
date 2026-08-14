import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { servicesData } from "@/data/services";
import { siteConfig } from "@/config/siteConfig";

const chennaiData = locationsData.find((l) => l.slug === "chennai") || {
  slug: "chennai",
  name: "Chennai",
  state: "Tamil Nadu",
  tagline: "Premier Fencing Contractor in Chennai - Coastal & Urban Security Solutions",
  heroImage: "/images/locations/chennai/bn1.jpg",
  description: "Jfencing is the trusted fencing contractor in Chennai, serving residential layouts, commercial industrial hubs in Sriperumbudur and Oragadam, and coastal estates along ECR and OMR. We specialize in anti-corrosive hot-dip galvanized chain link, welded mesh, and heavy industrial security fencing designed to withstand Chennai's high humidity and coastal saline air.",
  keyAreas: [
    "Sriperumbudur Industrial Hub",
    "Oragadam Industrial Corridor",
    "OMR IT Expressway & Sholinganallur",
    "ECR Coastal Villa Estates",
    "Ambattur & Guindy Industrial Estates",
    "Tambaram & Chengalpattu Plot Layouts"
  ],
  climateNote: "Chennai's coastal climate requires high-saline resistant hot-dip galvanization and UV-stabilized PVC coatings to prevent rust and corrosion.",
  installationDetails: "Our Chennai operations team conducts free on-site boundary surveys with laser alignment tools and offers turn-key concrete installation within 48 hours of order confirmation.",
  contactPhone: "+91 9790418440",
  address: "Jfencing Service Center, Mount-Poonamallee Road, Chennai, Tamil Nadu",
};

export const metadata = constructSEO({
  title: "Fencing Contractor in Chennai - Chain Link, Mesh & Razor Wire",
  description: chennaiData.description,
  path: "/locations/chennai",
  image: chennaiData.heroImage,
});

export default function ChennaiLocationPage() {
  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `Jfencing Contractor Chennai`,
          description: chennaiData.description,
          url: `${siteConfig.domain}/locations/chennai`,
          telephone: chennaiData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: chennaiData.address,
            addressLocality: "Chennai",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          },
        }}
      />

      <section className="inner-hero py-20 md:py-28 px-4 md:px-8 text-white relative">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest mb-4">
            <i className="fas fa-location-dot text-brand-orange" />
            Chennai & Coastal Corridors
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase max-w-4xl leading-tight">
            Fencing Solutions in <span className="text-brand-orange">Chennai</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            {chennaiData.tagline}
          </p>
          <div className="mt-6">
            <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Chennai" }]} />
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-extrabold text-brand-dark mb-4">
              Coastal Anti-Corrosive Fencing Experts in Chennai
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">{chennaiData.description}</p>
            <p className="text-gray-600 leading-relaxed mb-8">{chennaiData.installationDetails}</p>

            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-pill btn-pill-orange">
                Get Chennai Site Survey
                <span className="btn-icon-wrapper">
                  <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
                </span>
              </Link>
              <a href={`tel:${chennaiData.contactPhone.replace(/[^0-9+]/g, "")}`} className="btn-pill btn-pill-dark">
                Call Chennai Depot
                <span className="btn-icon-wrapper">
                  <i className="fas fa-phone text-xs" />
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-96 rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
            <Image src={chennaiData.heroImage} alt="Fencing contractor in Chennai" fill className="object-cover" />
          </div>
        </div>

        {/* Popular Chennai Services */}
        <div className="mb-16">
          <h3 className="text-2xl font-extrabold text-brand-dark mb-6">Popular Services in Chennai</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/chennai`}
                className="p-6 rounded-2xl bg-white border border-gray-200 shadow-md hover:border-brand-orange transition-all group"
              >
                <h4 className="font-extrabold text-brand-dark text-base mb-2 group-hover:text-brand-orange transition-colors">
                  {s.name}
                </h4>
                <p className="text-xs text-gray-500 line-clamp-2">{s.shortDescription}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-orange mt-4">
                  View Chennai Specs <i className="fas fa-arrow-right text-[10px]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
