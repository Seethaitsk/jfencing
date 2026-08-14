import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const krishnagiriData = locationsData.find((l) => l.slug === "krishnagiri") || {
  name: "Krishnagiri",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Krishnagiri District, Tamil Nadu",
  description: "JFencing provides professionally planned and installed fencing solutions for residential properties, agricultural land, farms, commercial spaces, industrial premises, open plots, layouts, and other properties across Krishnagiri.",
  heroImage: "/images/locations/krishnagiri/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Krishnagiri - Chain Link, Barbed Wire & Concertina Coil",
  description: "Reliable fencing solutions for residential, agricultural, commercial & industrial properties across Krishnagiri, Hosur, Denkanikottai, Bargur, Uthangarai, Pochampalli & surrounding areas.",
  path: "/locations/krishnagiri",
  image: krishnagiriData?.heroImage || "/images/locations/krishnagiri/bn1.jpg",
});

export default function KrishnagiriLocationPage() {
  const whyChooseItems = [
    {
      title: "Multiple Fencing Options",
      desc: "We provide chain link, barbed wire, concertina coil, PVC chain link, RCC cement post, metal, and rock stone fencing solutions.",
      icon: "fa-border-all",
    },
    {
      title: "Professional Installation",
      desc: "Our installation process focuses on proper post positioning, alignment, fixing, tensioning, and structural stability.",
      icon: "fa-user-gear",
    },
    {
      title: "Property-Specific Planning",
      desc: "We consider the property's application, dimensions, terrain, security requirements, and budget before recommending a suitable fencing system.",
      icon: "fa-compass-drafting",
    },
    {
      title: "Quality Materials",
      desc: "We use suitable fencing materials and supporting components to provide reliable performance for outdoor applications.",
      icon: "fa-shield-halved",
    },
    {
      title: "Solutions for Different Properties",
      desc: "Our fencing solutions are suitable for residential, agricultural, commercial, industrial, open plot, farm, and layout properties.",
      icon: "fa-layer-group",
    },
    {
      title: "Transparent & Value-Driven Cost",
      desc: "Detailed project assessments ensuring long-term durability and structural value without hidden charges.",
      icon: "fa-calculator",
    },
    {
      title: "Free Site Assessment & Survey",
      desc: "Doorstep perimeter measurement, terrain analysis, and expert technical advice from experienced engineers.",
      icon: "fa-clipboard-check",
    },
    {
      title: "Wide Regional Coverage",
      desc: "Serving Krishnagiri, Hosur, Denkanikottai, Bargur, Uthangarai, Pochampalli, Kaveripattinam, and surrounding areas.",
      icon: "fa-map-location-dot",
    },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Krishnagiri",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain link fencing is a versatile option for homes, agricultural land, open plots, gardens, commercial properties, and industrial premises. Its mesh structure provides a secure boundary while maintaining visibility.",
      details: "Our Fencing Contractors in Krishnagiri can install chain link fencing according to the property's dimensions, terrain, height requirements, and intended application.",
      benefits: ["Maintains Visibility & Ventilation", "Economical & Versatile Mesh", "Custom Height & Post Configurations"],
      applications: ["Homes & Residential Plots", "Agricultural Land & Farms", "Open Plots & Gardens", "Commercial & Industrial Premises"],
    },
    {
      title: "Barbed Wire Fencing in Krishnagiri",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed wire fencing is a practical choice for farms, plantations, agricultural land, vacant plots, and large properties. It provides an economical perimeter barrier for extensive boundary areas.",
      details: "JFencing provides professionally installed barbed wire fencing with suitable supporting posts based on the property's requirements.",
      benefits: ["High Cost Efficiency", "Effective Boundary Deterrent", "Ideal for Large Landholdings"],
      applications: ["Farms & Plantations", "Agricultural Land", "Vacant Plots", "Extensive Property Boundaries"],
    },
    {
      title: "Concertina Coil Fencing in Krishnagiri",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Concertina coil fencing is suitable for properties requiring enhanced perimeter security. It can be installed around industrial premises, warehouses, restricted areas, commercial properties, and other locations where additional protection is required.",
      details: "Our Fencing Contractors in Krishnagiri can recommend suitable concertina coil fencing based on the site's security requirements.",
      benefits: ["Maximum Anti-Intrusion Security", "Helical Razor Steel Barrier", "High Deterrence Factor"],
      applications: ["Industrial Premises", "Warehouses & Logistics Yards", "Restricted Security Zones", "Commercial Compounds"],
    },
    {
      title: "PVC Chain Link Fencing in Krishnagiri",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/bn2.png",
      description: "PVC chain link fencing combines a strong mesh structure with a protective PVC coating. It provides a neat appearance and can be used for residential properties, gardens, institutional areas, commercial spaces, and other applications.",
      details: "The weather-resistant polymer coating protects against corrosion while offering a sleek visual finish.",
      benefits: ["Weatherproof Polymer Coating", "Neat & Modern Appearance", "Corrosion Resistance"],
      applications: ["Residential Properties", "Gardens & Parks", "Institutional Campuses", "Commercial Spaces"],
    },
    {
      title: "RCC Cement Post Fencing in Krishnagiri",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/services/ss.png",
      description: "RCC cement posts provide strong structural support for fencing systems. They are suitable for agricultural land, open plots, farms, industrial properties, and large boundary areas.",
      details: "Our Fencing Contractors in Krishnagiri can install RCC cement posts with suitable fencing materials to create a stable and long-lasting boundary structure.",
      benefits: ["Pre-Stressed Reinforced Concrete", "Heavy Structural Stability", "Durable Outdoor Lifespan"],
      applications: ["Agricultural Land", "Open Plots & Layouts", "Farms & Plantations", "Industrial Boundaries"],
    },
    {
      title: "Metal Fencing in Krishnagiri",
      icon: "fa-shield-halved",
      slug: "industrial-fencing",
      image: "/images/services/commercial_fence.png",
      description: "Metal fencing provides a strong and structured boundary for properties that require additional durability and security. It can be considered for industrial, commercial, residential, and selected agricultural applications.",
      details: "JFencing can recommend a suitable metal fencing solution according to the property's purpose and security requirements.",
      benefits: ["Robust Structural Frame", "Enhanced Security & Elegance", "Custom Manufacturing Specs"],
      applications: ["Industrial Plants", "Commercial Complexes", "Residential Compounds", "Agricultural Facilities"],
    },
    {
      title: "Rock Stone Fencing in Krishnagiri",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/services/ab.png",
      description: "Rock stone fencing provides a natural and distinctive boundary appearance while establishing a physical property perimeter. It can be suitable for farmhouses, resorts, agricultural properties, landscaped areas, and selected residential or commercial properties.",
      details: "Combines rustic aesthetic appeal with high structural mass and zero maintenance demands.",
      benefits: ["Natural Granite Aesthetics", "Zero Maintenance Need", "Long-Lasting Physical Perimeter"],
      applications: ["Farmhouses & Resorts", "Agricultural Properties", "Landscaped Areas", "Selected Commercial Layouts"],
    },
  ];

  const propertyTypes = [
    {
      title: "Residential Fencing",
      icon: "fa-house-lock",
      desc: "Protect and define the boundaries of houses, villas, gardens, residential plots, and other private properties with fencing designed around your security and appearance requirements.",
      subText: "Our Fencing Contractors in Krishnagiri can help select a fencing option that suits the property's layout and budget.",
      tags: ["Individual Houses", "Villas", "Gardens", "Residential Plots", "Private Estates"],
    },
    {
      title: "Agricultural & Farm Fencing",
      icon: "fa-wheat-awn",
      desc: "Krishnagiri has extensive agricultural and horticultural areas where effective boundary protection can be important. Our fencing solutions can be used for farms, plantations, orchards, nurseries, and agricultural land.",
      subText: "Economical and sturdy perimeter protection to guard crops and land against encroachment.",
      tags: ["Farms", "Plantations", "Fruit Orchards", "Plant Nurseries", "Agricultural Lands"],
    },
    {
      title: "Industrial Fencing",
      icon: "fa-industry",
      desc: "Factories, warehouses, manufacturing units, and industrial plots require dependable perimeter protection. Chain link, metal, concertina coil, and other suitable fencing systems can be selected according to the site's requirements.",
      subText: "Our Fencing Contractors in Krishnagiri provide fencing solutions designed for different industrial applications.",
      tags: ["Factories", "Warehouses", "Manufacturing Units", "Industrial Plots", "Storage Yards"],
    },
    {
      title: "Commercial Fencing",
      icon: "fa-building",
      desc: "Commercial buildings, institutions, storage facilities, business premises, and other properties can benefit from professionally installed fencing that provides a secure and clearly defined boundary.",
      subText: "Professional perimeter solutions balancing site security, access management, and aesthetic appeal.",
      tags: ["Commercial Buildings", "Institutions", "Storage Facilities", "Business Premises"],
    },
    {
      title: "Open Plot & Layout Fencing",
      icon: "fa-map-location-dot",
      desc: "Fencing an open plot or layout helps establish property boundaries and can restrict unauthorized access. We provide suitable fencing solutions based on plot size, terrain, boundary length, and security requirements.",
      subText: "Establishes clear legal boundaries and protects vacant plots from unauthorized intrusion.",
      tags: ["Open Plots", "Real Estate Layouts", "Vacant Land", "Developing Properties"],
    },
  ];

  const priceFactors = [
    "Type of fencing selected",
    "Total boundary length",
    "Required fencing height",
    "Type of supporting posts",
    "Material quality & wire gauge",
    "Ground and site conditions",
    "Labour and installation requirements",
    "Additional security requirements",
  ];

  const krishnagiriAreas = [
    "Krishnagiri Town",
    "Hosur",
    "Denkanikottai",
    "Bargur",
    "Uthangarai",
    "Pochampalli",
    "Kaveripattinam",
    "Kelamangalam",
    "Shoolagiri",
    "Veppanapalli",
    "Anchetty",
    "Mathur",
    "Rayakottai",
    "Kundarapalli",
    "Berigai",
  ];

  const faqs = [
    {
      question: "Who are the best fencing contractors in Krishnagiri?",
      answer: "The right fencing contractor should offer suitable materials, professional installation, multiple fencing options, and solutions based on the property's requirements. JFencing provides fencing services for residential, agricultural, commercial, industrial, and open-land properties.",
    },
    {
      question: "What types of fencing are available in Krishnagiri?",
      answer: "Common options include chain link fencing, barbed wire fencing, concertina coil fencing, PVC chain link fencing, RCC cement post fencing, metal fencing, and rock stone fencing.",
    },
    {
      question: "Which fencing is suitable for agricultural land?",
      answer: "Chain link, barbed wire, and RCC cement post fencing can be suitable for agricultural properties. The right option depends on the land size, terrain, security requirements, and intended use.",
    },
    {
      question: "Do you provide fencing for open plots?",
      answer: "Yes. JFencing provides fencing solutions for open plots, layouts, vacant land, and developing properties to establish clear and secure boundaries.",
    },
    {
      question: "How much does fencing cost in Krishnagiri?",
      answer: "Fencing costs depend on factors such as material type, boundary length, height, posts, site conditions, labour, and installation requirements. A project-specific assessment is recommended for an accurate estimate.",
    },
    {
      question: "Do you provide fencing for industrial properties?",
      answer: "Yes. Our fencing solutions can be used for factories, warehouses, manufacturing units, industrial plots, and other commercial or industrial properties based on their security requirements.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Krishnagiri`,
          description: krishnagiriData.description,
          url: `${siteConfig.domain}/locations/krishnagiri`,
          telephone: krishnagiriData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: krishnagiriData.address,
            addressLocality: "Krishnagiri",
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
                Krishnagiri Industrial & Agro District
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Krishnagiri</span>
              </h1>

              <p className="text-gray-200 text-sm sm:text-base font-bold tracking-wide">
                Reliable Fencing Solutions for Residential, Agricultural, Commercial & Industrial Properties
              </p>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Looking for reliable Fencing Contractors in Krishnagiri for your property? JFencing provides professionally planned and installed fencing solutions for residential properties, agricultural land, farms, commercial spaces, industrial premises, open plots, layouts, and other properties across Krishnagiri.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Krishnagiri" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${krishnagiriData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Krishnagiri Team: {krishnagiriData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={krishnagiriData.heroImage}
                  alt="Fencing Contractors in Krishnagiri"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Krishnagiri District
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

      {/* 2. OVERVIEW & DISTRICT BACKGROUND */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN REGIONAL EXPERTISE
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Reliable Fencing Solutions for Residential, Agricultural, Commercial & Industrial Properties in Krishnagiri
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Looking for reliable Fencing Contractors in Krishnagiri for your property? JFencing provides professionally planned and installed fencing solutions for residential properties, agricultural land, farms, commercial spaces, industrial premises, open plots, layouts, and other properties across Krishnagiri.
            </p>
            <p>
              Our Fencing Contractors in Krishnagiri offer practical fencing solutions based on your property type, boundary size, security requirements, site conditions, and budget. From chain link and barbed wire fencing to concertina coil, PVC chain link, RCC cement post, metal fencing, and rock stone fencing, we provide options for different applications.
            </p>
            <p>
              If you are comparing the top fencing contractors in Krishnagiri, it is important to consider material quality, installation standards, durability, project requirements, and the suitability of the fencing system for your property.
            </p>
          </div>
        </div>
      </section>

      {/* 3. COMPLETE FENCING SERVICES IN KRISHNAGIRI */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            OUR CORE KRISHNAGIRI SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Services in <span className="text-brand-orange">Krishnagiri</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Our Fencing Contractors in Krishnagiri provide a wide range of fencing solutions designed to create secure, durable, and clearly defined property boundaries.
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
                      <span>Get Krishnagiri Site Quote</span>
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
                      <span>Krishnagiri Unit</span>
                      <span className="text-brand-orange">Turnkey Installation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FENCING SOLUTIONS FOR DIFFERENT PROPERTIES IN KRISHNAGIRI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROPERTY-TAILORED SOLUTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Solutions for Different Properties in Krishnagiri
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

      {/* 5. WHY CHOOSE JFENCING IN KRISHNAGIRI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN ADVANTAGES
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing?
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Choosing the right fencing contractor can have a direct impact on the durability and performance of your property boundary. JFencing focuses on providing practical solutions based on each property&apos;s requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseItems.slice(0, 8).map((item, idx) => (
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

      {/* 6. PRICE CONSIDERATIONS SECTION */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
              COST EVALUATION
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-dark">
              Fencing Contractors in Krishnagiri Price Considerations
            </h2>
          </div>

          <div className="space-y-4 text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
            <p>
              The cost of fencing can vary depending on the selected material, boundary length, fencing height, supporting posts, site conditions, labour, and installation requirements.
            </p>
            <p>
              There is no fixed price applicable to every project. A property-specific assessment helps determine the appropriate fencing system and overall project requirements.
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-dark block">
              Factors that can influence fencing costs include:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {priceFactors.map((factor, idx) => (
                <div key={idx} className="p-3.5 bg-brand-light rounded-2xl border border-gray-200 flex items-start gap-2.5">
                  <i className="fas fa-circle-check text-brand-orange text-sm shrink-0 mt-0.5" />
                  <span className="text-xs font-bold text-gray-800">{factor}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-[#fafaf7] rounded-2xl border border-gray-200 text-xs sm:text-sm font-bold text-gray-700">
            <i className="fas fa-circle-info text-brand-orange mr-2" />
            If you are comparing Fencing Contractors in Krishnagiri, consider the overall value, material quality, installation standards, and durability rather than choosing a contractor based only on the lowest price.
          </div>
        </div>
      </section>

      {/* 7. AREAS WE SERVE IN KRISHNAGIRI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            LOCAL DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Krishnagiri
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing provides fencing solutions across Krishnagiri and surrounding areas. Our Fencing Contractors in Krishnagiri serve residential, agricultural, commercial, industrial, and open-land properties in areas including:
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {krishnagiriAreas.map((area, idx) => (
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

      {/* 8. GET PROFESSIONAL FENCING & CALL TO ACTION */}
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
                Contact Fencing Contractors in <span className="text-brand-orange">Krishnagiri</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Whether you need fencing for agricultural land, a residential plot, industrial premises, commercial property, farmhouse, or open land, JFencing provides practical fencing solutions based on your requirements.
              </p>

              <p className="text-gray-300 text-sm leading-relaxed font-medium max-w-xl">
                If you are searching for Fencing Contractors in Krishnagiri, our team can help you identify a suitable fencing system based on your property&apos;s purpose, boundary size, security needs, and budget.
              </p>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href={`tel:${krishnagiriData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Krishnagiri Team: {krishnagiriData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Contact JFencing today to discuss your fencing requirements and get a suitable fencing solution for your property in Krishnagiri.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Direct Hotline</span>
                    <a href={`tel:${krishnagiriData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {krishnagiriData.contactPhone}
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
                      href={`https://wa.me/${krishnagiriData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Krishnagiri,%20I%20need%20a%20fencing%20quotation`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-black text-emerald-800 hover:underline"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1 text-center">
                  <span className="text-xs font-bold text-brand-dark block">Krishnagiri Service Hub</span>
                  <p className="text-[11px] text-gray-500 leading-tight">Serving Krishnagiri, Hosur, Denkanikottai, Bargur, Uthangarai & all nearby areas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            COMMON QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            Find answers to common questions about fencing services, options, costs, and applications in Krishnagiri.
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
