import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const virudhunagarData = locationsData.find((l) => l.slug === "virudhunagar")!;

export const metadata = constructSEO({
  title: "Fencing Contractors in Virudhunagar - Chain Link, Barbed Wire & Concertina Coil",
  description: "JFencing is one of the leading Fencing Contractors in Virudhunagar, offering complete fencing solutions across Virudhunagar District, Sivakasi, Rajapalayam, Srivilliputhur, Aruppukottai, and Sattur.",
  path: "/locations/virudhunagar",
  image: virudhunagarData?.heroImage || "/images/locations/virudhunagar/bn1.jpg",
});

export default function VirudhunagarLocationPage() {
  const whyChooseItems = [
    { title: "10+ Years of Fencing Expertise", desc: "Proven track record executing perimeter security across industrial firecracker zones, textile mills, and farmlands in Tamil Nadu.", icon: "fa-award" },
    { title: "Industrial Safety Grade Materials", desc: "Heavy hot-dip GI wire, UV-stabilized PVC mesh, high-tensile barbed wire, and anti-climb concertina razor coils.", icon: "fa-shield-halved" },
    { title: "Skilled Technical Installation Crews", desc: "In-house technical workers specialized in dry soil excavation, post grouting, and mechanical wire tensioning.", icon: "fa-user-gear" },
    { title: "Customized Solutions for High-Risk Sites", desc: "Tailored fence height, wire gauge thickness, post spacing, and top barb/razor coil configurations.", icon: "fa-sliders" },
    { title: "Affordable Factory Direct Pricing", desc: "Direct factory pricing with detailed break-ups and zero hidden installation charges.", icon: "fa-calculator" },
    { title: "Rapid Project Execution", desc: "Fast site mobilization capable of installing up to 500 linear feet of fence daily.", icon: "fa-clock-rotate-left" },
    { title: "Coverage Across Entire Virudhunagar District", desc: "Serving Virudhunagar City, Sivakasi, Rajapalayam, Srivilliputhur, Aruppukottai, Sattur, and surrounding taluks.", icon: "fa-map-location-dot" },
    { title: "Free Site Survey & Consultation", desc: "Doorstep perimeter measurement and terrain evaluation by expert fencing engineers.", icon: "fa-clipboard-check" },
    { title: "Long-Term Structural Warranty & Support", desc: "Comprehensive structural alignment checks and maintenance guidance for decades of stability.", icon: "fa-headset" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing Services in Virudhunagar",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain link fencing is widely used across Virudhunagar due to its versatility and cost-effectiveness. It is commonly installed in industrial units, residential layouts, schools, commercial buildings, and agricultural boundaries.",
      details: "In industrial zones like Sivakasi and Rajapalayam, chain link fencing is used to secure factory premises, printing units, and textile manufacturing facilities. In residential areas, it helps define boundaries and improve security in growing townships. In agricultural regions, it protects farmland and prevents unauthorized entry. Chain link fencing provides strong durability, visibility, and airflow, making it suitable for both industrial and rural environments.",
      benefits: ["High Visibility & Airflow", "Economical & Versatile Defense", "Suitable for Industrial & Agro Belts"],
      applications: ["Sivakasi Printing & Firecracker Units", "Rajapalayam Textile Facilities", "Residential Townships", "Agricultural Boundaries"],
    },
    {
      title: "Barbed Wire Fencing Services in Virudhunagar",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed wire fencing is one of the most commonly used fencing systems in agricultural regions of Virudhunagar. It is widely preferred by farmers due to its low cost and effective boundary protection.",
      details: "It is used in dry land farming areas, coconut plantations, and agricultural fields across Sattur, Aruppukottai, and surrounding rural regions. It helps prevent cattle intrusion, crop damage, and land encroachment. Barbed wire fencing is also used for marking boundaries in open plots and undeveloped lands where large coverage is required at minimal cost.",
      benefits: ["Maximum Cost Efficiency", "Cattle Intrusion Protection", "Ideal for Dry Land Farming & Open Plots"],
      applications: ["Dry Land Agriculture", "Sattur & Aruppukottai Farmlands", "Coconut Plantations", "Open Plot Boundary Marking"],
    },
    {
      title: "Concertina Coil Fencing Services in Virudhunagar",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Concertina coil fencing is a high-security fencing system widely used in industrial and high-risk zones across Virudhunagar.",
      details: "It is commonly installed in firecracker factories, warehouses, restricted industrial units, and government facilities. This fencing system provides maximum protection by preventing unauthorized entry and securing valuable industrial assets. It is especially important in Sivakasi, where firecracker industries require strict safety measures. Concertina fencing is preferred for its durability, strength, and high-security performance.",
      benefits: ["Maximum Anti-Intrusion Deterrent", "High-Tensile Razor Steel Wire", "Critical for Firecracker & Hazardous Units"],
      applications: ["Sivakasi Firecracker Factories", "Textile & Printing Warehouses", "Restricted Industrial Facilities", "Government Installations"],
    },
    {
      title: "PVC Chain Link Fencing Services in Virudhunagar",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "PVC chain link fencing is an advanced fencing solution that provides additional protection against rust and environmental damage. It is widely used in residential layouts, schools, colleges, and commercial properties.",
      details: "In urban areas of Virudhunagar, PVC fencing is preferred for its aesthetic appearance and long-term durability. It is ideal for gated communities, institutional campuses, and modern residential developments. The PVC coating enhances lifespan and reduces maintenance requirements, making it a reliable long-term fencing solution.",
      benefits: ["Weatherproof & Rust Resistant", "Modern Aesthetic Appearance", "Ideal for Urban Townships & Schools"],
      applications: ["Gated Communities & Townships", "Institutional Campuses", "Commercial Properties", "Parks & Residential Layouts"],
    },
    {
      title: "RCC Cement Post Fencing Services in Virudhunagar",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "RCC cement posts are essential for providing structural strength to fencing systems. They are widely used in agricultural and industrial fencing projects across Virudhunagar district.",
      details: "These posts offer high durability and stability, especially in dry soil conditions common in this region. They are used to support chain link fencing, barbed wire fencing, and other boundary systems. Proper installation ensures long-term stability and reduces maintenance costs.",
      benefits: ["Pre-Stressed Reinforced Strength", "High Stability in Dry Soil", "Long-Term Structural Support"],
      applications: ["Agricultural Boundary Posts", "Industrial Perimeter Walls", "High-Tension Wire Support", "Long-Term Property Lines"],
    },
    {
      title: "Rock Stone Fencing Services in Virudhunagar",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Rock stone fencing is a traditional and highly durable fencing method used in rural agricultural areas of Virudhunagar.",
      details: "It is commonly used in large farmlands, dry lands, and boundary protection systems. This fencing type provides natural strength and long-lasting performance without frequent maintenance. It is especially suitable for agricultural lands where permanent boundary marking is required. Farmers prefer rock stone fencing due to its durability and resistance to environmental conditions.",
      benefits: ["Natural Heavy-Duty Strength", "Zero Maintenance Requirement", "Ideal for Rural Farmlands & Dry Lands"],
      applications: ["Large Rural Farmlands", "Dry Land Farming Boundaries", "Permanent Land Markers", "Natural Estate Layouts"],
    },
  ];

  const virudhunagarAreas = [
    "Fencing Contractors in Virudhunagar City",
    "Fencing Contractors in Sivakasi",
    "Fencing Contractors in Rajapalayam",
    "Fencing Contractors in Srivilliputhur",
    "Fencing Contractors in Aruppukottai",
    "Fencing Contractors in Sattur",
    "Fencing Contractors in Kariapatti",
    "Fencing Contractors in Virudhunagar Rural",
    "Fencing Contractors in Watrap",
    "Fencing Contractors in Thiruchuli",
    "Fencing Contractors in Vembakottai",
    "Fencing Contractors in Chatrapatti",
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
      title: "Prevent Land Encroachment",
      desc: "Establishes clear, permanent physical boundaries to protect valuable plots in expanding residential and industrial areas.",
      icon: "fa-map-location-dot",
    },
    {
      title: "Agricultural Crop & Plantation Protection",
      desc: "Protects crops, dry land farms, and coconut groves from cattle intrusion, animal damage, and theft.",
      icon: "fa-wheat-awn",
    },
    {
      title: "Industrial & Asset Security",
      desc: "Secures firecracker factories, textile units, matchbox production, and warehouses from unauthorized access.",
      icon: "fa-building-shield",
    },
    {
      title: "Proper Boundary Marking & Dispute Prevention",
      desc: "Ensures legal boundary compliance and eliminates confusion or property disputes with neighboring land owners.",
      icon: "fa-handshake-angle",
    },
    {
      title: "Residential & Township Safety",
      desc: "Provides clear perimeter security and peace of mind for gated communities, private homes, and layout developments.",
      icon: "fa-house-lock",
    },
    {
      title: "Long-Term Value Preservation",
      desc: "Well-fenced industrial and agricultural properties retain higher market valuation and lower ongoing maintenance risks.",
      icon: "fa-chart-line",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Virudhunagar`,
          description: virudhunagarData.description,
          url: `${siteConfig.domain}/locations/virudhunagar`,
          telephone: virudhunagarData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: virudhunagarData.address,
            addressLocality: "Virudhunagar",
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
                Virudhunagar District & Industrial Hubs
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Virudhunagar</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Comprehensive Fencing Solutions Across Virudhunagar District, Industrial Towns, Firecracker Zones, Textile Areas, and Agricultural Development Regions like Sivakasi, Rajapalayam, Srivilliputhur, Aruppukottai, and Sattur.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Virudhunagar" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${virudhunagarData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Virudhunagar Team: {virudhunagarData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={virudhunagarData.heroImage}
                  alt="Fencing Contractors in Virudhunagar"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Virudhunagar District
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
            Comprehensive Fencing Solutions Across Virudhunagar District & Industrial Towns
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Virudhunagar is one of the most economically active districts in Tamil Nadu, widely known for its firecracker industries in Sivakasi, textile manufacturing in Rajapalayam, matchbox production units, printing industries, and strong agricultural base. The district plays a major role in small-scale industries and export-oriented manufacturing, making it one of the most industrially significant regions in southern Tamil Nadu.
            </p>
            <p>
              Alongside industrial growth, Virudhunagar also has extensive agricultural lands, coconut plantations, and dry land farming regions. Towns like <strong className="text-gray-900">Aruppukottai, Sattur, and Srivilliputhur</strong> have seen continuous development in residential layouts, commercial expansion, and infrastructure growth.
            </p>
            <p>
              With increasing industrial activity and rising land value, property protection has become a major requirement in this district. Firecracker factories, textile units, warehouses, agricultural lands, and residential layouts all require strong and reliable fencing systems to ensure safety, security, and boundary control.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the leading Fencing Contractors in Virudhunagar</strong>, offering complete fencing solutions designed for industrial safety, agricultural protection, residential security, and commercial boundary management. Our fencing systems are built to handle high-risk industrial environments, dry climatic conditions, and large agricultural land areas.
            </p>
            <p>
              We provide fencing solutions that are carefully planned based on site conditions, usage purpose, and long-term durability requirements. Every project is executed with proper site inspection, material selection, and professional installation to ensure strong and long-lasting performance.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN VIRUDHUNAGAR */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN EXPERTISE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing as Your Fencing Contractors in Virudhunagar?
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing is a trusted fencing service provider with strong expertise in industrial safety, agricultural farmland protection, and residential layout fencing across Virudhunagar district.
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
          <i className="fas fa-industry text-brand-orange mr-2 text-base" />
          We understand local dry soil conditions, high-risk industrial safety mandates in Sivakasi & Rajapalayam, and large farmland boundary needs in Virudhunagar, ensuring fencing systems built for decades of stability.
        </div>
      </section>

      {/* 4. COMPLETE FENCING SERVICES IN VIRUDHUNAGAR */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            OUR CORE VIRUDHUNAGAR SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Complete Fencing Services by Fencing Contractors in <span className="text-brand-orange">Virudhunagar</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            JFencing delivers complete fencing solutions across Virudhunagar district for industrial units, agricultural lands, residential layouts, commercial properties, warehouses, and institutional campuses.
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
                        Virudhunagar Applications & Key Highlights:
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
                      <span>Get Virudhunagar Site Quote</span>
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
                      <span>Virudhunagar Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS IMPORTANT IN VIRUDHUNAGAR */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CRITICAL BENEFIT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Important in Virudhunagar
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Fencing plays a critical role in protecting industrial assets, agricultural lands, and residential properties in Virudhunagar district. With strong industrial activity and expanding real estate development, land security has become essential.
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
            <h4 className="text-lg font-black text-white">Protect Your Investment in Virudhunagar</h4>
            <p className="text-xs text-gray-300">Without proper fencing systems, property owners face risks such as boundary confusion, safety hazards, and unauthorized occupation. A strong fencing system eliminates these issues and ensures long-term protection.</p>
          </div>
          <Link href="/contact" className="btn-pill btn-pill-orange text-xs font-black shrink-0 px-6 py-3">
            Schedule Site Survey
          </Link>
        </div>
      </section>

      {/* 6. AREAS COVERED BY FENCING CONTRACTORS IN VIRUDHUNAGAR */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            LOCAL DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas Covered by Fencing Contractors in Virudhunagar
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing provides complete fencing coverage across all major industrial towns, agricultural regions, and rural areas in Virudhunagar district.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {virudhunagarAreas.map((area, idx) => (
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
              <p className="text-xs text-gray-500 font-medium">Engineered to handle high-risk industrial environments, dry climatic conditions, and large land areas</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
            The strength and durability of fencing systems depend on the quality of materials used. JFencing uses only high-grade materials to ensure long-term performance and reliability across Virudhunagar district.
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
            Why Property Owners Trust <span className="text-brand-orange">JFencing</span> in Virudhunagar
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
            JFencing has successfully delivered perimeter protection across 1,500+ agricultural farmlands, industrial facilities, and residential layouts in Tamil Nadu with guaranteed durability and factory direct pricing.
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
            <div className="text-[11px] text-gray-500 font-medium">Virudhunagar Site Visits</div>
          </div>
        </div>

        {/* Trust Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-tag" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              Factory Direct Rates & Transparent Estimates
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
              Built to withstand Virudhunagar's intense semi-arid dry heat and airborne industrial chemical exposure with 20+ years of durability.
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
              Custom Engineering for Every Land & Industrial Type
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Tailored configurations for firecracker units in Sivakasi, textile mills in Rajapalayam, and dry agricultural plots in Sattur.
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
              Guaranteed Perimeter Security for Your Property in Virudhunagar
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From small residential boundary plots to sprawling industrial complexes and farmlands, our site engineers ensure exact wire alignment, strong post footing, and anti-tamper security.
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
              href={`tel:${virudhunagarData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                READY TO SECURE YOUR PROPERTY?
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Contact Leading Fencing Contractors in <span className="text-brand-orange">Virudhunagar</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Virudhunagar fencing specialists are ready to visit your site, provide land measurements, and recommend the best cost-effective fencing system.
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
                  href={`tel:${virudhunagarData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Virudhunagar Team: {virudhunagarData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Virudhunagar fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Direct Hotline</span>
                    <a href={`tel:${virudhunagarData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {virudhunagarData.contactPhone}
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
                      href={`https://wa.me/${virudhunagarData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Virudhunagar,%20I%20need%20a%20fencing%20quotation`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-black text-emerald-800 hover:underline"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1 text-center">
                  <span className="text-xs font-bold text-brand-dark block">Virudhunagar Service Hub</span>
                  <p className="text-[11px] text-gray-500 leading-tight">Serving Sivakasi, Rajapalayam, Srivilliputhur, Aruppukottai, Sattur & Virudhunagar District</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
