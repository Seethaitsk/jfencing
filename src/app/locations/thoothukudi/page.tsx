import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const thoothukudiData = locationsData.find((l) => l.slug === "thoothukudi") || {
  name: "Thoothukudi",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Thoothukudi District, Tamil Nadu",
  description: "Thoothukudi is one of Tamil Nadu’s most important coastal and industrial districts, known for its port activities, salt production, thermal power plants, fishing industries, and rapidly growing residential and commercial developments.",
  heroImage: "/images/locations/thoothukudi/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Thoothukudi - Chain Link, Barbed Wire & Concertina Coil",
  description: "Trusted Fencing Experts in Thoothukudi and Coastal–Industrial Zones like Srivaikuntam, Tiruchendur, Kovilpatti, Sathankulam & Kayathar.",
  path: "/locations/thoothukudi",
  image: thoothukudiData?.heroImage || "/images/locations/thoothukudi/bn1.jpg",
});

export default function ThoothukudiLocationPage() {
  const whyChooseItems = [
    { title: "10+ Years Experience in Industrial Works", desc: "Proven track record executing high-security industrial & coastal perimeter fencing across Tamil Nadu.", icon: "fa-clock-rotate-left" },
    { title: "Coastal-Grade Rust Resistant Materials", desc: "Heavy hot-dip galvanized wire and marine-grade PVC polymer coatings engineered for saline air.", icon: "fa-shield-halved" },
    { title: "Skilled Installation Team for Heavy Projects", desc: "Technical crews equipped for high-wind anchoring, deep post grouting, and anti-tamper security.", icon: "fa-user-gear" },
    { title: "Affordable & Transparent Pricing", desc: "Direct factory pricing with detailed itemized cost estimates and zero hidden fees.", icon: "fa-tag" },
    { title: "Customized Fencing for Coastal Areas", desc: "Fencing systems tailored to marine salinity, coastal wind shear, and specific property boundaries.", icon: "fa-sliders" },
    { title: "On-Time Project Completion", desc: "Efficient project mobilization capable of completing large industrial perimeters rapidly.", icon: "fa-bolt" },
    { title: "Service Across Thoothukudi District", desc: "Comprehensive coverage across Kovilpatti, Tiruchendur, Srivaikuntam, Sathankulam & Kayathar.", icon: "fa-map-location-dot" },
    { title: "Free Site Inspection & Consultation", desc: "Free doorstep site survey, saline environment analysis, and land measurement.", icon: "fa-clipboard-check" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Thoothukudi",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain Link Fencing in Thoothukudi is widely used for industrial plants, warehouses, schools, residential layouts, and port-side properties. It offers strong protection with good visibility.",
      details: "JFencing provides professionally installed heavy-gauge chain link fencing designed to withstand marine salt environments. Custom height, mesh wire thickness, and hot-dip galvanized coating options available.",
      benefits: ["Clear Visibility & Strong Security", "Heavy Galvanized & PVC Wire", "Ideal for Port, Industry & Plots"],
      applications: ["Industrial Plants & SIPCOT", "Warehouses & Storage Yards", "Port-Side Properties", "Residential Layouts", "Schools & Institutions"],
    },
    {
      title: "Barbed Wire Fencing in Thoothukudi",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed Wire Fencing in Thoothukudi is commonly used for agricultural lands, salt farms, and open boundary areas to prevent unauthorized access.",
      details: "An economical physical boundary barrier designed for extensive salt fields, coastal farmlands, and vacant land holdings. Anchored on RCC cement posts to resist high coastal wind loads.",
      benefits: ["Maximum Cost Efficiency", "High Deterrent Barbed Strands", "Ideal for Salt Pans & Vast Land"],
      applications: ["Salt Pans & Coastal Farms", "Agricultural Lands", "Vacant Land Boundaries", "Industrial Buffer Zones"],
    },
    {
      title: "Concertina Coil Fencing in Thoothukudi",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Concertina Coil Fencing in Thoothukudi is essential for high-security zones such as ports, factories, power plants, and industrial facilities.",
      details: "Provides maximum anti-intrusion perimeter security for high-value assets. Built with heavy stainless or hot-dip galvanized razor wire anchored on stiffener brackets and compound walls.",
      benefits: ["Maximum Security Anti-Climb Barrier", "Heavy-Duty Razor Coil Wire", "Ideal for Ports & Power Plants"],
      applications: ["Port Terminals & SIPCOT Parks", "Thermal Power Facilities", "Logistics Warehouses", "Restricted Government Zones"],
    },
    {
      title: "PVC Chain Link Fencing in Thoothukudi",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "PVC Chain Link Fencing in Thoothukudi provides extra protection against rust and corrosion caused by coastal weather conditions.",
      details: "The thick polymer coating forms an impermeable barrier against salt spray, sea mist, and chemical emissions, making it the most recommended fencing option for Thoothukudi's coastal belt.",
      benefits: ["100% Salt-Spray Corrosion Protection", "Aesthetic Modern Finish", "Zero Maintenance Lifespan"],
      applications: ["Coastal Villa Compounds", "Resort Properties in Tiruchendur", "Port-Side Warehouses", "Commercial Hubs"],
    },
    {
      title: "RCC Cement Posts in Thoothukudi",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "Strong RCC posts ensure stability for fencing in high wind coastal environments.",
      details: "JFencing supplies and installs heavy pre-stressed RCC concrete posts engineered for high flexural strength, deep foundation anchoring, and resistance against sea soil salinity.",
      benefits: ["Pre-Stressed Heavy Concrete", "High Coastal Wind Resistance", "Permanent Property Line Pillars"],
      applications: ["Farmland Support Pillars", "Chain Link Anchor Posts", "Barbed Wire Line Posts", "Land Boundary Markers"],
    },
    {
      title: "Rock Stone Fencing in Thoothukudi",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Rock Stone Fencing in Thoothukudi is used in rural and agricultural zones for long-term boundary protection.",
      details: "Utilizes natural granite pillars for maximum physical strength, complementing rural agricultural lands in Kayathar, Kovilpatti, and Ottapidaram with zero maintenance needs.",
      benefits: ["Natural Heavy-Duty Granite Strength", "Zero Maintenance Requirement", "Lifetime Structural Stability"],
      applications: ["Rural Farmland Boundaries", "Windmill & Solar Plot Fencing", "Estate Enclosures", "Rustic Property Markers"],
    },
  ];

  const importancePoints = [
    { title: "Protect Industrial & Port Properties", desc: "Safeguards valuable port terminals, thermal power yards, logistics hubs, and factory premises.", icon: "fa-building-shield" },
    { title: "Prevent Encroachment in Coastal Zones", desc: "Establishes permanent, legal boundary markers to prevent illegal land claims along coastal strips.", icon: "fa-map-location-dot" },
    { title: "Secure Salt Pans & Agricultural Lands", desc: "Protects extensive salt pans, betel farms, and banana plantations from cattle and trespassers.", icon: "fa-wheat-awn" },
    { title: "Protect Warehouses & Factories", desc: "Provides physical anti-theft perimeter defense for raw material storage and manufacturing units.", icon: "fa-warehouse" },
    { title: "Define Clear Property Boundaries", desc: "Eliminates land disputes with neighboring landowners through permanent physical fencing.", icon: "fa-compass-drafting" },
    { title: "Improve Safety in High-Wind Areas", desc: "Engineered post footings and reinforced wire tensioning designed to withstand coastal storm winds.", icon: "fa-wind" },
  ];

  const propertyTypes = [
    { title: "Industrial Zones (Port & SIPCOT)", desc: "Heavy-duty chain link and concertina coil fencing built for chemical parks, thermal plants, and port yards.", icon: "fa-industry" },
    { title: "Salt Fields & Coastal Farms", desc: "Rust-resistant PVC mesh and barbed wire fencing suited for high-salinity salt pan environments.", icon: "fa-umbrella-beach" },
    { title: "Residential Developments", desc: "Aesthetic PVC chain link and galvanized fencing for housing plots, gated layouts, and private villas.", icon: "fa-house-lock" },
    { title: "Commercial Properties", desc: "Professional perimeter enclosures for retail spaces, commercial plots, and office compounds.", icon: "fa-store" },
    { title: "Warehouses & Logistics Units", desc: "High-security anti-climb fencing solutions for port logistics parks and cargo yards.", icon: "fa-warehouse" },
    { title: "Open Lands & Layout Projects", desc: "Cost-effective barbed wire or chain link fencing to secure open plots and future layout developments.", icon: "fa-vector-square" },
  ];

  const thoothukudiAreas = [
    "Fencing Contractors in Thoothukudi Town",
    "Fencing Contractors in Kovilpatti",
    "Fencing Contractors in Tiruchendur",
    "Fencing Contractors in Srivaikuntam",
    "Fencing Contractors in Sathankulam",
    "Fencing Contractors in Kayathar",
    "Fencing Contractors in Vilathikulam",
    "Fencing Contractors in Ottapidaram",
    "Fencing Contractors in Ettayapuram",
    "Fencing Contractors in Nazareth",
    "Fencing Contractors in Eral",
  ];

  const thoothukudiFaqs = [
    {
      question: "Who are the best fencing contractors in Thoothukudi?",
      answer: "JFencing is widely trusted among fencing contractors in Thoothukudi for delivering durable, coastal-grade rust-resistant fencing solutions tailored for port facilities, salt pans, industrial plants, and agricultural lands.",
    },
    {
      question: "What fencing is best for coastal and salt-heavy environments in Thoothukudi?",
      answer: "PVC Chain Link Fencing and heavy hot-dip galvanized wire anchored on high-density RCC Cement Posts are best suited to resist marine rust, saline air, and coastal weather conditions.",
    },
    {
      question: "How do I get a free site inspection in Thoothukudi?",
      answer: "Call or WhatsApp our Thoothukudi fencing team at +91 9790418440 or submit a request online. Our engineers will visit your site to evaluate wind exposure, measure boundaries, and provide a detailed estimate.",
    },
    {
      question: "Do you serve industrial parks and SIPCOT zones in Thoothukudi?",
      answer: "Yes, we provide specialized heavy-duty industrial fencing for port terminals, thermal power plants, SIPCOT industrial complexes, logistics yards, and commercial properties across Thoothukudi district.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Thoothukudi`,
          description: thoothukudiData.description,
          url: `${siteConfig.domain}/locations/thoothukudi`,
          telephone: thoothukudiData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: thoothukudiData.address,
            addressLocality: "Thoothukudi",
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
                Thoothukudi Coastal & Industrial Hub
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Thoothukudi</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Trusted Fencing Experts in Thoothukudi and Coastal–Industrial Zones like Srivaikuntam, Tiruchendur, Kovilpatti, Sathankulam, Kayathar & Surrounding Belts.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Thoothukudi" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${thoothukudiData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Thoothukudi Team: {thoothukudiData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={thoothukudiData.heroImage}
                  alt="Fencing Contractors in Thoothukudi"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Thoothukudi Coastal Zone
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
            THOOTHUKUDI FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Trusted Fencing Experts in Thoothukudi and Coastal–Industrial Zones
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Thoothukudi is one of Tamil Nadu’s most important coastal and industrial districts, known for its port activities, salt production, thermal power plants, fishing industries, and rapidly growing residential and commercial developments. With high-value industrial zones and coastal agricultural lands, property protection has become essential for landowners, businesses, and government infrastructure projects.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the leading Fencing Contractors in Thoothukudi</strong>, offering complete fencing solutions for industrial properties, port-related zones, warehouses, agricultural lands, salt pans, residential layouts, and commercial buildings. We provide strong, corrosion-resistant, and long-lasting fencing systems designed specifically for coastal environments across <strong className="text-gray-900">Srivaikuntam, Tiruchendur, Kovilpatti, Sathankulam, Kayathar, and Ettayapuram</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN THOOTHUKUDI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            COASTAL RUST RESISTANCE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing as Fencing Contractors in Thoothukudi?
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            JFencing is widely trusted among Fencing Contractors in Thoothukudi for delivering durable fencing solutions suitable for salt-heavy coastal conditions and industrial zones.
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

      {/* 4. COMPLETE FENCING SERVICES IN THOOTHUKUDI */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            COASTAL REGION SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Services in <span className="text-brand-orange">Thoothukudi</span> Region
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Heavy-duty, coastal-grade fencing systems engineered to withstand saline weather, marine humidity, and high winds across Thoothukudi.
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
                      <span>Get Thoothukudi Site Quote</span>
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
                      <span>Thoothukudi Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS IMPORTANT IN THOOTHUKUDI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CRITICAL BENEFIT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Important in Thoothukudi
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Thoothukudi has a strong industrial and coastal economy, making fencing essential for security and asset protection.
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
            INDUSTRIAL & COASTAL SOLUTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Solutions for Every Property Type
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Customized fencing packages designed for industrial zones, salt fields, port logistics, residential developments, and open plots across Thoothukudi.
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

      {/* 7. AREAS WE SERVE IN THOOTHUKUDI AND NEARBY REGIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            THOOTHUKUDI DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Thoothukudi and Nearby Regions
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            JFencing provides complete fencing coverage across industrial, coastal, and rural zones of Thoothukudi district:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {thoothukudiAreas.map((area, idx) => (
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
            Frequently Asked Questions – Thoothukudi
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Thoothukudi.
          </p>
        </div>

        <div className="space-y-4">
          {thoothukudiFaqs.map((faq, index) => (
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
              <span>TRUSTED COASTAL SERVICE GUARANTEE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Guaranteed Perimeter Security for Your Property in Thoothukudi
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From salt pans & port logistics yards to industrial facilities & residential plots, our site engineers ensure exact wire alignment, strong RCC post footing, and anti-tamper security.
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
              href={`tel:${thoothukudiData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Thoothukudi</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Thoothukudi fencing specialists are ready to visit your site, provide land measurements, and recommend the best cost-effective fencing design.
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
                  href={`tel:${thoothukudiData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Thoothukudi Team: {thoothukudiData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Thoothukudi fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${thoothukudiData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {thoothukudiData.contactPhone}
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
                      href={`https://wa.me/${thoothukudiData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Thoothukudi,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Thoothukudi Port & Coastal Belts</span>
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
