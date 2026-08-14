import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const tiruppurData = locationsData.find((l) => l.slug === "tiruppur") || {
  name: "Tiruppur",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Tiruppur District, Tamil Nadu",
  description: "Tiruppur is globally known as the 'Knitwear Capital of India.' The region is filled with large-scale textile manufacturing units, dyeing factories, export companies, warehouses, and logistics centers.",
  heroImage: "/images/locations/tiruppur/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Tiruppur - Chain Link, Barbed Wire & Concertina Coil",
  description: "Professional Fencing Solutions Across Tiruppur, Avinashi, Palladam, Kangeyam, Dharapuram & Udumalpet.",
  path: "/locations/tiruppur",
  image: tiruppurData?.heroImage || "/images/locations/tiruppur/bn1.jpg",
});

export default function TiruppurLocationPage() {
  const whyChooseItems = [
    { title: "10+ Years Industrial Experience", desc: "Decade of proven performance securing large textile parks, export units & agricultural lands.", icon: "fa-clock-rotate-left" },
    { title: "High-Strength Factory Materials", desc: "Heavy hot-dip galvanized wire, anti-corrosive PVC mesh, and pre-stressed RCC posts.", icon: "fa-shield-halved" },
    { title: "Skilled Workforce for Large Scale", desc: "Field crews equipped for high-volume perimeter setup, foundation grouting, and anti-tamper security.", icon: "fa-user-gear" },
    { title: "Affordable Industrial & Agro Rates", desc: "Direct factory pricing with transparent, itemized estimates structured for any operational budget.", icon: "fa-tag" },
    { title: "Customized Fencing per Site Specs", desc: "Fencing systems engineered according to chemical emissions, security level, terrain, and wind exposure.", icon: "fa-sliders" },
    { title: "On-Time Project Execution", desc: "Rapid project mobilization ensuring export facility and farm perimeters are secured without delay.", icon: "fa-bolt" },
    { title: "Service Across Tiruppur District", desc: "Complete regional coverage across Avinashi, Palladam, Kangeyam, Dharapuram, Udumalpet & Vellakoil.", icon: "fa-map-location-dot" },
    { title: "Free Technical Site Inspection", desc: "Free doorstep site measurement, structural evaluation, and custom perimeter layout plan.", icon: "fa-clipboard-check" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Tiruppur",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Widely used in textile factories, industrial estates, schools, and residential layouts. It provides strong boundary protection with visibility.",
      details: "JFencing supplies heavy-gauge hot-dip galvanized chain link fencing across Tiruppur. Engineered with anti-corrosion zinc coating for high durability around textile hubs, logistics parks, and housing plots.",
      benefits: ["Clear Visibility & Air Circulation", "Heavy Galvanized Steel Wire", "Ideal for Textile Hubs, Schools & Estates"],
      applications: ["Textile Industrial Parks", "Educational Campuses", "Logistics & Warehouses", "Commercial Property Compounds", "Open Land Layouts"],
    },
    {
      title: "Barbed Wire Fencing in Tiruppur",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Best suited for agricultural lands, coconut farms, and open plots in rural areas like Kangeyam and Dharapuram.",
      details: "High-tensile barbed wire fencing installed with pre-stressed RCC cement posts. Provides an economical deterrent to protect agricultural crops, coconut groves, and open plots from cattle and trespassing.",
      benefits: ["Maximum Cost Efficiency", "High Deterrent Barbed Strands", "Ideal for Farmlands & Coconut Groves"],
      applications: ["Kangeyam Coconut Farms", "Dharapuram Agricultural Belts", "Udumalpet Windmill Land Perimeters", "Vacant Land Plot Boundaries"],
    },
    {
      title: "Concertina Coil Fencing in Tiruppur",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "High-security fencing used in export units, warehouses, dyeing factories, and restricted industrial zones.",
      details: "Helical concertina razor coil fencing engineered to stop unauthorized scaling and forced entry. Vital for high-value knitwear export warehouses, dyeing plants, and restricted utility premises.",
      benefits: ["High-Security Anti-Climb Barrier", "Heavy Stainless / Galvanized Razor Wire", "Maximum Perimeter Intrusion Defense"],
      applications: ["Knitwear Export Factories", "Dyeing & Bleaching Units", "Palladam Industrial Estates", "High-Value Cargo Warehouses"],
    },
    {
      title: "PVC Chain Link Fencing in Tiruppur",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "Rust-resistant fencing ideal for humid industrial environments and residential areas.",
      details: "Features a thick protective polymer coating over hot-dip galvanized wire mesh. Resistant to moisture, humidity, and atmospheric industrial emissions near textile processing zones.",
      benefits: ["100% Rust & Corrosion Protection", "Aesthetic Clean Modern Finish", "Zero Maintenance Requirement"],
      applications: ["Dyeing Unit Compounds", "Residential Villas & Townships", "Commercial Showrooms", "Park & Sports Ground Perimeters"],
    },
    {
      title: "RCC Cement Posts in Tiruppur",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "Provides strong structural stability for all types of fencing systems used in industrial zones.",
      details: "Pre-stressed RCC cement posts manufactured for heavy load capacity and soil stability. Deeply grouted with concrete footings to maintain long-term alignment across industrial compounds.",
      benefits: ["Pre-Stressed Heavy Concrete", "High Weather & Ground Resistance", "Permanent Property Line Pillars"],
      applications: ["Factory Compound Line Anchors", "Farmland Boundary Pillars", "Chain Link Line Posts", "Land Boundary Markers"],
    },
    {
      title: "Rock Stone Fencing in Tiruppur",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Used in agricultural and rural boundary protection for long-lasting durability.",
      details: "Natural granite stone pillar fencing providing heavy physical boundary definition for rural farmlands in Kangeyam, Dharapuram, and Udumalpet. Delivers lifetime durability with zero maintenance.",
      benefits: ["Natural Heavy-Duty Granite Strength", "Zero Maintenance Requirement", "Lifetime Structural Stability"],
      applications: ["Rural Farmland Boundaries", "Estate Compound Enclosures", "Windmill Plot Boundaries", "Rustic Property Markers"],
    },
  ];

  const importancePoints = [
    { title: "Protect Textile Factories & Export Units", desc: "Safeguards valuable raw materials, finished garments, and industrial machinery from theft and unauthorized access.", icon: "fa-industry" },
    { title: "Prevent Encroachment in Industrial Corridors", desc: "Establishes permanent, legal physical boundary lines in rapidly expanding industrial and commercial belts.", icon: "fa-map-location-dot" },
    { title: "Secure Warehouses & Logistics Hubs", desc: "Provides heavy-duty perimeter protection for knitwear export warehouses and logistics centers.", icon: "fa-warehouse" },
    { title: "Protect Agricultural & Rural Lands", desc: "Safeguards coconut farms, agricultural crops, and livestock from stray cattle and trespassing.", icon: "fa-wheat-awn" },
    { title: "Define Clear Property Boundaries", desc: "Eliminates boundary disputes with neighbouring property owners using permanent physical fencing.", icon: "fa-compass-drafting" },
    { title: "Improve Safety & Controlled Access", desc: "Enhances site security and controls movement of unauthorized personnel into industrial compounds.", icon: "fa-shield-halved" },
  ];

  const propertyTypes = [
    { title: "Textile Manufacturing Units (Tiruppur Belt)", desc: "Heavy-duty chain link and concertina coil fencing engineered for knitwear units and export parks.", icon: "fa-shirt" },
    { title: "Dyeing Factories & Export Units", desc: "Chemical-resistant PVC coated chain link fencing built to withstand industrial moisture.", icon: "fa-industry" },
    { title: "Warehouses & Logistics Centers", desc: "High-security anti-climb concertina razor wire and galvanized fencing for storage yards.", icon: "fa-warehouse" },
    { title: "Residential Layouts & Housing Areas", desc: "Aesthetic PVC chain link and galvanized fencing for housing plots, gated layouts, and private villas.", icon: "fa-city" },
    { title: "Agricultural Lands (Kangeyam, Dharapuram, Udumalpet)", desc: "Barbed wire and chain link fencing with RCC posts engineered for farmland & coconut grove protection.", icon: "fa-wheat-awn" },
    { title: "Commercial Properties & Shops", desc: "Professional perimeter enclosures for retail spaces, commercial plots, and business premises.", icon: "fa-store" },
    { title: "Open Plots & Industrial Lands", desc: "Cost-effective barbed wire or chain link fencing to secure open industrial plots and vacant lands.", icon: "fa-vector-square" },
  ];

  const tiruppurAreas = [
    "Fencing Contractors in Tiruppur City",
    "Fencing Contractors in Avinashi",
    "Fencing Contractors in Palladam",
    "Fencing Contractors in Kangeyam",
    "Fencing Contractors in Dharapuram",
    "Fencing Contractors in Udumalpet",
    "Fencing Contractors in Avinashipalayam",
    "Fencing Contractors in Pongalur",
    "Fencing Contractors in Perumanallur",
    "Fencing Contractors in Kundadam",
    "Fencing Contractors in Vellakoil",
  ];

  const tiruppurFaqs = [
    {
      question: "Who are the best fencing contractors in Tiruppur?",
      answer: "JFencing is widely trusted among fencing contractors in Tiruppur for delivering heavy-duty industrial fencing, textile park perimeter protection, and durable farm fencing across Avinashi, Palladam, Kangeyam, and Udumalpet.",
    },
    {
      question: "What fencing is best for textile manufacturing units and export warehouses in Tiruppur?",
      answer: "Concertina Coil Razor Fencing paired with PVC Chain Link or heavy Galvanized Chain Link on RCC cement posts offers maximum anti-climb security and rust resistance.",
    },
    {
      question: "How much does fencing cost in Tiruppur?",
      answer: "Fencing cost in Tiruppur depends on the selected fencing type, boundary length, post specifications, and site terrain. Contact our Tiruppur team for a free site evaluation and itemized quote.",
    },
    {
      question: "Do you serve Avinashi, Palladam, Kangeyam, and Udumalpet?",
      answer: "Yes! We provide complete turnkey fencing services across all parts of Tiruppur district including Tiruppur city center, Avinashi, Palladam, Kangeyam, Dharapuram, Udumalpet, Vellakoil, and surrounding areas.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Tiruppur`,
          description: tiruppurData.description,
          url: `${siteConfig.domain}/locations/tiruppur`,
          telephone: tiruppurData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: tiruppurData.address,
            addressLocality: "Tiruppur",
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
                Tiruppur Industrial Knitwear & Textile Hub
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Tiruppur</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Professional Fencing Solutions Across Tiruppur and Nearby Industrial–Textile Hubs like Avinashi, Palladam, Kangeyam, Dharapuram, Udumalpet & Surrounding Belts.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Tiruppur" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${tiruppurData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Tiruppur Team: {tiruppurData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={tiruppurData.heroImage}
                  alt="Fencing Contractors in Tiruppur"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Tiruppur District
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
            TIRUPPUR FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Professional Fencing Solutions Across Tiruppur & Textile Industrial Hubs
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Tiruppur is one of Tamil Nadu’s most powerful industrial districts, globally known as the <strong className="text-gray-900">“Knitwear Capital of India.”</strong> The region is filled with large-scale textile manufacturing units, dyeing factories, export companies, warehouses, logistics centers, and rapidly growing residential developments. Alongside industrial growth, surrounding rural areas support agriculture, coconut farms in <strong className="text-gray-900">Kangeyam and Dharapuram</strong>, and wind energy lands in <strong className="text-gray-900">Udumalpet</strong>.
            </p>
            <p>
              With continuous expansion of factories, commercial buildings, and real estate layouts, property protection has become a top priority. Strong fencing is essential to safeguard industrial units, secure land parcels, and prevent encroachment in high-demand zones.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the most trusted Fencing Contractors in Tiruppur</strong>, offering complete fencing solutions for textile industries, factories, warehouses, agricultural lands, residential properties, commercial buildings, and open plots. We deliver durable, high-strength fencing systems designed for heavy industrial usage and long-term security.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN TIRUPPUR */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            INDUSTRIAL EXCELLENCE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Property Owners Trust JFencing in Tiruppur
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            JFencing is widely preferred among Fencing Contractors in Tiruppur because we understand the industrial requirements of the region and deliver fencing solutions that meet both safety and durability standards.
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

      {/* 4. COMPLETE FENCING SERVICES IN TIRUPPUR */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            REGIONAL SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Services in <span className="text-brand-orange">Tiruppur</span> Region
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Complete fencing solutions for textile units, export warehouses, agricultural farmlands, and residential layouts across Tiruppur.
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
                      <span>Get Tiruppur Site Quote</span>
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
                      <span>Tiruppur Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS IMPORTANT IN TIRUPPUR */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CRITICAL REQUIREMENT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Important in Tiruppur
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Tiruppur’s industrial expansion and land demand make fencing a critical requirement for protection and asset security.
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

      {/* 6. FENCING SOLUTIONS FOR EVERY PROPERTY TYPE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            VERSATILE COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Solutions for Every Property Type
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Specialized fencing solutions engineered for textile industrial units, export hubs, farmlands, and residential plots across Tiruppur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {propertyTypes.map((pt, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/40 transition-all space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-dark text-white flex items-center justify-center text-lg">
                <i className={`fas ${pt.icon} text-brand-orange`} />
              </div>
              <h3 className="text-base font-extrabold text-brand-dark">{pt.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">{pt.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. AREAS WE SERVE IN TIRUPPUR AND NEARBY REGIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            TIRUPPUR DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Tiruppur and Nearby Regions
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            JFencing provides complete fencing coverage across industrial, agricultural, and residential zones of Tiruppur district:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tiruppurAreas.map((area, idx) => (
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

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <i className="fas fa-circle-question text-brand-orange" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Frequently Asked Questions – Tiruppur
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Tiruppur.
          </p>
        </div>

        <div className="space-y-4">
          {tiruppurFaqs.map((faq, index) => (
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

      {/* 9. CUSTOMER TRUST HIGHLIGHT & FINAL CTA BANNER MATCHING REFERENCE IMAGE DESIGN */}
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
              <span>TRUSTED INDUSTRIAL SERVICE GUARANTEE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Guaranteed Perimeter Security for Your Property in Tiruppur
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From Tiruppur city textile manufacturing units & Palladam industrial parks to Kangeyam, Dharapuram & Udumalpet farmlands, our site engineers ensure exact wire alignment, strong RCC post footing, and anti-tamper security.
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
              href={`tel:${tiruppurData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Tiruppur</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Tiruppur fencing specialists are ready to visit your site, provide land measurements, and recommend the best cost-effective fencing design.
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
                  href={`tel:${tiruppurData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Tiruppur Team: {tiruppurData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Tiruppur fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${tiruppurData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {tiruppurData.contactPhone}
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
                      href={`https://wa.me/${tiruppurData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Tiruppur,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Tiruppur District & Nearby Zones</span>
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
