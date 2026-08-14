import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const salemData = locationsData.find((l) => l.slug === "salem") || {
  name: "Salem",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Salem District, Tamil Nadu",
  description: "Salem is an important industrial and agricultural district in Tamil Nadu, with a combination of manufacturing units, agricultural lands, residential developments, and Yercaud hill regions.",
  heroImage: "/images/locations/salem/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors Salem - Chain Link, Barbed Wire & Concertina Coil",
  description: "Professional Fencing Contractors Salem for Industrial, Agricultural, Residential & Commercial Properties across Omalur, Attur, Mettur, Sankari, Edappadi & Yercaud.",
  path: "/locations/salem",
  image: salemData?.heroImage || "/images/locations/salem/bn1.jpg",
});

export default function SalemLocationPage() {
  const whyChooseItems = [
    { title: "Site-Specific Fencing Solutions", desc: "We inspect terrain, soil conditions, boundary dimensions, and security requirements before recommending a fencing design.", icon: "fa-sliders" },
    { title: "Quality Materials & Durability", desc: "Heavy hot-dip galvanized wire, UV-resistant PVC mesh, and high-density RCC posts built for long-term performance.", icon: "fa-shield-halved" },
    { title: "Professional Installation & Alignment", desc: "Proper post spacing, deep foundation grouting, accurate mesh tensioning, and seamless boundary coverage.", icon: "fa-user-gear" },
    { title: "Solutions for All Property Types", desc: "Tailored fencing systems for agricultural lands, industrial units, commercial compounds, and Yercaud hill estates.", icon: "fa-building-shield" },
    { title: "Complete Salem District Coverage", desc: "Serving Salem city, Omalur, Attur, Mettur, Sankari, Edappadi, Valappadi, Gangavalli, and Yercaud.", icon: "fa-map-location-dot" },
    { title: "Affordable Pricing for All Budgets", desc: "Direct factory rates with transparent, itemized estimates structured for farmers, business owners, and layout developers.", icon: "fa-tag" },
    { title: "On-Time Project Execution", desc: "Rapid project mobilization ensuring industrial, commercial, and agricultural perimeters are secured without delay.", icon: "fa-bolt" },
    { title: "Free Site Inspection & Consultation", desc: "Free doorstep site measurement, structural evaluation, and custom land layout plan.", icon: "fa-clipboard-check" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Salem",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "A popular choice for residential, commercial, industrial, and agricultural properties providing strength, visibility, ventilation, and affordability.",
      details: "JFencing provides chain link fencing installation across Salem using high-grade galvanized wire. Our team ensures proper post alignment, mesh tensioning, and complete boundary coverage for long-term performance.",
      benefits: ["Strength, Visibility & Ventilation", "Heavy Galvanized Steel Wire", "Ideal for Factories, Schools & Layouts"],
      applications: ["Manufacturing & Industrial Complexes", "Educational Campuses", "Commercial Compounds", "Residential Housing Plots", "Agricultural Land Perimeters"],
    },
    {
      title: "Barbed Wire Fencing in Salem",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "An economical solution for agricultural lands, vacant plots, plantations, and large property boundaries in Attur, Omalur, Sankari, and Valappadi.",
      details: "High-tensile barbed wire fencing installed with pre-stressed RCC concrete posts. Helps landowners secure vast agricultural tracts and vacant plots cost-effectively while preventing cattle intrusion and encroachment.",
      benefits: ["Maximum Cost Efficiency", "High Deterrent Barbed Strands", "Ideal for Attur & Omalur Farmlands"],
      applications: ["Attur Paddy & Mango Farmlands", "Omalur Agricultural Belts", "Sankari Industrial Boundaries", "Vacant Land Plot Boundaries"],
    },
    {
      title: "Concertina Coil Fencing in Salem",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Suitable for properties requiring enhanced perimeter security around factories, warehouses, industrial facilities, and restricted areas.",
      details: "Helical concertina razor coil fencing engineered to prevent unauthorized climbing and scaling. Can be mounted atop existing compound walls or installed as part of a complete high-security perimeter system.",
      benefits: ["High-Security Anti-Climb Barrier", "Heavy Stainless / Galvanized Razor Wire", "Maximum Perimeter Intrusion Defense"],
      applications: ["Salem Steel Plant Peripheral Hubs", "Mettur Power Plant Belts", "Manufacturing & Chemical Factories", "High-Value Storage Warehouses"],
    },
    {
      title: "PVC Chain Link Fencing in Salem",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "Provides an attractive and durable boundary solution for residential properties, gated communities, commercial buildings, schools, and gardens.",
      details: "Features a thick protective polymer coating over hot-dip galvanized wire mesh. Improves environmental resistance against industrial emissions while delivering a clean, modern visual appeal.",
      benefits: ["100% Rust & Corrosion Protection", "Aesthetic Clean Modern Appearance", "Zero Maintenance Requirement"],
      applications: ["Gated Residential Townships", "Commercial Showroom Grounds", "Yercaud Resort Compounds", "Park & Sports Field Boundaries"],
    },
    {
      title: "RCC Cement Post Fencing in Salem",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "Provides strong structural support for chain link and barbed wire fencing systems on agricultural lands, large plots, and industrial properties.",
      details: "Pre-stressed RCC cement posts manufactured for high structural stability and ground load capacity. Embedded with deep concrete footings to ensure long-term alignment across long boundary lines.",
      benefits: ["Pre-Stressed Heavy Concrete", "High Resistance to Weather & Soil", "Permanent Property Line Pillars"],
      applications: ["Industrial Compound Line Anchors", "Farmland Boundary Pillars", "Chain Link Support Posts", "Land Boundary Markers"],
    },
    {
      title: "Rock Stone Fencing in Salem",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "A durable option for agricultural lands, rural properties, hill-side areas like Yercaud, and large open spaces.",
      details: "Natural granite stone pillar fencing providing heavy physical boundary definition for rural farmlands and uneven hill terrains around Yercaud. Delivers lifetime durability with zero maintenance.",
      benefits: ["Natural Heavy-Duty Granite Strength", "Zero Maintenance Requirement", "Lifetime Structural Stability"],
      applications: ["Yercaud Hill Plantation Slopes", "Rural Farmland Boundaries", "Estate Compound Enclosures", "Rustic Property Markers"],
    },
  ];

  const propertyTypes = [
    { title: "Fencing for Agricultural Lands (Attur, Omalur, Sankari)", desc: "Barbed wire, chain link, and RCC post fencing engineered to prevent cattle intrusion, crop damage, and encroachment.", icon: "fa-wheat-awn" },
    { title: "Fencing for Industrial Properties (Steel & Power Hubs)", desc: "Heavy-duty chain link and concertina razor coil fencing for factories, manufacturing plants, and warehouses.", icon: "fa-industry" },
    { title: "Residential & Commercial Fencing", desc: "Aesthetic PVC chain link and galvanized fencing providing security with ventilation for housing plots and commercial spaces.", icon: "fa-city" },
    { title: "Fencing for Large Open Plots & Vacant Lands", desc: "Cost-effective physical boundary barriers to clearly identify property lines and prevent unauthorized access or land disputes.", icon: "fa-vector-square" },
    { title: "Fencing for Hill-Side & Elevation Lands (Yercaud)", desc: "Specialized rock stone pillar and heavy-gauge mesh fencing adapted for sloping, rocky hill terrains.", icon: "fa-mountain" },
  ];

  const processSteps = [
    { num: "01", title: "Site Inspection", desc: "Our Salem team inspects your property boundary size, terrain, soil conditions, access points, and security requirements." },
    { num: "02", title: "Fencing Selection", desc: "We recommend a suitable fencing system including chain link, barbed wire, concertina coil, PVC mesh, RCC posts, or rock stone pillars." },
    { num: "03", title: "Measurement & Planning", desc: "The property boundary is precisely measured and post alignment is planned to achieve maximum coverage." },
    { num: "04", title: "Professional Installation", desc: "Support posts are grouted, wire mesh or razor coils are tensioned, and structural supports are anchored." },
    { num: "05", title: "Final Inspection", desc: "The completed fencing is thoroughly checked for alignment, tension, stability, and total boundary security." },
  ];

  const salemAreas = [
    "Fencing Contractors in Salem City",
    "Fencing Contractors in Omalur",
    "Fencing Contractors in Attur",
    "Fencing Contractors in Mettur",
    "Fencing Contractors in Sankari",
    "Fencing Contractors in Edappadi",
    "Fencing Contractors in Valappadi",
    "Fencing Contractors in Vazhapadi",
    "Fencing Contractors in Gangavalli",
    "Fencing Contractors in Yercaud",
    "Fencing Contractors in Kondalampatti",
    "Fencing Contractors in Suramangalam",
  ];

  const salemFaqs = [
    {
      question: "Who are the best fencing contractors Salem?",
      answer: "JFencing is widely trusted among fencing contractors Salem for delivering heavy-duty industrial fencing, agricultural farmlands protection, and Yercaud hill plantation fencing across Attur, Omalur, Sankari, Mettur, and Yercaud.",
    },
    {
      question: "What fencing is best for agricultural farmlands in Attur, Omalur, and Sankari?",
      answer: "Barbed Wire or Galvanized Chain Link Fencing anchored on pre-stressed RCC concrete posts or rock stone pillars provides cost-effective and durable protection against cattle intrusion and encroachment.",
    },
    {
      question: "How much does fencing cost in Salem?",
      answer: "Fencing cost in Salem depends on the selected fencing type, boundary length, post specifications, and site terrain. Contact our Salem team for a free site evaluation and itemized quote.",
    },
    {
      question: "Do you serve Yercaud hill areas and Mettur industrial zones?",
      answer: "Yes! We provide complete turnkey fencing services across all parts of Salem district including Salem city, Omalur, Attur, Mettur industrial corridor, Sankari, Edappadi, Valappadi, and Yercaud hill slopes.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Salem`,
          description: salemData.description,
          url: `${siteConfig.domain}/locations/salem`,
          telephone: salemData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: salemData.address,
            addressLocality: "Salem",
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
                Salem Industrial, Agro & Hill Region
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors <span className="text-brand-orange">Salem</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Professional Fencing Contractors Salem for Industrial, Agricultural, Residential, and Commercial Properties across Omalur, Attur, Mettur, Sankari, Edappadi & Yercaud.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Salem" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${salemData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Salem Team: {salemData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={salemData.heroImage}
                  alt="Fencing Contractors Salem"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Salem District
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
            SALEM FENCING CONTRACTORS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Professional Fencing Contractors Salem for Industrial, Agricultural & Residential Properties
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Salem is one of the important industrial and agricultural districts in Tamil Nadu, with a combination of manufacturing units, steel and textile plants, agricultural lands in <strong className="text-gray-900">Attur, Omalur, and Sankari</strong>, residential developments, commercial properties, and the scenic <strong className="text-gray-900">Yercaud hill plantation regions</strong>. With increasing land development and property values, secure and durable boundary fencing has become essential for property owners across the district.
            </p>
            <p>
              JFencing provides professional fencing solutions for agricultural lands, industrial properties, residential plots, commercial properties, warehouses, and open land areas. As experienced <strong className="text-gray-900">fencing contractors Salem</strong>, we understand the different fencing requirements of properties across Salem and surrounding locations.
            </p>
            <p>
              Our fencing solutions are selected based on land size, soil conditions, terrain, security requirements, property usage, and budget. We provide quality fencing materials and professional installation to deliver strong, durable, and long-lasting boundary protection.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING AS FENCING CONTRACTORS SALEM */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            EXPERIENCED LEADERSHIP
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing as Fencing Contractors Salem?
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Selecting the right fencing contractor is important because installation quality directly affects the strength and durability of the boundary.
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

      {/* 4. COMPLETE FENCING SERVICES FROM FENCING CONTRACTORS SALEM */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            REGIONAL SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Complete Fencing Services from <span className="text-brand-orange">Fencing Contractors Salem</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Complete fencing solutions for manufacturing units, farmlands, gated communities, and hill plantations across Salem.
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
                      <span>Get Salem Site Quote</span>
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
                      <span>Salem Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FENCING SOLUTIONS FOR DIFFERENT PROPERTY TYPES IN SALEM */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROPERTY CATEGORIES
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Solutions for Every Property Type in Salem
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Our fencing contractors Salem provide customized fencing solutions for agricultural, industrial, residential, and hill-side lands.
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

      {/* 6. FENCING INSTALLATION PROCESS IN SALEM */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            SYSTEMATIC INSTALLATION
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Installation Process in Salem
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            JFencing follows a systematic installation process to ensure reliable and durable fencing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {processSteps.map((step, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-2 relative">
              <span className="text-2xl font-black text-brand-orange/30 block">{step.num}</span>
              <h3 className="text-sm font-extrabold text-brand-dark">{step.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. AREAS WE SERVE IN SALEM DISTRICT */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            SALEM DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Salem District Fencing Service Areas
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            Jayam Fencing provides fencing solutions across Salem city and surrounding locations:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {salemAreas.map((area, idx) => (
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
            Frequently Asked Questions – Salem
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Salem.
          </p>
        </div>

        <div className="space-y-4">
          {salemFaqs.map((faq, index) => (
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
              <span>TRUSTED SALEM CONTRACTOR SERVICE GUARANTEE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Guaranteed Perimeter Security for Your Property in Salem
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From Attur & Omalur farmlands to Mettur industrial plants, Sankari cement units & Yercaud hill slopes, our site engineers ensure exact wire alignment, strong RCC post footing, and anti-tamper security.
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
              href={`tel:${salemData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                Get Reliable <span className="text-brand-orange">Fencing Contractors Salem</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our fencing contractors Salem team is ready to visit your site, provide measurements, and recommend the best cost-effective fencing design.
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
                  href={`tel:${salemData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Salem Team: {salemData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Salem fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${salemData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {salemData.contactPhone}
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
                      href={`https://wa.me/${salemData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Salem,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Salem District & Nearby Belts</span>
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
