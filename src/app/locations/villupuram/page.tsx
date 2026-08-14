import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const villupuramData = locationsData.find((l) => l.slug === "villupuram") || {
  name: "Villupuram",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Villupuram District, Tamil Nadu",
  description: "Villupuram is one of the largest agricultural and highway connectivity districts in northern Tamil Nadu, known for rapidly growing residential developments and commercial expansion belts.",
  heroImage: "/images/locations/villupuram/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Villupuram - Chain Link, Barbed Wire & Concertina Coil",
  description: "Complete Fencing Solutions Across Villupuram, Tindivanam, Vikravandi, Ulundurpet, Gingee, Marakkanam & Vanur.",
  path: "/locations/villupuram",
  image: villupuramData?.heroImage || "/images/locations/villupuram/bn1.jpg",
});

export default function VillupuramLocationPage() {
  const whyChooseItems = [
    { title: "Complete Site Analysis & Planning", desc: "Every project begins with detailed site inspection, soil analysis, and custom perimeter layout planning.", icon: "fa-sliders" },
    { title: "High-Grade Anti-Rust Materials", desc: "Heavy hot-dip galvanized wire, weather-resistant PVC mesh, and pre-stressed RCC posts built for durability.", icon: "fa-shield-halved" },
    { title: "Skilled Field Execution Team", desc: "Experienced installation crews equipped for highway layout fencing, sugarcane farm perimeters, and industrial sites.", icon: "fa-user-gear" },
    { title: "Affordable Direct Factory Rates", desc: "Cost-effective pricing structured to offer maximum value for farmers, layout developers, and commercial owners.", icon: "fa-tag" },
    { title: "Turnkey Boundary Solutions", desc: "Complete end-to-end setup including post concrete footings, wire alignment, tensioning, and razor coil fitting.", icon: "fa-truck-fast" },
    { title: "On-Time Project Execution", desc: "Rapid project mobilization ensuring farmlands, highway commercial plots, and housing layouts are secured quickly.", icon: "fa-bolt" },
    { title: "District-Wide Coverage", desc: "Complete coverage across Tindivanam, Vikravandi, Ulundurpet, Gingee, Marakkanam, Vanur & Mailam.", icon: "fa-map-location-dot" },
    { title: "Free Technical Site Inspection", desc: "Free doorstep site measurement, soil foundation evaluation, and transparent itemized quote.", icon: "fa-clipboard-check" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing Services in Villupuram",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Widely used across Villupuram due to its flexibility, durability, and cost efficiency in residential, commercial, industrial, and agricultural lands.",
      details: "JFencing supplies high-grade hot-dip galvanized chain link fencing across Vikravandi and Tindivanam highway corridors to secure commercial plots, layout developments, and farmland boundaries while maintaining visibility.",
      benefits: ["Visibility, Ventilation & Strength", "Heavy Galvanized Steel Mesh", "Ideal for Highway Plots & Layouts"],
      applications: ["Vikravandi Highway Commercial Plots", "Tindivanam Residential Layouts", "Educational Institution Campuses", "Agricultural Farmland Boundaries"],
    },
    {
      title: "Barbed Wire Fencing Services in Villupuram",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "One of the most commonly used fencing systems in agricultural regions of Villupuram to cover large acreage cost-effectively.",
      details: "High-tensile barbed wire fencing installed with pre-stressed RCC concrete posts. Widely used in sugarcane farms, paddy fields, and groundnut cultivation areas in Gingee and Ulundurpet to prevent cattle intrusion and wildlife damage.",
      benefits: ["Maximum Cost Efficiency", "High Deterrent Barbed Strands", "Ideal for Sugarcane & Paddy Farmlands"],
      applications: ["Gingee Sugarcane & Paddy Lands", "Ulundurpet Agricultural Belts", "Groundnut Cultivation Farmlands", "Undeveloped Land Plot Boundaries"],
    },
    {
      title: "Concertina Coil Fencing Services in Villupuram",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "A high-security fencing solution used in industrial, commercial, and restricted areas across highway corridors in Villupuram.",
      details: "Helical concertina razor coil fencing engineered to stop forced entry and scaling. Installed atop compound walls or integrated into wire perimeters around warehouses, factories, and logistics facilities.",
      benefits: ["High-Security Anti-Climb Barrier", "Heavy Stainless / Galvanized Razor Wire", "Maximum Perimeter Intrusion Defense"],
      applications: ["Highway Logistics Warehouses", "Commercial Storage Facilities", "Restricted Utility Premises", "High-Security Compound Walls"],
    },
    {
      title: "PVC Chain Link Fencing Services in Villupuram",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "An advanced fencing option providing additional protection against rust, corrosion, and environmental wear.",
      details: "Features a thick protective polymer coating over hot-dip galvanized wire mesh. Outstanding resistance against coastal humidity near Marakkanam and Vanur, delivering a clean, modern aesthetic finish.",
      benefits: ["100% Rust & Coastal Corrosion Resistance", "Clean Modern Aesthetic Finish", "Zero Maintenance Requirement"],
      applications: ["Marakkanam & Vanur Coastal Belts", "Gated Residential Townships", "School & College Playgrounds", "Commercial Showroom Compounds"],
    },
    {
      title: "RCC Cement Post Fencing Services in Villupuram",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "A critical structural element providing strength, stability, and long-term support for chain link and barbed wire fencing.",
      details: "Pre-stressed RCC cement posts manufactured to withstand ground movement, monsoon soil shifts, and heavy wire tensioning. Installed with deep concrete footings for permanent property line definition.",
      benefits: ["Pre-Stressed Heavy Concrete", "High Resistance to Weather & Soil Pressure", "Permanent Property Line Pillars"],
      applications: ["Farmland Boundary Line Anchors", "Highway Plot Boundary Pillars", "Chain Link Support Posts", "Land Boundary Markers"],
    },
    {
      title: "Rock Stone Fencing Services in Villupuram",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "A traditional and highly durable fencing method used in rural agricultural regions and hillside-adjacent properties.",
      details: "Natural granite stone pillar fencing providing heavy physical boundary definition for rural farmlands near Gingee fortress hills. Delivers lifetime durability with zero maintenance.",
      benefits: ["Natural Heavy-Duty Granite Strength", "Zero Maintenance Requirement", "Lifetime Structural Stability"],
      applications: ["Gingee Hill-Adjacent Farmlands", "Rural Agricultural Boundaries", "Estate Compound Enclosures", "Rustic Property Markers"],
    },
  ];

  const importancePoints = [
    { title: "Prevent Land Encroachment", desc: "Establishes clear, legal physical boundary lines across expanding highway layout plots and agricultural lands.", icon: "fa-map-location-dot" },
    { title: "Protect Sugarcane & Paddy Farmlands", desc: "Safeguards sugarcane, groundnut, and paddy crops from cattle intrusion and wildlife crop damage.", icon: "fa-wheat-awn" },
    { title: "Secure Highway Commercial Plots", desc: "Provides physical perimeter security for commercial expansion plots along the Chennai-Trichy highway corridor.", icon: "fa-road" },
    { title: "Safeguard Open Plots & Vacant Land", desc: "Prevents illegal dumping, unauthorized entry, and boundary confusion on undeveloped plots.", icon: "fa-vector-square" },
    { title: "Define Clear Legal Boundaries", desc: "Eliminates land ownership disputes between neighbouring land owners using permanent physical fencing structures.", icon: "fa-compass-drafting" },
    { title: "Improve Property Safety & Security", desc: "Increases overall property market value while ensuring controlled access to private residential or commercial plots.", icon: "fa-shield-halved" },
  ];

  const villupuramAreas = [
    "Fencing Contractors in Villupuram City",
    "Fencing Contractors in Tindivanam",
    "Fencing Contractors in Vikravandi",
    "Fencing Contractors in Ulundurpet",
    "Fencing Contractors in Gingee",
    "Fencing Contractors in Marakkanam",
    "Fencing Contractors in Vanur",
    "Fencing Contractors in Kandachipuram",
    "Fencing Contractors in Mailam",
    "Fencing Contractors in Valavanur",
    "Fencing Contractors in Koliyanur",
    "Fencing Contractors in Chinnasalem Border Belts",
    "Fencing Contractors in Kallakurichi Border Belts",
  ];

  const villupuramFaqs = [
    {
      question: "Who are the best fencing contractors in Villupuram?",
      answer: "JFencing is widely trusted among fencing contractors in Villupuram for delivering heavy-duty agricultural farmland fencing, highway layout plot fencing, and industrial site fencing across Tindivanam, Vikravandi, Ulundurpet, and Gingee.",
    },
    {
      question: "What fencing is best for agricultural lands in Tindivanam, Gingee, and Ulundurpet?",
      answer: "High-tensile Barbed Wire or Galvanized Chain Link Fencing anchored on pre-stressed RCC concrete posts or rock stone pillars provides cost-effective and durable boundary protection against cattle and encroachment.",
    },
    {
      question: "How much does fencing cost in Villupuram?",
      answer: "Fencing cost in Villupuram depends on the selected fencing type, boundary length, post specifications, and site terrain. Contact our Villupuram team for a free site evaluation and itemized quote.",
    },
    {
      question: "Do you serve Tindivanam, Vikravandi, Ulundurpet, and Gingee?",
      answer: "Yes! We provide complete turnkey fencing services across all parts of Villupuram district including Villupuram city, Tindivanam, Vikravandi highway corridor, Ulundurpet, Gingee, Marakkanam, and Vanur.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Villupuram`,
          description: villupuramData.description,
          url: `${siteConfig.domain}/locations/villupuram`,
          telephone: villupuramData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: villupuramData.address,
            addressLocality: "Villupuram",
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
                Villupuram Highway & Agro Corridor
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Villupuram</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Complete Fencing Solutions Across Villupuram District, Highway Corridors, Agricultural Zones, Developing Residential Areas, and Commercial Expansion Belts.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Villupuram" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${villupuramData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Villupuram Team: {villupuramData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={villupuramData.heroImage}
                  alt="Fencing Contractors in Villupuram"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Villupuram District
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
            VILLUPURAM FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Complete Fencing Solutions Across Villupuram Highway & Agro Belts
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Villupuram is one of the largest and most important districts in northern Tamil Nadu, known for its strong agricultural base, highway connectivity, rapidly growing residential developments, and expanding industrial activities. The district serves as a key link between Chennai, Cuddalore, and southern Tamil Nadu, making it a highly strategic location for trade and real estate growth.
            </p>
            <p>
              Areas like <strong className="text-gray-900">Tindivanam, Gingee, Vikravandi, and Ulundurpet</strong> have seen increasing land value, infrastructure expansion, and commercial growth. Alongside this development, sugarcane farmlands, paddy fields, housing layouts, and highway commercial plots are expanding rapidly.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the most trusted Fencing Contractors in Villupuram</strong>, providing complete fencing solutions designed for agricultural protection, industrial security, residential safety, and commercial boundary control. Every project is planned from site inspection to material selection and turnkey installation.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN VILLUPURAM */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            HIGHWAY & AGRO EXPERTISE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Property Owners Choose JFencing in Villupuram
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            We focus on delivering fencing systems suitable for large-scale agricultural lands and fast-developing highway commercial zones.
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

      {/* 4. COMPLETE FENCING SERVICES BY FENCING CONTRACTORS IN VILLUPURAM */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            REGIONAL SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Complete Fencing Services by <span className="text-brand-orange">Fencing Contractors in Villupuram</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            End-to-end fencing solutions across Villupuram district for sugarcane farmlands, highway commercial plots, and residential layouts.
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
                      <span>Get Villupuram Site Quote</span>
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
                      <span>Villupuram Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS IMPORTANT IN VILLUPURAM */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CRITICAL BENEFIT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Important in Villupuram
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Fencing plays a crucial role in protecting land and maintaining boundary clarity in Villupuram district due to rapid highway development and agricultural expansion.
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

      {/* 6. AREAS COVERED BY FENCING CONTRACTORS IN VILLUPURAM */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            VILLUPURAM DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas Covered by Fencing Contractors in Villupuram
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            JFencing provides complete fencing coverage across highway corridors, farmlands, and residential zones of Villupuram district:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {villupuramAreas.map((area, idx) => (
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
            Frequently Asked Questions – Villupuram
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Villupuram.
          </p>
        </div>

        <div className="space-y-4">
          {villupuramFaqs.map((faq, index) => (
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
              <span>TRUSTED VILLUPURAM SERVICE GUARANTEE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Guaranteed Perimeter Security for Your Property in Villupuram
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From Tindivanam & Vikravandi highway plots to Gingee & Ulundurpet sugarcane farmlands, our site engineers ensure exact wire alignment, strong RCC post footing, and anti-tamper security.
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
              href={`tel:${villupuramData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Villupuram</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Villupuram fencing specialists are ready to visit your site, provide land measurements, and recommend the best cost-effective fencing design.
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
                  href={`tel:${villupuramData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Villupuram Team: {villupuramData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Villupuram fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${villupuramData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {villupuramData.contactPhone}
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
                      href={`https://wa.me/${villupuramData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Villupuram,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Villupuram District & Highway Belts</span>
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
