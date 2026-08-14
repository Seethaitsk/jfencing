import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const tiruvannamalaiData = locationsData.find((l) => l.slug === "tiruvannamalai") || {
  name: "Tiruvannamalai",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Tiruvannamalai District, Tamil Nadu",
  description: "Tiruvannamalai is known for its spiritual significance due to Arunachaleswarar Temple, large agricultural lands, hill regions, and steadily growing residential developments.",
  heroImage: "/images/locations/tiruvannamalai/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Tiruvannamalai - Chain Link, Barbed Wire & Concertina Coil",
  description: "Strong & Reliable Fencing Solutions Across Tiruvannamalai, Polur, Chengam, Cheyyar, Kilpennathur & Vandavasi.",
  path: "/locations/tiruvannamalai",
  image: tiruvannamalaiData?.heroImage || "/images/locations/tiruvannamalai/bn1.jpg",
});

export default function TiruvannamalaiLocationPage() {
  const whyChooseItems = [
    { title: "10+ Years Fencing Experience", desc: "Proven track record installing agricultural, temple land & layout perimeter fencing across Tamil Nadu.", icon: "fa-clock-rotate-left" },
    { title: "High-Quality Rural Terrain Materials", desc: "Heavy hot-dip galvanized wire, UV-resistant PVC mesh, and high-density RCC posts suitable for farm soils.", icon: "fa-shield-halved" },
    { title: "Skilled Field Installation Team", desc: "Experienced site engineers equipped for rocky, foothill, and agricultural land boundary alignment.", icon: "fa-user-gear" },
    { title: "Affordable Pricing for Farmers", desc: "Direct factory pricing structured to offer maximum cost value for agricultural and land owners.", icon: "fa-tag" },
    { title: "Customized Fencing Solutions", desc: "Fencing designs planned specifically according to crop type, land slope, security need, and budget.", icon: "fa-sliders" },
    { title: "On-Time Project Completion", desc: "Efficient project mobilization capable of completing large farm and layout perimeters without delays.", icon: "fa-bolt" },
    { title: "District-Wide Service Coverage", desc: "Complete coverage across Polur, Chengam, Cheyyar, Vandavasi, Kilpennathur, Chetpet & Jawadhu Hills.", icon: "fa-map-location-dot" },
    { title: "Free Site Inspection & Consultation", desc: "Free doorstep site measurement, terrain survey, and itemized cost estimate.", icon: "fa-clipboard-check" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Tiruvannamalai",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Widely used for residential layouts, schools, temples, commercial properties, and institutional lands due to its durability and visibility.",
      details: "JFencing supplies and installs heavy hot-dip galvanized chain link fencing across Tiruvannamalai. Built with strong zinc coating to resist atmospheric weathering around temple grounds, residential layouts, and institutions.",
      benefits: ["Clear Visibility & Boundary Definition", "Heavy Galvanized Steel Wire", "Ideal for Temples, Layouts & Institutions"],
      applications: ["Arunachaleswarar Temple Lands", "Residential Layout Plots", "Educational Institutions", "Commercial Premises", "Open Land Developments"],
    },
    {
      title: "Barbed Wire Fencing in Tiruvannamalai",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Best suited for agricultural lands, farmlands, coconut groves, and open rural properties to prevent trespassing and encroachment.",
      details: "High-tensile barbed wire fencing installed with pre-stressed RCC concrete posts. Offers a highly economical physical barrier to protect paddy fields, groundnut farms, and coconut groves in Polur and Chengam.",
      benefits: ["Maximum Cost Efficiency", "High Deterrent Barbed Strands", "Ideal for Paddy & Groundnut Farms"],
      applications: ["Polur Paddy & Groundnut Farms", "Chengam Agricultural Fields", "Kilpennathur Coconut Groves", "Vacant Land Plot Boundaries"],
    },
    {
      title: "Concertina Coil Fencing in Tiruvannamalai",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "High-security fencing used in industrial areas, warehouses, and restricted government or private properties.",
      details: "Helical concertina razor coil fencing engineered to prevent unauthorized climbing and scaling. Essential for warehouses, manufacturing units in Cheyyar industrial complex, and restricted property perimeters.",
      benefits: ["High-Security Anti-Climb Barrier", "Heavy Stainless / Galvanized Razor Wire", "Maximum Perimeter Intrusion Defense"],
      applications: ["Cheyyar Industrial SIPCOT Units", "Warehouses & Storage Facilities", "Restricted Utility Premises", "High-Security Compound Walls"],
    },
    {
      title: "PVC Chain Link Fencing in Tiruvannamalai",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "Rust-resistant fencing ideal for humid and rural environments, providing long-term durability and improved appearance.",
      details: "Features a thick protective polymer coating over hot-dip galvanized wire mesh. Provides high weather durability against rural humidity and rainfall near Jawadhu hill areas while maintaining a clean aesthetic.",
      benefits: ["100% Rust & Weather Resistance", "Clean Aesthetic Finish", "Zero Maintenance Requirement"],
      applications: ["Residential Villas & Layouts", "Hill-Side Plantation Compounds", "Resorts & Ashram Properties", "Park & Garden Boundaries"],
    },
    {
      title: "RCC Cement Posts in Tiruvannamalai",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "Strong structural support used in all fencing installations to ensure stability and long life.",
      details: "Pre-stressed RCC cement posts manufactured for high structural stability and ground anchoring across Tiruvannamalai's agricultural and foothill soil terrains.",
      benefits: ["Pre-Stressed Heavy Concrete", "High Weather & Ground Resistance", "Permanent Property Line Pillars"],
      applications: ["Farmland Support Pillars", "Chain Link Line Posts", "Barbed Wire Corner Anchors", "Land Boundary Markers"],
    },
    {
      title: "Rock Stone Fencing in Tiruvannamalai",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Commonly used in agricultural and hill areas, offering natural strength and long-lasting boundary protection.",
      details: "Natural granite stone pillar fencing providing heavy physical boundary definition for rural farmlands in Polur, Chengam, and Jawadhu hill slopes. Delivers lifetime durability with zero maintenance.",
      benefits: ["Natural Heavy-Duty Granite Strength", "Zero Maintenance Requirement", "Lifetime Structural Stability"],
      applications: ["Rural Farmland Boundaries", "Hill-Side Plantation Slopes", "Estate Compound Enclosures", "Rustic Property Markers"],
    },
  ];

  const importancePoints = [
    { title: "Prevent Land Encroachment", desc: "Establishes permanent physical boundary lines in expanding town corridors and rural farmlands.", icon: "fa-map-location-dot" },
    { title: "Protect Agricultural Crops & Farmlands", desc: "Safeguards paddy fields, groundnut crops, and coconut groves from cattle straying and crop destruction.", icon: "fa-wheat-awn" },
    { title: "Secure Residential & Layout Developments", desc: "Enhances perimeter security for gated layouts, housing plots, and private house compounds.", icon: "fa-house-lock" },
    { title: "Safeguard Temple Lands & Institutions", desc: "Protects sacred trust properties, ashram grounds, and institutional lands across Tiruvannamalai.", icon: "fa-gopuram" },
    { title: "Define Clear Property Boundaries", desc: "Eliminates boundary disputes with neighbouring land owners using permanent physical fencing.", icon: "fa-compass-drafting" },
    { title: "Improve Safety & Land Value", desc: "Increases overall property market value while controlling unauthorized access to private plots.", icon: "fa-shield-halved" },
  ];

  const propertyTypes = [
    { title: "Agricultural Lands (Polur & Chengam Belts)", desc: "Barbed wire and chain link fencing with RCC posts engineered for paddy, groundnut, and coconut farm protection.", icon: "fa-wheat-awn" },
    { title: "Hill-Side Farms & Plantation Areas", desc: "Heavy-duty granite rock stone and PVC chain link fencing built for foothill slope perimeters.", icon: "fa-mountain" },
    { title: "Residential Layouts & Town Expansion Zones", desc: "Aesthetic PVC chain link and galvanized fencing for housing plots, gated layouts, and private villas.", icon: "fa-city" },
    { title: "Temple & Institutional Lands", desc: "Durable perimeter fencing solutions for religious trust lands, ashram properties, and schools.", icon: "fa-gopuram" },
    { title: "Commercial Properties & Shops", desc: "Professional perimeter enclosures for retail spaces, commercial plots, and office compounds.", icon: "fa-store" },
    { title: "Industrial & Warehouse Units (Cheyyar SIPCOT)", desc: "High-security concertina razor wire and chain link fencing for factories and storage yards.", icon: "fa-warehouse" },
    { title: "Open Plots & Real Estate Developments", desc: "Cost-effective barbed wire or chain link fencing to secure open layout plots and vacant lands.", icon: "fa-vector-square" },
  ];

  const tiruvannamalaiAreas = [
    "Fencing Contractors in Tiruvannamalai Town",
    "Fencing Contractors in Polur",
    "Fencing Contractors in Chengam",
    "Fencing Contractors in Cheyyar",
    "Fencing Contractors in Vandavasi",
    "Fencing Contractors in Kilpennathur",
    "Fencing Contractors in Chetpet",
    "Fencing Contractors in Kalasapakkam",
    "Fencing Contractors in Thandrampet",
    "Fencing Contractors in Jamunamarathur",
  ];

  const tiruvannamalaiFaqs = [
    {
      question: "Who are the best fencing contractors in Tiruvannamalai?",
      answer: "JFencing is widely trusted among fencing contractors in Tiruvannamalai for delivering durable agricultural, temple land, and residential plot fencing across Polur, Chengam, Cheyyar, and Vandavasi.",
    },
    {
      question: "What fencing is best for agricultural farmlands and coconut groves in Tiruvannamalai?",
      answer: "High-tensile Barbed Wire or Galvanized Chain Link anchored on pre-stressed RCC cement posts or natural rock stone pillars is ideal to prevent crop damage and land encroachment.",
    },
    {
      question: "How much does fencing cost in Tiruvannamalai?",
      answer: "Fencing cost in Tiruvannamalai depends on the selected fencing type, boundary length, post specifications, and site terrain. Contact our Tiruvannamalai team for a free site evaluation and itemized quote.",
    },
    {
      question: "Do you serve Polur, Chengam, Cheyyar, and Vandavasi?",
      answer: "Yes! We provide complete turnkey fencing services across all parts of Tiruvannamalai district including Tiruvannamalai town, Polur, Chengam, Cheyyar, Vandavasi, Kilpennathur, Chetpet, and Jawadhu hill areas.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Tiruvannamalai`,
          description: tiruvannamalaiData.description,
          url: `${siteConfig.domain}/locations/tiruvannamalai`,
          telephone: tiruvannamalaiData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: tiruvannamalaiData.address,
            addressLocality: "Tiruvannamalai",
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
                Tiruvannamalai Spiritual & Agro Hub
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Tiruvannamalai</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Strong and Reliable Fencing Solutions Across Tiruvannamalai and Nearby Spiritual–Agricultural Zones like Polur, Chengam, Cheyyar, Kilpennathur & Vandavasi.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Tiruvannamalai" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${tiruvannamalaiData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Team: {tiruvannamalaiData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={tiruvannamalaiData.heroImage}
                  alt="Fencing Contractors in Tiruvannamalai"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Tiruvannamalai District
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
            TIRUVANNAMALAI FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Strong & Reliable Fencing Solutions Across Tiruvannamalai & Nearby Regions
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Tiruvannamalai is one of Tamil Nadu’s most significant districts, known for its spiritual importance due to Arunachaleswarar Temple, large agricultural lands, hill regions, and steadily growing residential and commercial developments. The district has a strong farming base with paddy fields, groundnut cultivation, and coconut farms in <strong className="text-gray-900">Polur, Chengam, and Kilpennathur</strong>, alongside industrial activities in <strong className="text-gray-900">Cheyyar and Vandavasi</strong>.
            </p>
            <p>
              With increasing land value and development activities, protecting property with strong fencing systems has become essential for farmers, landowners, industries, and residential developers.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the most trusted Fencing Contractors in Tiruvannamalai</strong>, offering complete fencing solutions for agricultural lands, temple lands, residential layouts, commercial properties, industrial areas, and open plots. We provide durable fencing systems designed for long-term protection, especially suitable for rural and semi-hilly terrain.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN TIRUVANNAMALAI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN TRUST
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Property Owners Choose JFencing in Tiruvannamalai
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            JFencing is widely preferred among Fencing Contractors in Tiruvannamalai because we understand the mix of agricultural, hill-based, and developing urban environments in the district.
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

      {/* 4. COMPLETE FENCING SERVICES IN TIRUVANNAMALAI */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            REGIONAL SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Services in <span className="text-brand-orange">Tiruvannamalai</span> Region
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Complete fencing solutions for agricultural farmlands, temple properties, residential layouts, and industrial sites across Tiruvannamalai.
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
                      <span>Get Site Quote</span>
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
                      <span>Tiruvannamalai Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS IMPORTANT IN TIRUVANNAMALAI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CRITICAL BENEFIT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Important in Tiruvannamalai
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Tiruvannamalai’s combination of agriculture, tourism, and development makes fencing essential for property protection.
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
            We provide specialized fencing solutions planned according to land layout, terrain, security requirements, and budget across Tiruvannamalai.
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

      {/* 7. AREAS WE SERVE IN TIRUVANNAMALAI AND NEARBY REGIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            TIRUVANNAMALAI DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Tiruvannamalai and Nearby Regions
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            JFencing provides complete fencing coverage across agricultural zones, temple towns, and developing residential regions of Tiruvannamalai district:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tiruvannamalaiAreas.map((area, idx) => (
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
            Frequently Asked Questions – Tiruvannamalai
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Tiruvannamalai.
          </p>
        </div>

        <div className="space-y-4">
          {tiruvannamalaiFaqs.map((faq, index) => (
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
              <span>TRUSTED REGIONAL SERVICE GUARANTEE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Guaranteed Perimeter Security for Your Property in Tiruvannamalai
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From Polur & Chengam farmlands to Cheyyar industrial units & Tiruvannamalai temple town plots, our site engineers ensure exact wire alignment, strong RCC post footing, and anti-tamper security.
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
              href={`tel:${tiruvannamalaiData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Tiruvannamalai</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Tiruvannamalai fencing specialists are ready to visit your site, provide land measurements, and recommend the best cost-effective fencing design.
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
                  href={`tel:${tiruvannamalaiData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Team: {tiruvannamalaiData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Tiruvannamalai fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${tiruvannamalaiData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {tiruvannamalaiData.contactPhone}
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
                      href={`https://wa.me/${tiruvannamalaiData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Tiruvannamalai,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Tiruvannamalai District & Nearby Zones</span>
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
