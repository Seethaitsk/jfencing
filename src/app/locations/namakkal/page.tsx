import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { servicesData } from "@/data/services";
import { siteConfig } from "@/config/siteConfig";

const namakkalData = locationsData.find((l) => l.slug === "namakkal") || {
  slug: "namakkal",
  name: "Namakkal",
  state: "Tamil Nadu",
  tagline: "Top Agricultural & Plot Fencing Experts in Namakkal",
  heroImage: "/images/locations/namakkal/bn2.png",
  description: "Jfencing provides specialized farm fencing, poultry farm boundary protection, and real estate plot fencing across Namakkal district. Known as the poultry capital of South India, Namakkal agriculturalists rely on our heavy RCC post barbed wire and chain link fencing to secure poultry sheds, coconut groves, and rural agricultural holdings.",
  keyAreas: [
    "Namakkal Town & Collectorate Zone",
    "Rasipuram Agricultural Belt",
    "Tiruchengode Industrial & Weaving Hub",
    "Paramathi Velur Crop Estates",
    "Mohanur Riverfront Agriculture",
    "Sendamangalam Farm Layouts"
  ],
  climateNote: "Namakkal's semi-arid soil requires deep-set RCC pre-stressed concrete posts with heavy cement footings to resist soil shifting during monsoon seasons.",
  installationDetails: "We manufacture high-strength RCC posts locally in Tamil Nadu and supply complete turnkey fencing packages including gate installation and barbed wire tensioning.",
  contactPhone: "+91 9790418440",
  address: "Jfencing Regional Office, Trichy Road, Namakkal, Tamil Nadu",
};

export const metadata = constructSEO({
  title: "Fencing Contractor in Namakkal - Farm & Poultry Fencing",
  description: namakkalData.description,
  path: "/locations/namakkal",
  image: namakkalData.heroImage,
});

export default function NamakkalLocationPage() {
  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `Jfencing Contractor Namakkal`,
          description: namakkalData.description,
          url: `${siteConfig.domain}/locations/namakkal`,
          telephone: namakkalData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: namakkalData.address,
            addressLocality: "Namakkal",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          },
        }}
      />

      <section className="inner-hero py-20 md:py-28 px-4 md:px-8 text-white relative">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest mb-4">
            <i className="fas fa-location-dot text-brand-orange" />
            Namakkal & Agricultural Belt
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase max-w-4xl leading-tight">
            Fencing Solutions in <span className="text-brand-orange">Namakkal</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            {namakkalData.tagline}
          </p>
          <div className="mt-6">
            <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Namakkal" }]} />
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-extrabold text-brand-dark mb-4">
              Poultry & Farm Fencing Specialists in Namakkal
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">{namakkalData.description}</p>
            <p className="text-gray-600 leading-relaxed mb-8">{namakkalData.installationDetails}</p>

            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-pill btn-pill-orange">
                Get Namakkal Farm Quote
                <span className="btn-icon-wrapper">
                  <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
                </span>
              </Link>
              <a href={`tel:${namakkalData.contactPhone.replace(/[^0-9+]/g, "")}`} className="btn-pill btn-pill-dark">
                Call Namakkal Office
                <span className="btn-icon-wrapper">
                  <i className="fas fa-phone text-xs" />
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-96 rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
            <Image src={namakkalData.heroImage} alt="Farm fencing in Namakkal" fill className="object-cover" />
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-extrabold text-brand-dark mb-6">Popular Services in Namakkal</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/namakkal`}
                className="p-6 rounded-2xl bg-white border border-gray-200 shadow-md hover:border-brand-orange transition-all group"
              >
                <h4 className="font-extrabold text-brand-dark text-base mb-2 group-hover:text-brand-orange transition-colors">
                  {s.name}
                </h4>
                <p className="text-xs text-gray-500 line-clamp-2">{s.shortDescription}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-orange mt-4">
                  View Namakkal Specs <i className="fas fa-arrow-right text-[10px]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
