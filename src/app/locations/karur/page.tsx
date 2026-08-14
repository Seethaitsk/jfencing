import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const karurData = locationsData.find((l) => l.slug === "karur") || {
  name: "Karur",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Karur District, Tamil Nadu",
  description: "JFencing provides professionally planned and installed fencing solutions for residential properties, agricultural land, commercial spaces, industrial premises, open plots, layouts, farms, and other properties across Karur.",
  heroImage: "/images/locations/karur/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Karur - Chain Link, Barbed Wire & Concertina Coil",
  description: "Reliable fencing solutions for residential, agricultural, commercial & industrial properties across Karur, Kulithalai, Aravakurichi, Velayuthampalayam & surrounding areas.",
  path: "/locations/karur",
  image: karurData?.heroImage || "/images/locations/karur/bn1.jpg",
});

export default function KarurLocationPage() {
  const whyChooseItems = [
    {
      title: "Multiple Fencing Options",
      desc: "We provide chain link, barbed wire, concertina coil, PVC chain link, RCC cement post, metal, and rock stone fencing solutions.",
      icon: "fa-border-all",
    },
    {
      title: "Professional Installation",
      desc: "Our fencing systems are installed with attention to post positioning, alignment, fixing, tensioning, and overall structural stability.",
      icon: "fa-user-gear",
    },
    {
      title: "Property-Specific Solutions",
      desc: "We consider the property's size, terrain, security requirements, application, and budget before recommending a fencing system.",
      icon: "fa-compass-drafting",
    },
    {
      title: "Quality Materials",
      desc: "We select suitable fencing materials and supporting components for dependable outdoor performance.",
      icon: "fa-shield-halved",
    },
    {
      title: "Residential to Industrial Applications",
      desc: "Our fencing solutions can be used for homes, farms, agricultural land, open plots, commercial properties, warehouses, factories, and industrial premises.",
      icon: "fa-layer-group",
    },
    {
      title: "Practical & Cost-Effective Options",
      desc: "We help customers identify fencing solutions that provide the required level of protection while considering their project budget.",
      icon: "fa-calculator",
    },
    {
      title: "Free Doorstep Site Inspection",
      desc: "Comprehensive land survey, terrain assessment, and technical consultation by experienced fencing engineers.",
      icon: "fa-clipboard-check",
    },
    {
      title: "Wide Regional Coverage",
      desc: "Serving Karur Town, Kulithalai, Aravakurichi, Velayuthampalayam, Pugalur, and all surrounding areas.",
      icon: "fa-map-location-dot",
    },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Karur",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain link fencing is a popular solution for residential plots, agricultural land, commercial properties, industrial premises, gardens, and open plots. Its mesh structure provides a clearly defined boundary while maintaining visibility.",
      details: "Our Fencing Contractors in Karur can plan and install chain link fencing according to your property's dimensions, boundary requirements, and preferred height.",
      benefits: ["Maintains Airflow & Visibility", "Economical Boundary Defense", "Custom Height & Post Options"],
      applications: ["Residential Plots", "Agricultural Land", "Commercial Properties", "Industrial Premises & Gardens"],
    },
    {
      title: "Barbed Wire Fencing in Karur",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed wire fencing is suitable for agricultural land, plantations, farms, vacant plots, and large properties. It provides an economical boundary solution for extensive areas.",
      details: "Our Fencing Contractors in Karur install barbed wire fencing with suitable supporting posts to provide a practical perimeter barrier.",
      benefits: ["Maximum Cost Efficiency", "Practical Perimeter Barrier", "Ideal for Extensive Boundaries"],
      applications: ["Agricultural Land", "Plantations & Farms", "Vacant Plots", "Large Outdoor Properties"],
    },
    {
      title: "Concertina Coil Fencing in Karur",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Concertina coil fencing is suitable for locations requiring enhanced perimeter security. It can be used around industrial properties, warehouses, restricted areas, commercial premises, and other sites where additional protection is required.",
      details: "Our Fencing Contractors in Karur can recommend suitable concertina coil fencing based on the property's security requirements.",
      benefits: ["Enhanced Perimeter Security", "Helical Razor Steel Barrier", "High Intrusion Deterrent"],
      applications: ["Industrial Properties", "Warehouses & Storage Yards", "Restricted Security Zones", "Commercial Premises"],
    },
    {
      title: "PVC Chain Link Fencing in Karur",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/bn2.png",
      description: "PVC chain link fencing combines a strong mesh structure with a protective PVC coating. It provides a clean appearance and can be used around residential properties, gardens, commercial premises, institutional areas, and open plots.",
      details: "The protective PVC coating provides weather resistance and a modern aesthetic finish.",
      benefits: ["Weatherproof Polymer Coating", "Clean Aesthetic Appearance", "Corrosion & Rust Resistance"],
      applications: ["Residential Properties", "Gardens & Parks", "Commercial Premises", "Institutional Areas & Plots"],
    },
    {
      title: "RCC Cement Post Fencing in Karur",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/services/ss.png",
      description: "RCC cement posts provide strong structural support for fencing systems. They are suitable for agricultural land, open plots, industrial properties, farmhouses, and large boundary areas.",
      details: "Our Fencing Contractors in Karur can install RCC cement posts with suitable fencing materials to create a stable and durable boundary.",
      benefits: ["Pre-Stressed Heavy Concrete Support", "Stable & Durable Boundary", "Long-Term Outdoor Lifespan"],
      applications: ["Agricultural Land", "Open Plots & Layouts", "Industrial Properties", "Farmhouses & Large Boundaries"],
    },
    {
      title: "Metal Fencing in Karur",
      icon: "fa-shield-halved",
      slug: "industrial-fencing",
      image: "/images/services/commercial_fence.png",
      description: "Metal fencing provides a strong and structured boundary solution for properties that require additional durability and security. Metal fencing contractors in Karur can help property owners choose suitable metal fencing based on the property's application and security requirements.",
      details: "JFencing provides metal fencing solutions for selected residential, commercial, industrial, and other property applications.",
      benefits: ["Robust & Structured Barrier", "High Security & Strength", "Customized Design Options"],
      applications: ["Industrial Facilities", "Commercial Premises", "Residential Compounds", "Selected Agricultural Projects"],
    },
    {
      title: "Rock Stone Fencing in Karur",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/services/ab.png",
      description: "Rock stone fencing combines boundary protection with a natural appearance. It can be suitable for farmhouses, agricultural properties, resorts, landscaped areas, and properties where appearance is also an important consideration.",
      details: "Offers heavy natural granite strength combined with a unique rustic landscape appearance.",
      benefits: ["Natural Granite Pillar Support", "Zero Maintenance Requirement", "Distinctive Natural Look"],
      applications: ["Farmhouses & Resorts", "Agricultural Properties", "Landscaped Areas", "Selected Commercial Layouts"],
    },
  ];

  const propertyTypes = [
    {
      title: "Residential Fencing",
      icon: "fa-house-lock",
      desc: "Residential fencing helps establish a secure and clearly defined boundary around houses, villas, gardens, and residential plots.",
      subText: "Our Fencing Contractors in Karur can recommend fencing based on your property's security, privacy, appearance, and budget requirements.",
      tags: ["Houses", "Villas", "Gardens", "Residential Plots"],
    },
    {
      title: "Agricultural & Farm Fencing",
      icon: "fa-wheat-awn",
      desc: "Agricultural properties often require fencing around large areas of land. Chain link, barbed wire, RCC cement post, and other fencing systems can be selected according to the property's requirements.",
      subText: "Our Fencing Contractors in Karur provide fencing solutions for farms, plantations, nurseries, agricultural land, and other rural properties.",
      tags: ["Farms", "Plantations", "Nurseries", "Agricultural Land", "Rural Properties"],
    },
    {
      title: "Industrial Fencing",
      icon: "fa-industry",
      desc: "Factories, warehouses, manufacturing units, and industrial plots require reliable perimeter protection. Metal fencing, chain link fencing, concertina coil fencing, and other suitable solutions can be considered based on the site's requirements.",
      subText: "Our Fencing Contractors in Karur can help businesses plan fencing around industrial properties with suitable materials and supporting structures.",
      tags: ["Factories", "Warehouses", "Manufacturing Units", "Industrial Plots"],
    },
    {
      title: "Commercial Fencing",
      icon: "fa-building",
      desc: "Commercial properties, offices, institutions, storage areas, and business premises can benefit from a professionally installed boundary system.",
      subText: "We provide fencing solutions that balance security, functionality, durability, and appearance.",
      tags: ["Offices", "Institutions", "Storage Areas", "Business Premises"],
    },
    {
      title: "Open Plot & Layout Fencing",
      icon: "fa-map-location-dot",
      desc: "An unfenced open plot may be vulnerable to unauthorized access and unclear boundary identification. Installing a suitable fencing system helps establish the property's perimeter.",
      subText: "Our Fencing Contractors in Karur provide fencing solutions for open plots, layouts, vacant land, and developing properties.",
      tags: ["Open Plots", "Layouts", "Vacant Land", "Developing Properties"],
    },
  ];

  const contractorChecklist = [
    "Quality fencing materials",
    "Professional installation",
    "Experience with different property types",
    "Strong supporting posts",
    "Proper boundary alignment",
    "Suitable fencing height",
    "Appropriate security features",
    "Transparent project estimation",
    "Reliable customer support",
  ];

  const priceFactors = [
    "Type of fencing material",
    "Total fencing length",
    "Fencing height",
    "Type of supporting posts",
    "Quality and specifications of materials",
    "Ground conditions",
    "Site accessibility",
    "Labour and installation requirements",
    "Additional security requirements",
  ];

  const karurAreas = [
    "Karur Town",
    "Kulithalai",
    "Aravakurichi",
    "Velayuthampalayam",
    "Pugalur",
    "K.Paramathi",
    "Krishnarayapuram",
    "Thanthonimalai",
    "Pasupathipalayam",
    "Gandhigramam",
    "Inam Karur",
    "Sanapiratti",
    "Vengamedu",
    "Puliyur",
    "Uppidamangalam",
  ];

  const faqs = [
    {
      question: "Who are the best fencing contractors in Karur?",
      answer: "The best fencing contractors in Karur should have experience with different fencing materials, property types, installation requirements, and project conditions. JFencing provides multiple fencing solutions for residential, agricultural, commercial, and industrial properties.",
    },
    {
      question: "What types of fencing do you provide in Karur?",
      answer: "We provide chain link fencing, barbed wire fencing, concertina coil fencing, PVC chain link fencing, RCC cement post fencing, metal fencing, and rock stone fencing.",
    },
    {
      question: "What factors affect the fencing contractors in Karur price list?",
      answer: "The fencing contractors in Karur price list can depend on the fencing type, boundary length, height, post type, material quality, site conditions, labour, and installation requirements.",
    },
    {
      question: "Are there cheap fencing contractors in Karur?",
      answer: "If you are searching for cheap fencing contractors in Karur, it is important to compare overall value rather than choosing a fencing system based only on the lowest initial price. JFencing can help identify practical options based on your requirements and budget.",
    },
    {
      question: "Do you provide metal fencing in Karur?",
      answer: "Yes. Our solutions include metal fencing for suitable residential, commercial, industrial, and other property applications. Metal fencing contractors in Karur can recommend a suitable configuration based on the property's security requirements.",
    },
    {
      question: "How can I contact fencing contractors in Karur?",
      answer: "For fencing enquiries and project requirements, you can contact JFencing at 97904 18440. Our Fencing Contractors in Karur can discuss your requirements and help identify a suitable fencing solution.",
    },
    {
      question: "Do you provide fencing for agricultural land?",
      answer: "Yes. Our Fencing Contractors in Karur provide fencing solutions for agricultural land, farms, plantations, nurseries, and other large outdoor properties.",
    },
    {
      question: "Do you install fencing for open plots?",
      answer: "Yes. We provide fencing solutions for open plots, layouts, vacant land, and developing properties to help establish clear and secure boundaries.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Karur`,
          description: karurData.description,
          url: `${siteConfig.domain}/locations/karur`,
          telephone: karurData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: karurData.address,
            addressLocality: "Karur",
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
                Karur Textile & Agro Industrial Hub
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Karur</span>
              </h1>

              <p className="text-gray-200 text-sm sm:text-base font-bold tracking-wide">
                Reliable Fencing Solutions for Residential, Agricultural, Commercial & Industrial Properties
              </p>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Looking for reliable Fencing Contractors in Karur for your property? JFencing provides professionally planned and installed fencing solutions for residential properties, agricultural land, commercial spaces, industrial premises, open plots, layouts, farms, and other properties across Karur.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Karur" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${karurData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Karur Team: {karurData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={karurData.heroImage}
                  alt="Fencing Contractors in Karur"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Karur District
                  </span>
                  <span className="text-xs font-extrabold text-brand-orange bg-white px-3 py-1.5 rounded-lg shadow-md">
                    100% Guaranteed Setup
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW & INTRODUCTION */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN REGIONAL EXPERTISE
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Reliable Fencing Solutions for Residential, Agricultural, Commercial & Industrial Properties in Karur
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Looking for reliable Fencing Contractors in Karur for your property? JFencing provides professionally planned and installed fencing solutions for residential properties, agricultural land, commercial spaces, industrial premises, open plots, layouts, farms, and other properties across Karur.
            </p>
            <p>
              Our Fencing Contractors in Karur provide practical fencing solutions based on your property&apos;s size, location, security requirements, terrain, and budget. We offer different fencing options, including chain link fencing, barbed wire fencing, concertina coil fencing, PVC chain link fencing, RCC cement post fencing, metal fencing, and rock stone fencing.
            </p>
            <p>
              If you are searching for top fencing contractors in Karur, it is important to choose a fencing service provider that understands different property requirements and uses suitable materials and installation methods.
            </p>
          </div>
        </div>
      </section>

      {/* 3. COMPLETE FENCING SERVICES IN KARUR */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            OUR CORE KARUR SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Services in <span className="text-brand-orange">Karur</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Our Fencing Contractors in Karur provide a wide range of fencing solutions designed to establish secure and durable property boundaries.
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
                        Applications & Key Highlights:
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
                      <span>Get Karur Site Quote</span>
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
                      <span>Karur Unit</span>
                      <span className="text-brand-orange">Turnkey Installation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FENCING SOLUTIONS FOR DIFFERENT PROPERTIES IN KARUR */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROPERTY-TAILORED SOLUTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Solutions for Different Properties in Karur
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            We provide practical fencing solutions tailored specifically to the requirements, security demands, and budget of your property.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {propertyTypes.map((prop, idx) => (
            <div
              key={idx}
              className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl">
                  <i className={`fas ${prop.icon}`} />
                </div>
                <h3 className="text-xl font-black text-brand-dark">{prop.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  {prop.desc}
                </p>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {prop.subText}
                </p>
              </div>

              <div className="pt-2 border-t border-gray-100">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-dark block mb-2">
                  Suitable For:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {prop.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="bg-brand-light text-brand-dark border border-gray-200 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <i className="fas fa-check text-brand-orange text-[9px]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. HOW TO CHOOSE & PRICE LIST FACTORS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: How to Choose Fencing Contractors in Karur */}
          <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <div className="space-y-2">
              <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
                CONTRACTOR EVALUATION
              </div>
              <h3 className="text-2xl font-black text-brand-dark">
                How to Choose Fencing Contractors in Karur
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              When comparing the best fencing contractors in Karur, property owners should consider more than just the initial project cost. Look for contractors who understand different property requirements and use suitable materials and installation methods.
            </p>

            <div className="space-y-3 pt-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-dark block">
                Look for:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {contractorChecklist.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 font-medium">
                    <i className="fas fa-circle-check text-brand-orange text-sm shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#fafaf7] rounded-2xl border border-gray-200 text-xs font-bold text-gray-700">
              At JFencing, our Fencing Contractors in Karur focus on selecting suitable fencing systems based on the property&apos;s requirements rather than using the same solution for every project.
            </div>
          </div>

          {/* Card 2: Fencing Contractors in Karur Price List */}
          <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <div className="space-y-2">
              <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
                PRICE ESTIMATION
              </div>
              <h3 className="text-2xl font-black text-brand-dark">
                Fencing Contractors in Karur Price List
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              The fencing contractors in Karur price list can vary depending on the type of fencing, total boundary length, height, material specifications, supporting posts, site conditions, labour requirements, and installation complexity. There is no single fixed price applicable to every property. A fencing project should be evaluated based on its specific requirements before providing an accurate estimate.
            </p>

            <div className="space-y-3 pt-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-dark block">
                Factors affecting the price list include:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {priceFactors.map((factor, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 font-medium">
                    <i className="fas fa-circle-check text-brand-orange text-sm shrink-0" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#fafaf7] rounded-2xl border border-gray-200 text-xs font-bold text-gray-700">
              If you are looking for affordable solutions, our team can help you compare suitable fencing options based on your requirements and budget.
            </div>
          </div>
        </div>
      </section>

      {/* 6. AFFORDABLE FENCING & WHY CHOOSE PROFESSIONAL */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Affordable Fencing Solutions in Karur */}
          <div className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl">
              <i className="fas fa-tags text-brand-orange" />
            </div>
            <h3 className="text-xl font-black text-brand-dark">
              Affordable Fencing Solutions in Karur
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Searching for cheap fencing contractors in Karur does not necessarily mean choosing the lowest-cost material available. A suitable fencing solution should provide a balance between initial investment, durability, maintenance, and security.
            </p>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              JFencing helps property owners identify practical fencing options based on the size and purpose of their property. Depending on the application, chain link fencing, barbed wire fencing, RCC cement post fencing, or other options may provide a cost-effective solution.
            </p>
            <div className="p-3.5 bg-brand-light rounded-2xl border border-gray-200 text-xs font-bold text-brand-dark">
              Our Fencing Contractors in Karur focus on providing value-oriented fencing solutions without compromising essential installation quality.
            </div>
          </div>

          {/* Why Choose Professional Fencing Contractors in Karur */}
          <div className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl">
              <i className="fas fa-award text-brand-orange" />
            </div>
            <h3 className="text-xl font-black text-brand-dark">
              Why Choose Professional Fencing Contractors in Karur?
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              A professionally planned fence can provide more than just a visible property boundary. Correct material selection, post placement, alignment, and installation can contribute to the overall stability and performance of the fencing system.
            </p>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Choosing experienced Fencing Contractors in Karur can help property owners avoid common installation issues and select a fencing solution appropriate for their specific application.
            </p>
            <div className="p-3.5 bg-brand-light rounded-2xl border border-gray-200 text-xs font-bold text-brand-dark">
              Whether you need fencing for agricultural land, a residential property, an industrial facility, commercial premises, or an open plot, JFencing can help you plan a suitable fencing solution.
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE JFENCING SECTION */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN ADVANTAGES
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing?
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Choosing the right fencing contractor directly impacts the durability and performance of your property boundary.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseItems.slice(0, 6).map((item, idx) => (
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
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. AREAS WE SERVE IN KARUR */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            LOCAL DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Karur
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing provides fencing solutions across Karur Town, industrial zones, agricultural belts, and surrounding areas:
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {karurAreas.map((area, idx) => (
            <div
              key={idx}
              className="bg-white p-3.5 rounded-2xl border border-gray-200 shadow-xs hover:border-brand-orange hover:shadow-md transition-all flex items-center gap-2.5 group"
            >
              <div className="w-7 h-7 rounded-xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xs group-hover:bg-brand-orange group-hover:text-white transition-colors shrink-0">
                <i className="fas fa-location-dot" />
              </div>
              <span className="text-xs font-extrabold text-brand-dark group-hover:text-brand-orange transition-colors">
                {area}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-[#fafaf7] border border-gray-200 rounded-2xl p-4 text-center text-xs font-bold text-gray-700">
          <i className="fas fa-map-pin text-brand-orange mr-2" />
          If your location is not listed, contact our team to check the availability of fencing services in your area.
        </div>
      </section>

      {/* RECENT COMPLETED PROJECTS SHOWCASE */}
      <Projects />

      {/* 9. CONTACT & FINAL CALL TO ACTION */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-brand-dark text-white p-8 sm:p-12 lg:p-16 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                GET PROFESSIONAL FENCING FOR YOUR PROPERTY
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Contact Fencing Contractors in <span className="text-brand-orange">Karur</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                If you are searching for Fencing Contractors in Karur, top fencing contractors in Karur, best fencing contractors in Karur, or metal fencing contractors in Karur, JFencing provides a range of fencing solutions for different property requirements.
              </p>

              <p className="text-gray-300 text-sm leading-relaxed font-medium max-w-xl">
                For fencing enquiries, project requirements, and quotations, contact JFencing today at <strong className="text-white">97904 18440</strong>. Call 97904 18440 to discuss your property requirements and get information about suitable fencing options.
              </p>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href={`tel:${karurData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Karur Team: {karurData.contactPhone}</span>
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

            {/* Right Contact Card */}
            <div className="lg:col-span-5 bg-white text-brand-dark p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-2xl space-y-6">
              <div className="space-y-2 border-b border-gray-100 pb-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-brand-orange tracking-wider">Instant Assistance</span>
                  <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Engineers Ready
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-brand-dark">Direct Consultation</h3>
                <p className="text-xs text-gray-500 font-medium">Contact JFencing today to discuss your fencing requirements and get a suitable fencing solution for your property in Karur.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Direct Contact Hotline</span>
                    <a href={`tel:${karurData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {karurData.contactPhone}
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
                      href={`https://wa.me/${karurData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Karur,%20I%20need%20a%20fencing%20quotation`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-black text-emerald-800 hover:underline"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1 text-center">
                  <span className="text-xs font-bold text-brand-dark block">Karur Service Hub</span>
                  <p className="text-[11px] text-gray-500 leading-tight">Serving Karur Town, Kulithalai, Aravakurichi, Velayuthampalayam & all nearby regions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            COMMON QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            Find answers to common questions about fencing services, options, costs, and applications in Karur.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:border-brand-orange/40 transition-colors space-y-2"
            >
              <h3 className="text-base font-extrabold text-brand-dark flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                  Q
                </span>
                <span>{faq.question}</span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium pl-9">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
