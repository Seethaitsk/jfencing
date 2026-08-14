import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const maduraiData = locationsData.find((l) => l.slug === "madurai")!;

export const metadata = constructSEO({
  title: "Fencing Contractors in Madurai - Chain Link, Barbed Wire & Concertina Coil",
  description: "JFencing is one of the most trusted Fencing Contractors in Madurai, offering complete fencing solutions for agricultural, industrial, commercial, and residential properties across Madurai District.",
  path: "/locations/madurai",
  image: maduraiData?.heroImage || "/images/locations/madurai/bn4.png",
});

export default function MaduraiLocationPage() {
  const whyChooseItems = [
    { title: "10+ Years of Fencing Experience", desc: "Proven track record executing perimeter security across agricultural and commercial sectors in Tamil Nadu.", icon: "fa-award" },
    { title: "High-Quality & Durable Materials", desc: "Heavy hot-dip GI wire, UV-stabilized PVC mesh, high-tensile barbed wire, and pre-stressed RCC posts.", icon: "fa-shield-halved" },
    { title: "Skilled Installation Team", desc: "In-house technical workers specialized in post alignment, ground excavation, and high-tension wire weaving.", icon: "fa-user-gear" },
    { title: "Customized Solutions for Every Property", desc: "Tailored fence height, wire gauge thickness, post spacing, and top barb configurations.", icon: "fa-sliders" },
    { title: "Affordable Pricing & Transparent Estimates", desc: "Direct factory pricing with detailed break-ups and zero hidden installation charges.", icon: "fa-calculator" },
    { title: "On-Time Project Completion", desc: "Fast site mobilization executing up to 500 linear feet of fence installation daily.", icon: "fa-clock-rotate-left" },
    { title: "Coverage Across Entire Madurai District", desc: "Serving Madurai City, Thiruparankundram, Mattuthavani, Melur, Vadipatti, Tirumangalam, and surrounding taluks.", icon: "fa-map-location-dot" },
    { title: "Free Site Inspection & Consultation", desc: "Doorstep perimeter measurement and terrain evaluation by expert fencing engineers.", icon: "fa-clipboard-check" },
    { title: "Long-Term Support & Guidance", desc: "Comprehensive structural alignment checks and maintenance advice for decades of stability.", icon: "fa-headset" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Madurai",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain Link Fencing in Madurai is one of the most widely used fencing systems due to its flexibility, durability, and cost efficiency. It is commonly used in residential layouts, schools, colleges, commercial properties, industrial compounds, and agricultural lands.",
      details: "In areas like Mattuthavani and Othakadai, chain link fencing is widely used for commercial layouts and residential developments. In industrial zones, it provides secure perimeter protection while maintaining visibility. In agricultural lands, it helps define boundaries and prevent encroachment.",
      benefits: ["High Visibility & Ventilation", "Economical Perimeter Defense", "Ideal for Layouts & Farmlands"],
      applications: ["Mattuthavani & Othakadai Hubs", "Residential Layouts", "Commercial & Schools", "Agricultural Lands"],
    },
    {
      title: "Barbed Wire Fencing in Madurai",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed Wire Fencing in Madurai is one of the most cost-effective fencing solutions for agricultural lands and rural properties. It is widely preferred by farmers due to its affordability and ability to cover large land areas efficiently.",
      details: "It is commonly used in paddy fields, coconut farms, banana plantations, and dry agricultural lands across Vadipatti, Melur, and Usilampatti regions. It protects crops from cattle intrusion and prevents unauthorized access into open plots.",
      benefits: ["Maximum Cost Efficiency", "Cattle & Stray Animal Protection", "Ideal for Extensive Agro Lands"],
      applications: ["Paddy & Sugarcane Fields", "Vadipatti & Melur Agro Belts", "Usilampatti Farmlands", "Open Plot Boundary"],
    },
    {
      title: "Concertina Coil Fencing in Madurai",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Concertina Coil Fencing in Madurai is a high-security fencing solution used in industrial zones, warehouses, government properties, and restricted areas.",
      details: "It provides strong protection against intrusion and acts as a physical barrier for high-risk properties. It is widely used in industrial facilities and sensitive zones where perimeter security is a top priority.",
      benefits: ["Maximum Anti-Intrusion Deterrent", "High-Tensile Razor Steel Wire", "Ideal for Factory & Warehouse Perimeters"],
      applications: ["Industrial Facilities", "Warehouses & Storage Yards", "Government Compounds", "High-Risk Restricted Zones"],
    },
    {
      title: "PVC Chain Link Fencing in Madurai",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "PVC Chain Link Fencing in Madurai is an advanced fencing solution designed for improved durability and corrosion resistance. It is widely used in residential communities, educational institutions, and commercial properties.",
      details: "The PVC coating enhances appearance and protects against rust, making it suitable for long-term use in outdoor environments. It is especially preferred in modern residential layouts and gated communities across Madurai.",
      benefits: ["Weatherproof & Rust Resistant", "Modern Aesthetic Appearance", "Ideal for Villas, Schools & Compounds"],
      applications: ["Gated Communities & Villas", "Educational Institutions", "Commercial Properties", "Parks & Playgrounds"],
    },
    {
      title: "RCC Cement Post Fencing in Madurai",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "RCC Cement Posts in Madurai provide strong structural support for all types of fencing systems. They are widely used in agricultural and industrial fencing projects.",
      details: "These pre-stressed concrete posts offer high durability, structural stability, and resistance to harsh weather conditions, ensuring long-lasting fencing performance. They are essential for maintaining proper wire tension and alignment.",
      benefits: ["Pre-Stressed Concrete Strength", "High Weather Resistance", "Long-Term Boundary Alignment"],
      applications: ["Farmland Boundaries", "Industrial Factory Walls", "Structural Wire Alignment", "Long-Term Property Lines"],
    },
    {
      title: "Rock Stone Fencing in Madurai",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Rock Stone Fencing in Madurai is a traditional and highly durable fencing method used in agricultural and rural areas.",
      details: "It is widely used in large farmland boundaries and open rural properties where permanent boundary marking is required. This fencing system provides natural strength and long-lasting durability for farm owners.",
      benefits: ["Natural Heavy-Duty Strength", "Zero Maintenance Requirement", "Ideal for Rural Boundaries & Estates"],
      applications: ["Farmlands & Estates", "Rural Open Properties", "Permanent Boundary Marks", "Natural Rustic Layouts"],
    },
  ];

  const maduraiAreas = [
    "Fencing Contractors in Madurai City",
    "Fencing Contractors in Thiruparankundram",
    "Fencing Contractors in Mattuthavani",
    "Fencing Contractors in Othakadai",
    "Fencing Contractors in Avaniyapuram",
    "Fencing Contractors in Vadipatti",
    "Fencing Contractors in Melur",
    "Fencing Contractors in Usilampatti",
    "Fencing Contractors in Tirumangalam",
    "Fencing Contractors in Koodal Nagar",
    "Fencing Contractors in Simmakkal",
    "Fencing Contractors in Tallakulam",
    "Fencing Contractors in Thirunagar",
    "Fencing Contractors in Alanganallur",
    "Fencing Contractors in Nagamalai Pudukottai",
    "Fencing Contractors in Sholavandan",
  ];

  const qualityMaterials = [
    { name: "Chain Link Mesh", detail: "Heavy GI & PVC Coated Diamond Woven Mesh" },
    { name: "High-Tensile Barbed Wire", detail: "Dual-Strand Galvanized Sharp Barbed Wire" },
    { name: "Concertina Razor Coils", detail: "High-Deterrent Anti-Climb Spiral Coils" },
    { name: "PVC-Coated Wire Mesh", detail: "UV-Stabilized Weatherproof Polymer Coating" },
    { name: "RCC Cement Posts", detail: "Heavy Pre-Stressed Reinforced Concrete Pillars" },
    { name: "Rock Stone Supports", detail: "Durable Natural Granite & Stone Pillars" },
    { name: "Galvanized Steel Components", detail: "Corrosion-Resistant Tension Wires & Brackets" },
  ];

  const importancePoints = [
    {
      title: "Crop & Farmland Protection",
      desc: "Prevents cattle, stray animals, and wild boars from destroying paddy, sugarcane, banana, and coconut crops.",
      icon: "fa-wheat-awn",
    },
    {
      title: "Encroachment Prevention",
      desc: "Establishes clear, legally compliant boundary markers to protect open land and real estate plots from unauthorized occupation.",
      icon: "fa-map-location-dot",
    },
    {
      title: "Industrial & Asset Security",
      desc: "Safeguards factory machinery, warehouses, raw material yards, and commercial premises against theft and trespassing.",
      icon: "fa-building-shield",
    },
    {
      title: "Residential Safety & Privacy",
      desc: "Enhances perimeter security for gated communities, private villas, independent homes, and residential layouts.",
      icon: "fa-house-lock",
    },
    {
      title: "Property Value Enhancement",
      desc: "Well-fenced properties retain higher commercial market value, clearer documentation, and lower dispute risks.",
      icon: "fa-chart-line",
    },
    {
      title: "Peace of Mind",
      desc: "Eliminates boundary disputes with neighboring land owners through permanent physical boundary markers.",
      icon: "fa-handshake-angle",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Madurai`,
          description: maduraiData.description,
          url: `${siteConfig.domain}/locations/madurai`,
          telephone: maduraiData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: maduraiData.address,
            addressLocality: "Madurai",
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
                Madurai District & Commercial Hub
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Madurai</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Professional Fencing Solutions for Agricultural, Industrial, Commercial, Residential, and High-Growth Urban Development Areas Across Madurai District.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Madurai" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${maduraiData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Madurai Team: {maduraiData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={maduraiData.heroImage}
                  alt="Fencing Contractors in Madurai"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Madurai Region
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
            Complete Fencing Solutions Across Urban, Industrial & Agricultural Belts in Madurai
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Madurai is one of the most historically significant and economically active districts in Tamil Nadu, known for its cultural heritage, temple city identity, strong agricultural base, growing IT development, textile industries, trade centers, and expanding real estate sector. The district is rapidly evolving with continuous infrastructure development, making it one of the most important commercial and residential hubs in southern Tamil Nadu.
            </p>
            <p>
              Over the past decade, Madurai has experienced strong growth in both urban and rural development. Areas such as <strong className="text-gray-900">Thiruparankundram, Mattuthavani, Othakadai, Avaniyapuram, Vadipatti, Melur, Usilampatti, and Tirumangalam</strong> have witnessed increasing land value, housing developments, industrial expansion, and commercial growth. With this rapid transformation, land protection has become a critical requirement for farmers, property owners, and developers.
            </p>
            <p>
              Agriculture remains a major part of Madurai’s economy, with extensive cultivation of paddy, sugarcane, banana, coconut, and seasonal crops. These agricultural lands require strong fencing systems to protect crops from animals, unauthorized entry, and land encroachment. At the same time, industrial areas and commercial zones require structured fencing solutions for security, boundary marking, and asset protection.
            </p>
            <p>
              Residential developments are also expanding rapidly across Madurai city and surrounding suburbs. Gated communities, apartments, independent houses, and plotted developments require fencing systems that provide safety, privacy, and clear boundary definition. Commercial properties and institutions also require durable fencing systems to protect assets and maintain controlled access.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the most trusted Fencing Contractors in Madurai</strong>, offering complete fencing solutions designed for long-term durability, high security, and environmental resistance. Our fencing systems are engineered to withstand heat, soil variations, rainfall conditions, and long-term outdoor exposure common in Tamil Nadu regions.
            </p>
            <p>
              We provide complete fencing solutions from planning to installation, ensuring each project is tailored according to land type, usage purpose, and security requirements. Our goal is to deliver strong, long-lasting, and maintenance-friendly fencing systems for every property type.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN MADURAI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN EXPERTISE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing as Your Fencing Contractors in Madurai?
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing is a trusted fencing service provider with strong expertise in agricultural, industrial, and residential fencing projects across Madurai district.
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
          We understand local soil conditions, land usage patterns, and environmental factors in Madurai, allowing us to design fencing systems that perform effectively for years without major maintenance issues.
        </div>
      </section>

      {/* 4. COMPLETE FENCING SERVICES IN MADURAI */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            OUR CORE MADURAI SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Complete Fencing Services in <span className="text-brand-orange">Madurai</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            JFencing offers a wide range of premium fencing solutions for agricultural farmlands, industrial compounds, residential layouts, and commercial properties across Madurai district.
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
                        Madurai Applications & Key Highlights:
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
                      <span>Get Madurai Site Quote</span>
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
                      <span>Madurai District Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS IMPORTANT IN MADURAI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CRITICAL BENEFIT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Important in Madurai
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Madurai district consists of agricultural lands, industrial areas, residential developments, commercial spaces, and rapidly growing urban zones. Proper fencing is essential to protect these properties from encroachment, unauthorized access, and boundary disputes.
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
            <h4 className="text-lg font-black text-white">Protect Your Investment in Madurai</h4>
            <p className="text-xs text-gray-300">Without proper fencing systems, landowners face risks such as crop damage, land occupation, and security issues. A strong fencing system ensures long-term protection and peace of mind.</p>
          </div>
          <Link href="/contact" className="btn-pill btn-pill-orange text-xs font-black shrink-0 px-6 py-3">
            Schedule Site Survey
          </Link>
        </div>
      </section>

      {/* 6. AREAS WE SERVE IN MADURAI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            LOCAL DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Madurai
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing provides complete fencing coverage across all major urban, suburban, rural, and agricultural regions of Madurai district.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {maduraiAreas.map((area, idx) => (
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
              <p className="text-xs text-gray-500 font-medium">Engineered to withstand heat, rainfall, soil variation, and outdoor exposure in Madurai</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
            The strength and durability of fencing systems depend on the quality of materials used. JFencing uses only high-grade materials to ensure long-term performance and reliability.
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
            Why Property Owners Trust <span className="text-brand-orange">JFencing</span> in Madurai
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
            JFencing has successfully delivered perimeter protection across 1,500+ agricultural farmlands, industrial facilities, and residential layouts in Tamil Nadu with guaranteed durability and factory pricing.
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
            <div className="text-[11px] text-gray-500 font-medium">Madurai Site Visits</div>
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
              Built to withstand Madurai's intense sun, monsoon rains, and soil moisture variations with 20+ years of rust-free protection.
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
              Tailored configurations for paddy fields in Vadipatti, commercial plots in Mattuthavani, and industrial compounds in Melur.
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
              Guaranteed Perimeter Security for Your Property in Madurai
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From small residential boundary plots to sprawling 50-acre agricultural estates, our site engineers ensure exact wire alignment, strong post footing, and anti-tamper security.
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
              href={`tel:${maduraiData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Madurai</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Madurai fencing specialists are ready to visit your site, provide land measurements, and recommend the best cost-effective fencing design.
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
                  href={`tel:${maduraiData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Madurai Team: {maduraiData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Madurai fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Direct Hotline</span>
                    <a href={`tel:${maduraiData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {maduraiData.contactPhone}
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
                      href={`https://wa.me/${maduraiData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Madurai,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Madurai City & All Surrounding Taluks</span>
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
