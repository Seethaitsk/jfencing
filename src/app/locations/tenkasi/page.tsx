import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const tenkasiData = locationsData.find((l) => l.slug === "tenkasi") || {
  name: "Tenkasi",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Tenkasi District, Tamil Nadu",
  description: "Tenkasi is one of the rapidly developing agricultural and commercial districts of Western Tamil Nadu, known for its fertile Western Ghats foothills, paddy fields, spice plantations, wind energy farms, residential developments, and commercial properties.",
  heroImage: "/images/locations/tenkasi/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Tenkasi - Chain Link, Barbed Wire & Concertina Coil",
  description: "Trusted Fencing Experts in Tenkasi for Agricultural, Industrial & Residential Properties across Sankarankovil, Kadayanallur, Courtallam, Shenkottai & surrounding areas.",
  path: "/locations/tenkasi",
  image: tenkasiData?.heroImage || "/images/locations/tenkasi/bn1.jpg",
});

export default function TenkasiLocationPage() {
  const whyChooseItems = [
    { title: "10+ Years Experience", desc: "A decade of expertise executing complex perimeter protection projects across Tamil Nadu.", icon: "fa-clock-rotate-left" },
    { title: "High-Quality & Durable Materials", desc: "Heavy hot-dip galvanized wire, UV-stabilized PVC mesh, and pre-stressed RCC cement posts.", icon: "fa-shield-halved" },
    { title: "Skilled Installation Team", desc: "Trained site engineers providing precise alignment, concrete grouting, and tensioning.", icon: "fa-user-gear" },
    { title: "Affordable Pricing Structure", desc: "Transparent, itemized cost estimates with direct factory pricing and zero hidden fees.", icon: "fa-tag" },
    { title: "Customized Fencing Solutions", desc: "Fencing systems tailored to your land size, soil terrain, security level, and budget.", icon: "fa-sliders" },
    { title: "On-Time Project Completion", desc: "Efficient project management capable of deploying up to 500+ linear feet daily.", icon: "fa-bolt" },
    { title: "Service Across Tenkasi District", desc: "Complete regional coverage across Sankarankovil, Kadayanallur, Courtallam, Shenkottai & all nearby areas.", icon: "fa-map-location-dot" },
    { title: "Free Site Inspection & Consultation", desc: "Free doorstep site survey, land measurement, and professional fencing recommendation.", icon: "fa-clipboard-check" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Tenkasi",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain link fencing is widely used for residential layouts, agricultural lands, industrial properties, schools, warehouses, and commercial sites due to its strength, visibility, and practical installation.",
      details: "JFencing provides professionally installed chain link fencing designed to create a clear and secure boundary while maintaining visibility and airflow. It is suitable for both small residential plots and large agricultural farmlands across Tenkasi, Sankarankovil, and Kadayanallur.",
      benefits: ["Clear & Secure Boundary", "Maintains Airflow & Visibility", "Custom Height & Wire Gauges"],
      applications: ["Residential Layouts", "Agricultural Farmlands", "Industrial Compounds", "Schools & Commercial Sites", "Open Plot Boundaries"],
    },
    {
      title: "Barbed Wire Fencing in Tenkasi",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed wire fencing is a preferred solution for agricultural lands, farms, open plots, industrial boundaries, and large properties requiring economical and effective boundary protection.",
      details: "It provides a physical barrier around the property while helping define clear boundaries and deter unauthorized access. JFencing uses suitable fencing materials and professional installation methods to provide durable barbed wire fencing solutions tailored to your land size.",
      benefits: ["Maximum Cost Efficiency", "High Deterrent Barbed Strands", "Ideal for Extensive Farm Lands"],
      applications: ["Paddy Fields & Plantations", "Vacant Plot Boundaries", "Wind Farm Perimeters", "Rural Layout Boundaries"],
    },
    {
      title: "Concertina Coil Fencing in Tenkasi",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "High-security fencing used in factories, warehouses, industrial facilities, restricted areas, wind energy sites, and properties requiring enhanced perimeter protection.",
      details: "Concertina coil fencing is designed for properties requiring high security anti-intrusion defense. JFencing provides concertina coil fencing solutions with proper installation and heavy structural support across Tenkasi's commercial and industrial facilities.",
      benefits: ["Maximum Anti-Intrusion Deterrent", "High-Tensile Razor Steel Coils", "Ideal for Factory & Warehouse Perimeters"],
      applications: ["Industrial Facilities", "Warehouses & Storage Facilities", "Restricted Substation Zones", "High-Security Compound Walls"],
    },
    {
      title: "PVC Chain Link Fencing in Tenkasi",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "Rust-resistant and durable fencing suitable for residential properties, commercial spaces, agricultural areas, resort compounds, gardens, and other properties requiring long-lasting boundary protection.",
      details: "PVC chain link fencing provides a durable and visually appealing alternative to traditional chain link fencing. Its protective polymer coating improves resistance to Western Ghats monsoon moisture and outdoor weather conditions.",
      benefits: ["Corrosion-Resistant Polymer Coating", "Aesthetic Modern Appearance", "Zero Rust Maintenance"],
      applications: ["Resorts & Farmhouses in Courtallam", "Residential Compounds", "Gardens & Recreational Spaces", "Commercial Hubs"],
    },
    {
      title: "RCC Cement Posts in Tenkasi",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "Strong structural support system used for chain link, barbed wire, and other fencing installations across agricultural, industrial, residential, and commercial properties.",
      details: "JFencing supplies and installs heavy RCC cement posts based on fencing design, property requirements, and ground conditions. Proper post spacing, deep hole excavation, and concrete grouting help maintain long-term alignment and stability.",
      benefits: ["Pre-Stressed Heavy Concrete", "High Weather & Soil Resistance", "Long-Term Boundary Alignment"],
      applications: ["Farmland Support Pillars", "Chain Link Anchor Posts", "Barbed Wire Line Posts", "Permanent Property Markers"],
    },
    {
      title: "Rock Stone Fencing in Tenkasi",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Natural and long-lasting fencing suitable for agricultural lands, farms, estates, resort lands, and rural properties, providing a strong boundary while complementing the surrounding environment.",
      details: "Rock stone fencing is a natural and durable fencing option, particularly suited for foothill estates and agricultural lands in Courtallam, Shenkottai, and Alangulam. It provides lifetime strength and traditional rustic boundary elegance.",
      benefits: ["Natural Heavy-Duty Granite Strength", "Zero Maintenance Requirement", "Lifetime Structural Stability"],
      applications: ["Foothill Estate Boundaries", "Agricultural Farmlands", "Resort Enclosures", "Rustic Property Markers"],
    },
  ];

  const importancePoints = [
    { title: "Prevent Land Encroachment", desc: "Establishes permanent, legally compliant boundary markers to protect land from unauthorized claims.", icon: "fa-map-location-dot" },
    { title: "Protect Agricultural Lands", desc: "Keeps cattle, wild animals, and trespassers from damaging crops, paddy fields, and orchards.", icon: "fa-wheat-awn" },
    { title: "Secure Industrial Properties", desc: "Safeguards manufacturing units, warehouses, solar parks, and wind energy installations.", icon: "fa-building-shield" },
    { title: "Safeguard Residential Layouts", desc: "Protects residential plots, gated layouts, and private villa compounds.", icon: "fa-house-lock" },
    { title: "Protect Open Plots & Vacant Land", desc: "Ensures vacant plots in expanding urban & semi-urban belts remain secure and undisturbed.", icon: "fa-vector-square" },
    { title: "Prevent Unauthorized Access", desc: "Acts as a strong physical barrier preventing trespassers from entering private holdings.", icon: "fa-user-shield" },
    { title: "Establish Clear Boundaries", desc: "Eliminates boundary ambiguity with neighbouring land owners using durable physical fencing.", icon: "fa-compass-drafting" },
    { title: "Improve Property Safety & Security", desc: "Enhances overall peace of mind with robust, anti-tamper perimeter defense.", icon: "fa-shield-halved" },
  ];

  const propertyTypes = [
    { title: "Agricultural Lands & Farms", desc: "Barbed wire and chain link fencing with RCC posts to safeguard crops, plantations, and livestock.", icon: "fa-wheat-awn" },
    { title: "Industrial & Manufacturing Units", desc: "Heavy-duty chain link and concertina coil fencing for factory perimeters and industrial yards.", icon: "fa-industry" },
    { title: "Residential Properties & Layouts", desc: "Aesthetic PVC chain link and galvanized mesh fencing for housing plots, villas, and farmhouses.", icon: "fa-house-lock" },
    { title: "Commercial Properties", desc: "Professional perimeter enclosures for retail spaces, commercial plots, and business parks.", icon: "fa-store" },
    { title: "Warehouses & Storage Facilities", desc: "High-security anti-climb fencing solutions for logistics centers and outdoor inventory yards.", icon: "fa-warehouse" },
    { title: "Construction Sites", desc: "Temporary and permanent site boundary fencing to secure equipment, building materials, and workers.", icon: "fa-helmet-safety" },
    { title: "Open Plots & Layout Developments", desc: "Cost-effective barbed wire or chain link fencing to secure layout plots and vacant lands.", icon: "fa-map-location-dot" },
  ];

  const tenkasiAreas = [
    "Fencing Contractors in Tenkasi Town",
    "Fencing Contractors in Courtallam",
    "Fencing Contractors in Sankarankovil",
    "Fencing Contractors in Kadayanallur",
    "Fencing Contractors in Puliyangudi",
    "Fencing Contractors in Alangulam",
    "Fencing Contractors in Shenkottai",
    "Fencing Contractors in Surandai",
    "Fencing Contractors in Pavoorchatram",
    "Fencing Contractors in Vasudevanallur",
    "Fencing Contractors in Sambavar Vadakarai",
    "Fencing Contractors in Thiruvengadam",
  ];

  const tenkasiFaqs = [
    {
      question: "Who are the best fencing contractors in Tenkasi?",
      answer: "JFencing is widely trusted among fencing contractors in Tenkasi. We bring 10+ years of dedicated experience, skilled installation teams, high-quality materials, transparent pricing, and complete coverage across Sankarankovil, Kadayanallur, Courtallam, Shenkottai, and surrounding areas.",
    },
    {
      question: "What fencing is best for agricultural land and plantations in Tenkasi?",
      answer: "Barbed Wire Fencing and Chain Link Fencing with RCC cement posts or Rock Stone supports are ideal for agricultural properties, paddy fields, and plantations in Tenkasi to protect crops from cattle and wild animals.",
    },
    {
      question: "How much does fencing cost in Tenkasi?",
      answer: "Fencing cost in Tenkasi depends on the fencing type, total boundary length, height, wire gauge, post spacing, site terrain, and installation requirements. Contact us for a free site evaluation and itemized quote.",
    },
    {
      question: "Do you provide free site inspection in Tenkasi?",
      answer: "Yes! Our site engineers provide free doorstep site inspection and land measurement across Tenkasi district and nearby regions to help you select the most suitable fencing system.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Tenkasi`,
          description: tenkasiData.description,
          url: `${siteConfig.domain}/locations/tenkasi`,
          telephone: tenkasiData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: tenkasiData.address,
            addressLocality: "Tenkasi",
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
                Tenkasi Western Ghats & Agricultural Hub
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Tenkasi</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Trusted Fencing Experts in Tenkasi for Agricultural, Industrial & Residential Properties Across Sankarankovil, Kadayanallur, Courtallam, Shenkottai, Alangulam & Surandai.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Tenkasi" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${tenkasiData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Tenkasi Team: {tenkasiData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={tenkasiData.heroImage}
                  alt="Fencing Contractors in Tenkasi"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Tenkasi District Region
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
            TENKASI FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Trusted Fencing Experts in Tenkasi for Agricultural, Industrial & Residential Properties
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Tenkasi is one of the rapidly developing agricultural and commercial regions of Tamil Nadu, known for its fertile Western Ghats foothill farmlands, paddy fields, spice plantations, resort properties, wind energy farms, residential developments, commercial properties, and infrastructure projects. With key developing areas such as <strong className="text-gray-900">Tenkasi Town, Courtallam, Sankarankovil, Kadayanallur, Puliyangudi, Alangulam, Shenkottai, Surandai, and Pavoorchatram</strong>, the demand for strong and reliable fencing systems has increased significantly.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the leading Fencing Contractors in Tenkasi</strong>, offering complete fencing solutions for agricultural lands, industrial properties, residential properties, commercial spaces, open plots, warehouses, and construction sites. We provide durable fencing systems designed for long-term protection, clear boundary marking, and property security.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN TENKASI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            WHY CHOOSE US
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing as Fencing Contractors in Tenkasi?
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            JFencing is widely trusted among Fencing Contractors in Tenkasi for delivering strong and reliable fencing solutions suitable for agricultural, industrial, residential, and commercial properties.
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

      {/* 4. COMPLETE FENCING SERVICES IN TENKASI */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            REGIONAL FENCING SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Services in <span className="text-brand-orange">Tenkasi</span> Region
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            JFencing delivers professional fencing solutions for agricultural, residential, industrial, and commercial properties using high-quality materials and expert installation.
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
                      <span>Get Tenkasi Site Quote</span>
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
                      <span>Tenkasi Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS IMPORTANT IN TENKASI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            ESSENTIAL VALUE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Important in Tenkasi
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Tenkasi includes expanding industrial corridors, agricultural lands, resort lands, wind energy sites, residential developments, commercial properties, and open plots. Proper fencing is essential to protect land, assets, and property boundaries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {importancePoints.map((pt, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/40 transition-all space-y-3"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-lg">
                <i className={`fas ${pt.icon}`} />
              </div>
              <h3 className="text-base font-extrabold text-brand-dark">{pt.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">{pt.desc}</p>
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
            We provide specialized fencing solutions planned according to land layout, terrain, security requirements, and budget.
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

      {/* 7. AREAS WE SERVE IN TENKASI AND NEARBY REGIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            TENKASI DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Tenkasi and Nearby Regions
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            JFencing provides complete fencing coverage across industrial corridors, agricultural areas, residential developments, and growing townships throughout Tenkasi and nearby regions:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tenkasiAreas.map((area, idx) => (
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
            Frequently Asked Questions – Tenkasi
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Tenkasi.
          </p>
        </div>

        <div className="space-y-4">
          {tenkasiFaqs.map((faq, index) => (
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
              <span>TRUSTED LOCAL SERVICE GUARANTEE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Guaranteed Perimeter Security for Your Property in Tenkasi
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From small residential boundary plots to sprawling agricultural estates & wind farms, our site engineers ensure exact wire alignment, strong post footing, and anti-tamper security.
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
              href={`tel:${tenkasiData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Tenkasi</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Tenkasi fencing specialists are ready to visit your site, provide land measurements, and recommend the best cost-effective fencing design.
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
                  href={`tel:${tenkasiData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Tenkasi Team: {tenkasiData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Tenkasi fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${tenkasiData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {tenkasiData.contactPhone}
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
                      href={`https://wa.me/${tenkasiData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Tenkasi,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Tenkasi & All Surrounding Regions</span>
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
