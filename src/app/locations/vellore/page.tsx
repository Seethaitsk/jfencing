import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const velloreData = locationsData.find((l) => l.slug === "vellore") || {
  name: "Vellore",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Vellore District, Tamil Nadu",
  description: "Vellore is a strategically important district known for education, healthcare, leather industries, manufacturing, and rapid real estate growth along the Chennai-Bengaluru corridor.",
  heroImage: "/images/locations/vellore/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Vellore - Chain Link, Barbed Wire & Concertina Coil",
  description: "Complete Fencing Solutions Across Vellore, Katpadi, Gudiyatham, Arcot, Ranipet, Walajapet, Ambur & Pernambut.",
  path: "/locations/vellore",
  image: velloreData?.heroImage || "/images/locations/vellore/bn1.jpg",
});

export default function VelloreLocationPage() {
  const whyChooseItems = [
    { title: "Complete Site Analysis & Planning", desc: "Every project begins with detailed site analysis, land type assessment, and custom perimeter engineering.", icon: "fa-sliders" },
    { title: "Industrial & Tannery-Grade Materials", desc: "Heavy hot-dip galvanized wire, chemical-resistant PVC mesh, and high-density pre-stressed RCC posts.", icon: "fa-shield-halved" },
    { title: "Skilled Field Execution Team", desc: "Experienced installation crews trained for large industrial estates, educational campuses, and farmlands.", icon: "fa-user-gear" },
    { title: "Cost-Effective Direct Factory Rates", desc: "Transparent pricing structured to deliver maximum long-term value for farmers, industries, and developers.", icon: "fa-tag" },
    { title: "Turnkey Boundary Solutions", desc: "From concrete post grouting to wire tensioning and razor coil mounting, we handle end-to-end setup.", icon: "fa-truck-fast" },
    { title: "On-Time Project Completion", desc: "Efficient project mobilization ensuring institutional campuses and industrial units are secured without delay.", icon: "fa-bolt" },
    { title: "District-Wide Service Coverage", desc: "Complete coverage across Katpadi, Gudiyatham, Arcot, Ranipet, Walajapet, Ambur, Pernambut & Sholinghur.", icon: "fa-map-location-dot" },
    { title: "Free Technical Site Inspection", desc: "Free doorstep site measurement, structural evaluation, and custom land layout estimate.", icon: "fa-clipboard-check" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing Services in Vellore",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "One of the most commonly used fencing systems across Vellore due to its strength, flexibility, and cost-effectiveness.",
      details: "JFencing supplies high-quality galvanized chain link fencing across Ranipet SIPCOT, Katpadi industrial belt, and Arcot manufacturing zones to secure large perimeters while maintaining airflow and visibility.",
      benefits: ["High Visibility & Strength", "Heavy Galvanized Steel Mesh", "Ideal for Factories, Campuses & Layouts"],
      applications: ["Ranipet SIPCOT Industrial Parks", "Katpadi Educational Institutions", "Arcot Manufacturing Facilities", "Residential Layout Townships"],
    },
    {
      title: "Barbed Wire Fencing Services in Vellore",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Widely used in rural and agricultural regions of Vellore where large land areas need cost-effective protection.",
      details: "High-tensile barbed wire fencing installed with pre-stressed RCC concrete posts. Farmers in Gudiyatham, Arcot, and Pernambut rely on this system to secure paddy fields, groundnut farms, and mango orchards.",
      benefits: ["Maximum Cost Efficiency", "High Deterrent Barbed Strands", "Ideal for Gudiyatham & Pernambut Farmlands"],
      applications: ["Gudiyatham Paddy & Groundnut Farms", "Pernambut Mango Orchards", "Arcot Coconut Plantations", "Undeveloped Land Plot Boundaries"],
    },
    {
      title: "Concertina Coil Fencing Services in Vellore",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "A high-security fencing system used in sensitive and restricted industrial estates, warehouses, and government facilities.",
      details: "Helical concertina razor coil fencing engineered to stop forced entry and perimeter scaling. Essential for high-value manufacturing plants, leather export units, and logistics centers.",
      benefits: ["High-Security Anti-Climb Barrier", "Heavy Stainless / Galvanized Razor Wire", "Maximum Perimeter Intrusion Defense"],
      applications: ["Leather Manufacturing Export Units", "Industrial Estate Warehouses", "Restricted Utility Installations", "High-Security Compound Walls"],
    },
    {
      title: "PVC Chain Link Fencing Services in Vellore",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "An upgraded fencing solution providing additional protection against rust, corrosion, and chemical environmental damage.",
      details: "Features a thick protective polymer coating over hot-dip galvanized wire mesh. Highly suitable for modern residential layouts, gated communities, and educational campuses requiring low maintenance.",
      benefits: ["100% Rust & Chemical Resistance", "Clean Modern Aesthetic Finish", "Zero Maintenance Requirement"],
      applications: ["Katpadi Residential Townships", "Gated Villa Communities", "College & Hospital Grounds", "Commercial Showroom Compounds"],
    },
    {
      title: "RCC Cement Post Fencing Services in Vellore",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "Provides strong support and structural stability for chain link fencing, barbed wire fencing, and boundary protection systems.",
      details: "Pre-stressed RCC cement posts manufactured to withstand soil movement, weather changes, and long-term load pressure. Installed with concrete footings to ensure long-term structural alignment.",
      benefits: ["Pre-Stressed Heavy Concrete", "High Resistance to Weather & Soil Pressure", "Permanent Property Line Pillars"],
      applications: ["Industrial Compound Line Anchors", "Farmland Boundary Pillars", "Chain Link Line Posts", "Land Boundary Markers"],
    },
    {
      title: "Rock Stone Fencing Services in Vellore",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "A traditional and highly durable fencing method used in rural, agricultural, and hill-side regions of Vellore.",
      details: "Natural granite stone pillar fencing providing heavy physical boundary definition for rural farmlands and foothill plots around Jawadhu and Yelagiri borders. Delivers lifetime durability with zero maintenance.",
      benefits: ["Natural Heavy-Duty Granite Strength", "Zero Maintenance Requirement", "Lifetime Structural Stability"],
      applications: ["Rural Farmland Boundaries", "Foothill Plantation Slopes", "Estate Compound Enclosures", "Rustic Property Markers"],
    },
  ];

  const importancePoints = [
    { title: "Prevent Encroachment in Urban Belts", desc: "Establishes legal, permanent physical boundary lines in rapidly expanding residential and industrial zones.", icon: "fa-map-location-dot" },
    { title: "Protect Farmlands & Crops", desc: "Safeguards paddy fields, groundnut crops, and mango orchards from cattle intrusion and wildlife damage.", icon: "fa-wheat-awn" },
    { title: "Improve Industrial & Logistics Security", desc: "Provides high-security perimeter protection for manufacturing units, leather export warehouses, and storage yards.", icon: "fa-industry" },
    { title: "Secure Educational & Campus Lands", desc: "Ensures safety and controlled access for institutional campuses, colleges, and gated housing townships.", icon: "fa-graduation-cap" },
    { title: "Define Clear Legal Boundaries", desc: "Eliminates boundary disputes between neighbouring land owners using permanent physical fencing structures.", icon: "fa-compass-drafting" },
    { title: "Eliminate Unauthorized Occupation Risks", desc: "Provides an effective physical barrier against unauthorized entry, illegal dumping, and land trespassing.", icon: "fa-shield-halved" },
  ];

  const velloreAreas = [
    "Fencing Contractors in Vellore City",
    "Fencing Contractors in Katpadi",
    "Fencing Contractors in Gudiyatham",
    "Fencing Contractors in Arcot",
    "Fencing Contractors in Ranipet",
    "Fencing Contractors in Walajapet",
    "Fencing Contractors in Ambur",
    "Fencing Contractors in Pernambut",
    "Fencing Contractors in Sholinghur",
    "Fencing Contractors in Kaveripakkam",
    "Fencing Contractors in Timiri",
    "Fencing Contractors in Anaicut",
    "Fencing Contractors in Vaniyambadi",
    "Fencing Contractors in Pallikonda",
    "Fencing Contractors in KV Kuppam",
    "Fencing Contractors in Nemili",
    "Fencing Contractors in Odugathur",
    "Fencing Contractors in Kalavai",
    "Fencing Contractors in Alangayam",
    "Fencing Contractors in Jolarpet",
  ];

  const velloreFaqs = [
    {
      question: "Who are the best fencing contractors in Vellore?",
      answer: "JFencing is widely trusted among fencing contractors in Vellore for delivering industrial factory fencing, institutional campus boundaries, and agricultural land fencing across Katpadi, Gudiyatham, Arcot, and Ranipet.",
    },
    {
      question: "What fencing is best for educational institutions, housing layouts, and factories in Vellore?",
      answer: "Concertina Coil Fencing for high-security factories, PVC Coated Chain Link for educational campuses and housing townships, and heavy Galvanized Chain Link on RCC concrete posts for overall boundary strength.",
    },
    {
      question: "How much does fencing cost in Vellore?",
      answer: "Fencing cost in Vellore depends on the selected fencing type, boundary length, post specifications, and site terrain. Contact our Vellore team for a free site evaluation and itemized quote.",
    },
    {
      question: "Do you serve Katpadi, Gudiyatham, Arcot, and Ranipet?",
      answer: "Yes! We provide complete turnkey fencing services across all parts of Vellore district including Vellore city center, Katpadi, Gudiyatham, Arcot, Ranipet, Walajapet, Ambur, Pernambut, and surrounding areas.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Vellore`,
          description: velloreData.description,
          url: `${siteConfig.domain}/locations/vellore`,
          telephone: velloreData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: velloreData.address,
            addressLocality: "Vellore",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          },
        }}
      />

      {/* 1. HERO BANNER */}
      <section className="bg-[#111111] text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
                <i className="fas fa-location-dot text-brand-orange" />
                Vellore Industrial, Educational & Agro Corridor
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Vellore</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Complete Fencing Solutions Across Vellore Industrial Corridors, Educational Zones, Agricultural Belts, Residential Townships, and High-Growth Developing Areas.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Vellore" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${velloreData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Vellore Team: {velloreData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={velloreData.heroImage}
                  alt="Fencing Contractors in Vellore"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Vellore District
                  </span>
                  <span className="text-xs font-extrabold text-brand-orange bg-white px-3 py-1.5 rounded-lg shadow-md">
                    Turnkey Installation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW & DETAILED INTRODUCTION */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            VELLORE FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Complete Fencing Solutions Across Vellore Industrial, Educational & Agro Belts
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Vellore is one of the most strategically important and rapidly developing districts in Tamil Nadu, known for its strong presence in education, healthcare, leather industries, textile-related manufacturing, and expanding real estate development. The district plays a major role as a connecting hub between Chennai and Bengaluru, making it one of the most active regions for industrial growth and land investment.
            </p>
            <p>
              Areas like <strong className="text-gray-900">Katpadi, Gudiyatham, Arcot, Ranipet, Walajapet, and Ambur</strong> have seen rapid expansion in residential layouts, industrial estates, warehouses, institutional campuses, and agricultural land development. With this growth, land protection has become extremely important against encroachment and unauthorized usage.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the most trusted Fencing Contractors in Vellore</strong>, providing complete fencing solutions designed for industrial strength, agricultural durability, residential safety, and commercial security. Every project begins with detailed site analysis, material selection, and professional installation.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN VELLORE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN EXCELLENCE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Property Owners Choose JFencing in Vellore
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            We focus not only on installation but on complete boundary protection planning, material quality, and long-term structural stability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                  <i className={`fas ${item.icon}`} />
                </div>
                <h3 className="text-base font-black text-brand-dark group-hover:text-brand-orange transition-colors flex items-center gap-2">
                  <i className="fas fa-check-circle text-brand-orange text-sm shrink-0" />
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. COMPLETE FENCING SERVICES BY FENCING CONTRACTORS IN VELLORE */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            REGIONAL SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Complete Fencing Services by <span className="text-brand-orange">Fencing Contractors in Vellore</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            End-to-end fencing solutions across Vellore district for industrial estates, farmlands, educational campuses, and housing layouts.
          </p>
        </div>

        {/* Stacked Cards Layout */}
        <div className="service-cards-stack space-y-8 sm:space-y-12 md:space-y-16 pb-8 lg:pb-12">
          {fencingServices.map((service, index) => (
            <div
              key={service.slug}
              style={{
                top: `calc(5rem + ${index * 1.2}rem)`,
                zIndex: (index + 1) * 10,
              }}
              className="service-stack-card bg-white border border-gray-200 rounded-2xl md:rounded-3xl p-5 sm:p-7 lg:p-10 shadow-xl hover:border-brand-orange/50 transition-all duration-300 text-brand-dark"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
                {/* Left Content Column */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-4 lg:space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-orange text-white font-black flex items-center justify-center text-xs sm:text-sm shadow-md shadow-brand-orange/20">
                        0{index + 1}
                      </span>
                      <span className="text-xs font-black uppercase tracking-wider text-brand-orange bg-brand-orange/10 border border-brand-orange/30 px-3 py-1 rounded-full flex items-center gap-1.5">
                        <i className={`fas ${service.icon}`} />
                        {service.title}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-brand-dark tracking-tight leading-tight">
                      {service.title}
                    </h3>

                    <p className="text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                      {service.description}
                    </p>

                    <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                      {service.details}
                    </p>

                    {/* Applications & Highlights */}
                    <div className="pt-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-dark block mb-2">
                        Key Applications & Features:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {service.benefits.map((b, bIdx) => (
                          <span
                            key={bIdx}
                            className="bg-brand-light text-brand-dark border border-gray-200 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5"
                          >
                            <i className="fas fa-check text-brand-orange text-[10px]" />
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-gray-100">
                    <Link
                      href="/contact"
                      className="btn-pill btn-pill-orange text-xs sm:text-sm shadow-lg shadow-brand-orange/20"
                    >
                      <span>Get Vellore Site Quote</span>
                      <span className="btn-icon-wrapper">
                        <i className="fas fa-arrow-right text-xs" />
                      </span>
                    </Link>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-gray-600 hover:text-brand-orange transition-colors px-3 py-2"
                    >
                      <span>View Technical Specs</span>
                      <i className="fas fa-arrow-right text-xs" />
                    </Link>
                  </div>
                </div>

                {/* Right Image Column */}
                <div className="lg:col-span-5 relative flex min-h-[220px] sm:min-h-[280px] lg:min-h-full">
                  <div className="w-full h-full rounded-2xl md:rounded-3xl overflow-hidden shadow-xl relative group bg-brand-dark border border-gray-200">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute top-4 right-4 bg-brand-dark/90 backdrop-blur-md border border-white/20 text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-2">
                      <i className="fas fa-shield-halved text-brand-orange text-xs" />
                      <span>Certified Quality</span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-xs font-extrabold text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 flex items-center justify-between">
                      <span>Vellore Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS IMPORTANT IN VELLORE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CRITICAL BENEFIT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Important in Vellore
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Fencing plays a critical role in protecting property and maintaining boundary clarity in Vellore district due to rapid urbanization and industrial development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {importancePoints.map((pt, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/40 transition-all space-y-3"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-lg">
                <i className={`fas ${pt.icon}`} />
              </div>
              <h3 className="text-base font-extrabold text-brand-dark">{pt.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">{pt.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. AREAS COVERED BY FENCING CONTRACTORS IN VELLORE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            VELLORE DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas Covered by Fencing Contractors in Vellore
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            JFencing provides complete fencing coverage across industrial, educational, residential, and agricultural zones of Vellore district:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {velloreAreas.map((area, idx) => (
            <div
              key={idx}
              className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs hover:border-brand-orange hover:shadow-md transition-all flex items-center gap-3 group"
            >
              <div className="w-8 h-8 rounded-xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xs group-hover:bg-brand-orange group-hover:text-white transition-colors shrink-0">
                <i className="fas fa-location-dot" />
              </div>
              <span className="text-xs font-extrabold text-brand-dark group-hover:text-brand-orange transition-colors">
                {area}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* RECENT PROJECTS SHOWCASE */}
      <Projects />

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <i className="fas fa-circle-question text-brand-orange" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Frequently Asked Questions – Vellore
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Vellore.
          </p>
        </div>

        <div className="space-y-4">
          {velloreFaqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-2 hover:border-brand-orange/40 transition-colors"
            >
              <h3 className="text-base sm:text-lg font-black text-brand-dark flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-brand-orange/10 text-brand-orange text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                  Q
                </span>
                <span>{faq.question}</span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium pl-10">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CUSTOMER TRUST HIGHLIGHT & FINAL CTA BANNER MATCHING REFERENCE IMAGE DESIGN */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        {/* Customer Trust Highlight Banner */}
        <div className="bg-gradient-to-r from-brand-dark via-[#1e232a] to-brand-dark text-white p-7 sm:p-10 rounded-3xl border border-white/10 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-xs" />
                ))}
              </div>
              <span>TRUSTED VELLORE REGIONAL SERVICE GUARANTEE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Guaranteed Perimeter Security for Your Property in Vellore
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From Katpadi campus boundaries & Gudiyatham farmlands to Ranipet & Arcot industrial complexes, our site engineers ensure exact wire alignment, strong RCC post footing, and anti-tamper security.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
              <span>Book Free Survey</span>
              <span className="btn-icon-wrapper">
                <i className="fas fa-arrow-right text-xs" />
              </span>
            </Link>
            <a
              href={`tel:${velloreData.contactPhone.replace(/[^0-9+]/g, "")}`}
              className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
            >
              <i className="fas fa-phone-volume text-brand-orange mr-2" />
              <span>Call Specialist</span>
            </a>
          </div>
        </div>

        {/* Main CTA Section with Floating White Direct Consultation Card */}
        <div className="bg-brand-dark text-white p-8 sm:p-12 lg:p-16 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                READY TO SECURE YOUR LAND?
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Vellore</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Vellore fencing specialists are ready to visit your site, provide land measurements, and recommend the best cost-effective fencing design.
              </p>

              {/* Guarantees List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left">
                <div className="flex items-center gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                  <i className="fas fa-circle-check text-brand-orange text-sm shrink-0" />
                  <span className="text-xs font-bold text-gray-200">Free Doorstep Site Inspection</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                  <i className="fas fa-circle-check text-brand-orange text-sm shrink-0" />
                  <span className="text-xs font-bold text-gray-200">Itemized Cost Estimate</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                  <i className="fas fa-circle-check text-brand-orange text-sm shrink-0" />
                  <span className="text-xs font-bold text-gray-200">Direct Factory Materials</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                  <i className="fas fa-circle-check text-brand-orange text-sm shrink-0" />
                  <span className="text-xs font-bold text-gray-200">Fast Turnkey Installation</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href={`tel:${velloreData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Vellore Team: {velloreData.contactPhone}</span>
                </a>

                <Link
                  href="/contact"
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-7 py-4 shadow-xl"
                >
                  <span>Request Online Quote</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Column: Floating White Direct Consultation Card */}
            <div className="lg:col-span-5 bg-white text-brand-dark p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-2xl space-y-6">
              <div className="space-y-2 border-b border-gray-100 pb-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-brand-orange tracking-wider">INSTANT ASSISTANCE</span>
                  <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Site Engineers Active
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-brand-dark">Direct Consultation</h3>
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Vellore fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${velloreData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {velloreData.contactPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3.5 bg-emerald-50/60 rounded-2xl border border-emerald-200">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fab fa-whatsapp" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-emerald-700 block">WHATSAPP INSTANT CHAT</span>
                    <a
                      href={`https://wa.me/${velloreData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Vellore,%20I%20need%20a%20fencing%20quotation`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-black text-emerald-800 hover:underline"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-dark text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-location-dot" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">REGIONAL SERVICE AREA</span>
                    <span className="text-xs font-extrabold text-brand-dark block">Vellore District & Industrial Belts</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 text-center">
                <span className="text-[11px] text-gray-400 font-medium italic">
                  * Zero Obligation • Free Land Evaluation • 100% Quality Assurance
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
