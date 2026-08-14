import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const coimbatoreData = locationsData.find((l) => l.slug === "coimbatore") || {
  name: "Coimbatore",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Coimbatore District, Tamil Nadu",
  description: "JFencing is one of the most trusted Fencing Contractors in Coimbatore, providing complete fencing solutions designed for industrial strength, agricultural durability, residential safety, and commercial security across Coimbatore district.",
  heroImage: "/images/locations/coimbatore/bn5.png",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Coimbatore - Chain Link, Barbed Wire & Concertina Coil",
  description: "JFencing is one of the most trusted Fencing Contractors in Coimbatore, offering complete fencing solutions for agricultural, industrial, commercial, and residential properties across Coimbatore District.",
  path: "/locations/coimbatore",
  image: coimbatoreData?.heroImage || "/images/locations/coimbatore/bn5.png",
});

export default function CoimbatoreLocationPage() {
  const whyChooseItems = [
    { title: "10+ Years of Industry Experience", desc: "Proven track record handling large-scale industrial, agricultural, and residential fencing projects across Tamil Nadu.", icon: "fa-award" },
    { title: "High-Quality Weather-Resistant Materials", desc: "Heavy hot-dip GI wire, UV-stabilized PVC mesh, high-tensile barbed wire, and pre-stressed RCC cement posts.", icon: "fa-shield-halved" },
    { title: "Skilled Technical Installation Team", desc: "In-house technical workers specialized in post alignment, ground excavation, and high-tension wire weaving.", icon: "fa-user-gear" },
    { title: "Custom Designed Fencing Systems", desc: "Tailored fence height, wire gauge thickness, post spacing, and top barb configurations for every property type.", icon: "fa-sliders" },
    { title: "Affordable & Transparent Pricing", desc: "Direct factory pricing with detailed per-foot break-ups and zero hidden installation charges.", icon: "fa-calculator" },
    { title: "On-Time Project Completion Guarantee", desc: "Fast site mobilization executing up to 500+ linear feet of fence installation daily.", icon: "fa-clock-rotate-left" },
    { title: "Coverage Across Entire Coimbatore District", desc: "Serving Coimbatore City, Gandhipuram, Peelamedu, Saravanampatti, Pollachi, Kinathukadavu, Annur, Mettupalayam, and all surrounding regions.", icon: "fa-map-location-dot" },
    { title: "Free Site Inspection & Consultation", desc: "Doorstep perimeter measurement and terrain evaluation by expert fencing engineers.", icon: "fa-clipboard-check" },
    { title: "Strong After-Sales Support & Guidance", desc: "Comprehensive structural alignment checks and maintenance advice for decades of stability.", icon: "fa-headset" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Coimbatore",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain Link Fencing in Coimbatore is one of the most widely used fencing systems due to its durability, flexibility, and cost-effectiveness. It is commonly installed in industrial estates, IT parks, residential layouts, schools, colleges, sports grounds, and agricultural lands.",
      details: "In industrial areas such as SIDCO, Kurichi, and Ganapathy, chain link fencing is used to secure large factory perimeters while maintaining visibility and ventilation. In residential areas like Saravanampatti and Peelamedu, it is widely used in gated communities and apartment complexes for boundary definition and safety. In agricultural regions like Pollachi and Annur, chain link fencing helps protect farmland, coconut plantations, and crop fields from encroachment and animal intrusion.",
      benefits: ["High Durability & Flexibility", "Ideal for SIDCO Industrial Estates", "Protects Farmlands & IT Parks"],
      applications: ["SIDCO, Kurichi & Ganapathy", "Saravanampatti & Peelamedu", "Pollachi & Annur Agriculture", "Gated Communities & Parks"],
    },
    {
      title: "Barbed Wire Fencing in Coimbatore",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed Wire Fencing in Coimbatore is one of the most economical and widely used fencing systems for agricultural and rural lands. Farmers prefer this fencing type due to its affordability and ability to cover large boundary areas.",
      details: "It is commonly used in coconut farms, banana plantations, turmeric fields, and open agricultural lands in Pollachi, Kinathukadavu, and surrounding rural belts. It helps prevent cattle intrusion, crop damage, and unauthorized land access. Barbed wire fencing is also widely used for boundary marking in large undeveloped plots and expansion lands where cost-effective protection is required.",
      benefits: ["Maximum Cost Efficiency", "Cattle & Wildlife Deterrence", "Ideal for Coconut & Banana Groves"],
      applications: ["Pollachi Coconut Farms", "Kinathukadavu Farmlands", "Turmeric & Crop Fields", "Undeveloped Land Boundaries"],
    },
    {
      title: "Concertina Coil Fencing in Coimbatore",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Concertina Coil Fencing in Coimbatore is a high-security fencing system used in industrial zones, warehouses, IT campuses, and restricted-access areas.",
      details: "It provides strong physical deterrence against intrusion and is widely used in factories, storage units, and sensitive operational zones where security is a top priority. Industrial areas in Coimbatore prefer concertina fencing due to its durability, tamper resistance, and long-term protection capability for valuable assets.",
      benefits: ["Maximum Anti-Intrusion Deterrence", "High Cut & Tamper Resistance", "Ideal for Industrial & Warehouses"],
      applications: ["Saravanampatti IT Campuses", "Kurichi Industrial Units", "Warehouse Storage Yards", "Restricted Factory Corridors"],
    },
    {
      title: "PVC Chain Link Fencing in Coimbatore",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "PVC Chain Link Fencing in Coimbatore is an advanced fencing solution designed for enhanced corrosion resistance and improved visual appearance. It is widely used in residential communities, educational institutions, and modern commercial properties.",
      details: "The PVC coating protects against rust and environmental wear, making it ideal for long-term outdoor use. It is especially suitable for gated communities, IT parks, and urban residential layouts. This fencing system provides both aesthetic value and strong boundary protection, making it a preferred choice in modern developments.",
      benefits: ["Weatherproof Polymer Coating", "Modern Architectural Appearance", "Ideal for IT Parks & Gated Villas"],
      applications: ["Gated Communities & Villas", "Peelamedu Educational Campuses", "IT Parks & Commercial Grounds", "Urban Residential Layouts"],
    },
    {
      title: "RCC Cement Post Fencing in Coimbatore",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "RCC Cement Posts in Coimbatore are essential structural components used to support fencing systems across agricultural, industrial, and residential projects.",
      details: "These posts offer high strength, durability, and stability, especially in varied soil conditions found across Coimbatore district. They ensure proper alignment and long-term support for chain link and barbed wire fencing systems. JFencing ensures precise installation techniques to maximize strength and durability.",
      benefits: ["Pre-Stressed Heavy Concrete", "High Flexural & Ground Stability", "Rot & Corrosion Impervious"],
      applications: ["Farmland Boundaries", "Industrial Factory Walls", "Wire Tension Support", "Long-Term Property Lines"],
    },
    {
      title: "Rock Stone Fencing in Coimbatore",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Rock Stone Fencing in Coimbatore is a traditional and highly durable fencing method commonly used in rural and agricultural areas.",
      details: "It is widely used in large farmland boundaries, hillside agricultural regions, and open rural properties. This fencing system provides natural strength and permanent boundary protection with minimal maintenance requirements. Farmers prefer rock stone fencing for its long-term stability and resistance to environmental changes.",
      benefits: ["Natural Granite Pillar Strength", "Zero Maintenance Lifetime", "Ideal for Hillside & Farmlands"],
      applications: ["Pollachi & Annur Hill Belts", "Large Farmland Estates", "Rural Boundary Markers", "Natural Rustic Layouts"],
    },
  ];

  const coimbatoreAreas = [
    "Fencing Contractors in Coimbatore City",
    "Fencing Contractors in Gandhipuram",
    "Fencing Contractors in Peelamedu",
    "Fencing Contractors in Saravanampatti",
    "Fencing Contractors in Singanallur",
    "Fencing Contractors in Ganapathy",
    "Fencing Contractors in Ukkadam",
    "Fencing Contractors in Saibaba Colony",
    "Fencing Contractors in Vadavalli",
    "Fencing Contractors in Kalapatti",
    "Fencing Contractors in Sulur",
    "Fencing Contractors in Annur",
    "Fencing Contractors in Mettupalayam",
    "Fencing Contractors in Pollachi",
    "Fencing Contractors in Kinathukadavu",
    "Fencing Contractors in Perur",
    "Fencing Contractors in Thudiyalur",
    "Fencing Contractors in Irugur",
    "Fencing Contractors in Kovaipudur",
  ];

  const qualityMaterials = [
    { name: "Chain Link Mesh", detail: "Heavy GI & PVC Coated Diamond Woven Mesh" },
    { name: "High-Tensile Barbed Wire", detail: "Dual-Strand Galvanized Sharp Barbed Wire" },
    { name: "Concertina Razor Coils", detail: "High-Deterrent Anti-Climb Spiral Coils" },
    { name: "PVC-Coated Mesh", detail: "UV-Stabilized Weatherproof Polymer Coating" },
    { name: "RCC Cement Posts", detail: "Heavy Pre-Stressed Reinforced Concrete Pillars" },
    { name: "Rock Stone Supports", detail: "Durable Natural Granite & Stone Pillars" },
    { name: "Galvanized Steel Components", detail: "Corrosion-Resistant Tension Wires & Brackets" },
  ];

  const importancePoints = [
    {
      title: "Farmland & Crop Protection",
      desc: "Protects coconut plantations, banana farms, turmeric cultivation, and mixed crops in Pollachi, Kinathukadavu, and Annur from cattle and wildlife.",
      icon: "fa-wheat-awn",
    },
    {
      title: "Industrial Asset Security",
      desc: "Safeguards textile manufacturing plants, engineering casting units, pump industries, and SIDCO warehouse yards from theft and unauthorized access.",
      icon: "fa-building-shield",
    },
    {
      title: "IT & Residential Layout Safety",
      desc: "Provides clear boundary definition, privacy, and controlled access for IT campuses, gated communities, and residential plots in Saravanampatti and Peelamedu.",
      icon: "fa-house-lock",
    },
    {
      title: "Encroachment Prevention",
      desc: "Establishes clear, legally compliant boundary markers to protect high-value agricultural, commercial, and real estate land across Coimbatore.",
      icon: "fa-map-location-dot",
    },
    {
      title: "Commercial Property Value",
      desc: "Well-fenced commercial sites retain higher market value, clearer documentation, and lower dispute risks in expanding urban zones.",
      icon: "fa-chart-line",
    },
    {
      title: "Peace of Mind",
      desc: "Eliminates boundary disputes with neighboring landowners through permanent, robust physical boundary markers.",
      icon: "fa-handshake-angle",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Coimbatore`,
          description: coimbatoreData.description,
          url: `${siteConfig.domain}/locations/coimbatore`,
          telephone: coimbatoreData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: coimbatoreData.address,
            addressLocality: "Coimbatore",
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
                Coimbatore Industrial & Agricultural Hub
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Coimbatore</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Professional Fencing Solutions for Industrial Estates, Agricultural Farmlands, Residential Layouts, and Commercial Properties Across Coimbatore District.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Coimbatore" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${coimbatoreData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Coimbatore Team: {coimbatoreData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={coimbatoreData.heroImage}
                  alt="Fencing Contractors in Coimbatore"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Coimbatore Region
                  </span>
                  <span className="text-xs font-extrabold text-brand-orange bg-white px-3 py-1.5 rounded-lg shadow-md">
                    100% Turnkey Installation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW & DISTRICT BACKGROUND */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            DISTRICT FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Complete Fencing Solutions Across Agricultural, Industrial & Residential Belts in Coimbatore
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Agricultural land in Coimbatore district remains highly valuable and productive, especially in areas like <strong className="text-gray-900">Pollachi, Kinathukadavu, Annur, and Perur</strong> regions where coconut plantations, banana farms, turmeric cultivation, and mixed cropping systems are widely practiced. These lands require strong fencing systems to protect crops from cattle intrusion, wildlife interference, and unauthorized land access. In these rural and agricultural zones, Fencing Contractors in Coimbatore play a key role in delivering durable and long-lasting fencing solutions that ensure complete farmland protection.
            </p>
            <p>
              At the same time, Coimbatore’s industrial growth is extremely strong, with thousands of micro, small, and large-scale industries operating in textile manufacturing, engineering goods, casting units, pump industries, and export-oriented production units. Industrial corridors in <strong className="text-gray-900">Saravanampatti, Kurichi, Ganapathy, and SIDCO estates</strong> require high-security fencing systems to protect machinery, warehouses, raw materials, and restricted operational zones. Professional Fencing Contractors in Coimbatore ensure that industrial fencing systems are designed with maximum strength, safety, and durability.
            </p>
            <p>
              Residential development has also expanded significantly due to IT growth and employment opportunities. Areas like <strong className="text-gray-900">Saravanampatti, Peelamedu, Kalapatti, Vadavalli, and Singanallur</strong> have become major residential hotspots with gated communities, apartment complexes, and plotted developments. These properties require strong fencing systems for safety, privacy, and clear boundary definition.
            </p>
            <p>
              Commercial establishments, educational institutions, and healthcare facilities across Coimbatore also require structured fencing systems to ensure controlled access, security management, and asset protection. With increasing land value and urban expansion, fencing has become a critical infrastructure requirement in almost every sector.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the most trusted Fencing Contractors in Coimbatore</strong>, providing complete fencing solutions designed for industrial strength, agricultural durability, residential safety, and commercial security. Our fencing systems are engineered to perform in diverse environmental conditions including heavy rainfall zones, industrial exposure areas, and high-moisture regions.
            </p>
            <p>
              We provide complete end-to-end fencing solutions including planning, material selection, design customization, and professional installation. Every project is executed with precision to ensure long-lasting strength, stability, and minimal maintenance requirements.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN COIMBATORE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN EXPERTISE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing as Your Fencing Contractors in Coimbatore?
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing is a reliable fencing service provider with strong experience in handling large-scale industrial, agricultural, and residential fencing projects across Coimbatore district.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                  <i className={`fas ${item.icon}`} />
                </div>
                <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors flex items-center gap-2">
                  <i className="fas fa-check-circle text-brand-orange text-sm" />
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#fafaf7] border border-gray-200 rounded-2xl p-6 text-center text-sm font-bold text-gray-700">
          <i className="fas fa-mountain-sun text-brand-orange mr-2 text-base" />
          We understand Coimbatore’s mixed environment of industrial zones, agricultural lands, and urban developments, allowing us to design fencing systems that perform effectively under different land conditions and usage requirements.
        </div>
      </section>

      {/* 4. COMPLETE FENCING SERVICES IN COIMBATORE */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            OUR CORE COIMBATORE SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Complete Fencing Services in <span className="text-brand-orange">Coimbatore</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            JFencing offers a wide range of fencing solutions tailored for industrial, agricultural, residential, and commercial properties across Coimbatore district.
          </p>
        </div>

        {/* Stacked Cards Layout matching Homepage ServicesSection */}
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
                {/* Left Content Column (7 Cols) */}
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

                    {/* Key Applications & Highlights Badges */}
                    <div className="pt-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-dark block mb-2">
                        Coimbatore Applications & Key Highlights:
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
                      <span>Get Coimbatore Site Quote</span>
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

                {/* Right Image Column (5 Cols) */}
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
                      <span>Coimbatore Service Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS IMPORTANT IN COIMBATORE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CRITICAL BENEFIT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Important in Coimbatore
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Coimbatore district consists of industrial zones, agricultural lands, IT corridors, residential developments, and commercial expansion areas. Proper fencing is essential to protect these properties from encroachment, unauthorized access, and boundary disputes.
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

        <div className="bg-brand-dark text-white p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-lg font-black text-white">Protect Your Investment in Coimbatore</h4>
            <p className="text-xs text-gray-300">Without proper fencing systems, landowners face risks such as property encroachment, crop damage, and security vulnerabilities. A strong fencing system ensures long-term protection and stability.</p>
          </div>
          <Link href="/contact" className="btn-pill btn-pill-orange text-xs font-black shrink-0 px-6 py-3">
            Schedule Site Survey
          </Link>
        </div>
      </section>

      {/* 6. AREAS WE SERVE IN COIMBATORE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            LOCAL DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Coimbatore
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing provides complete fencing coverage across all major industrial, residential, commercial, and agricultural zones in Coimbatore district.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {coimbatoreAreas.map((area, idx) => (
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

      {/* RECENT COMPLETED PROJECTS SHOWCASE */}
      <Projects />

      {/* 7. QUALITY MATERIALS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange text-white flex items-center justify-center text-xl shadow-md">
              <i className="fas fa-boxes-stacked" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-brand-dark">Quality Materials for Long-Lasting Fencing</h3>
              <p className="text-xs text-gray-500 font-medium">Engineered to withstand heavy rainfall, industrial exposure, soil variations, and long-term outdoor usage in Coimbatore</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
            The durability of fencing systems depends heavily on material quality. JFencing uses only high-grade, corrosion-resistant materials to ensure long-term performance in industrial and agricultural environments.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {qualityMaterials.map((mat, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#fafaf7] border border-gray-200 flex items-start gap-3">
                <i className="fas fa-shield-halved text-brand-orange text-base mt-0.5" />
                <div>
                  <h4 className="text-sm font-extrabold text-brand-dark">{mat.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">{mat.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHY PROPERTY OWNERS TRUST JFENCING */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <i className="fas fa-certificate text-brand-orange" />
            PROVEN REGIONAL TRUST & EXCELLENCE
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-dark leading-tight">
            Why Property Owners Trust <span className="text-brand-orange">JFencing</span> in Coimbatore
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
            JFencing has successfully completed fencing projects across industrial estates, agricultural lands, residential layouts, and commercial properties in Coimbatore district. Our focus on quality, durability, and customized solutions makes us a trusted fencing contractor in the region.
          </p>
        </div>

        {/* Key Performance Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-md text-center space-y-1 hover:border-brand-orange/40 transition-colors">
            <div className="text-3xl sm:text-4xl font-black text-brand-orange">1,500+</div>
            <div className="text-xs sm:text-sm font-extrabold text-brand-dark uppercase tracking-wider">Projects Completed</div>
            <div className="text-[11px] text-gray-500 font-medium">Across Tamil Nadu</div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-md text-center space-y-1 hover:border-brand-orange/40 transition-colors">
            <div className="text-3xl sm:text-4xl font-black text-brand-dark">10+ Years</div>
            <div className="text-xs sm:text-sm font-extrabold text-brand-dark uppercase tracking-wider">Field Experience</div>
            <div className="text-[11px] text-gray-500 font-medium">Fencing Specialization</div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-md text-center space-y-1 hover:border-brand-orange/40 transition-colors">
            <div className="text-3xl sm:text-4xl font-black text-brand-orange">100%</div>
            <div className="text-xs sm:text-sm font-extrabold text-brand-dark uppercase tracking-wider">Factory Direct</div>
            <div className="text-[11px] text-gray-500 font-medium">Zero Middleman Markup</div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-md text-center space-y-1 hover:border-brand-orange/40 transition-colors">
            <div className="text-3xl sm:text-4xl font-black text-brand-dark">24 Hours</div>
            <div className="text-xs sm:text-sm font-extrabold text-brand-dark uppercase tracking-wider">Response Time</div>
            <div className="text-[11px] text-gray-500 font-medium">Coimbatore Site Visits</div>
          </div>
        </div>

        {/* Trust Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-tag" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              Factory Direct Rates & Itemized Quotes
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              No hidden fees or unexpected costs. We provide crystal-clear per-foot quotes for materials, RCC posts, and labor installation.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-shield-halved" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              Heavy Anti-Corrosion GI & PVC Coating
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Engineered to perform in heavy rainfall zones, industrial exposure areas, and high-moisture regions in Coimbatore.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-user-gear" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              In-House Certified Installation Crews
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              We never subcontract. Our dedicated technicians execute precise post anchoring, ground leveling, and mechanical wire tensioning.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-compass-drafting" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              Custom Engineering for Every Land Type
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Tailored configurations for Pollachi farmlands, Saravanampatti IT campuses, and Kurichi SIDCO industrial units.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-bolt" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              Rapid Mobilization & Fast Execution
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Capable of completing up to 500+ linear feet per day, securing your property boundary without project delays.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-handshake-angle" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              Free Site Survey & Structural Warranty
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Free doorstep terrain assessment and long-term structural alignment assurance for complete peace of mind.
            </p>
          </div>
        </div>

        {/* Customer Trust Highlight Banner */}
        <div className="bg-gradient-to-r from-brand-dark via-[#1e232a] to-brand-dark text-white p-7 sm:p-10 rounded-3xl border border-white/10 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-xs" />
                ))}
              </div>
              <span>Trusted Local Service Guarantee</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Guaranteed Perimeter Security for Your Property in Coimbatore
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From small residential boundary plots to sprawling industrial factory complexes and agricultural estates, our site engineers ensure exact wire alignment, strong post footing, and anti-tamper security.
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
              href={`tel:${coimbatoreData.contactPhone.replace(/[^0-9+]/g, "")}`}
              className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
            >
              <i className="fas fa-phone-volume text-brand-orange mr-2" />
              <span>Call Specialist</span>
            </a>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-brand-dark text-white p-8 sm:p-12 lg:p-16 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                READY TO SECURE YOUR LAND?
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Coimbatore</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Looking for reliable Fencing Contractors in Coimbatore? JFencing provides complete fencing solutions including Chain Link Fencing, Barbed Wire Fencing, Concertina Coil Fencing, PVC Chain Link Fencing, RCC Cement Posts, and Rock Stone Fencing. Contact our team today for a free site inspection and customized quotation.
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
                  href={`tel:${coimbatoreData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Coimbatore Team: {coimbatoreData.contactPhone}</span>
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

            {/* Right Contact / Quick Assistance Card */}
            <div className="lg:col-span-5 bg-white text-brand-dark p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-2xl space-y-6">
              <div className="space-y-2 border-b border-gray-100 pb-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-brand-orange tracking-wider">Instant Assistance</span>
                  <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Site Engineers Active
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-brand-dark">Direct Consultation</h3>
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Coimbatore fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Direct Hotline</span>
                    <a href={`tel:${coimbatoreData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {coimbatoreData.contactPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3.5 bg-emerald-50/60 rounded-2xl border border-emerald-200">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fab fa-whatsapp" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-emerald-700 block">WhatsApp Instant Chat</span>
                    <a
                      href={`https://wa.me/${coimbatoreData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Coimbatore,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Regional Service Area</span>
                    <span className="text-xs font-extrabold text-brand-dark block">Coimbatore City & All Surrounding Taluks</span>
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
