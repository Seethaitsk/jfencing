import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const pondicherryData = locationsData.find((l) => l.slug === "pondicherry") || {
  slug: "pondicherry",
  name: "Pondicherry",
  state: "Puducherry (UT)",
  tagline: "Professional Fencing Solutions for Residential, Agricultural, Commercial & Industrial Properties in Pondicherry",
  heroImage: "/images/locations/pondicherry/bn1.jpg",
  description: "Jayam Fencing provides professionally planned and installed fencing solutions for properties across Pondicherry. As experienced Fencing Contractors in Pondicherry, we understand that fencing should be selected according to the property's purpose, boundary size, terrain, security requirements, appearance, and budget.",
  contactPhone: "+91 9790418440",
  address: "Jayam Fencing Regional Service Center, Puducherry, Union Territory",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Pondicherry - Chain Link, Barbed Wire & Concertina Coil",
  description: "Jayam Fencing provides professionally planned & installed fencing solutions across Pondicherry, Lawspet, White Town, Muthialpet, Villianur, Oulgaret, Bahour & surrounding areas. Call 97904 18440.",
  path: "/locations/pondicherry",
  image: pondicherryData.heroImage || "/images/locations/pondicherry/bn1.jpg",
});

export default function PondicherryLocationPage() {
  const whyChooseItems = [
    {
      title: "Multiple Fencing Options",
      desc: "Jayam Fencing provides chain link, barbed wire, PVC chain link, RCC cement post, concertina coil, metal, and rock stone fencing solutions.",
      icon: "fa-border-all",
    },
    {
      title: "Property-Specific Recommendations",
      desc: "Our Fencing Contractors in Pondicherry consider property type, boundary dimensions, terrain, security requirements, and budget before recommending a suitable system.",
      icon: "fa-clipboard-check",
    },
    {
      title: "Quality Materials",
      desc: "Suitable fencing materials and supporting components are selected according to the application's specific outdoor environmental requirements.",
      icon: "fa-shield-halved",
    },
    {
      title: "Professional Installation",
      desc: "Proper post positioning, alignment, fixing, and tensioning are important for creating a stable and reliable fencing structure.",
      icon: "fa-user-gear",
    },
    {
      title: "Residential to Industrial Projects",
      desc: "Jayam Fencing provides solutions for homes, farms, agricultural properties, commercial spaces, industrial facilities, open plots, layouts, and other land areas.",
      icon: "fa-building-shield",
    },
    {
      title: "Practical & Durable Solutions",
      desc: "We focus on selecting suitable materials and installation methods to provide fencing designed for reliable long-term outdoor use.",
      icon: "fa-award",
    },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing Services in Pondicherry",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain link fencing is a versatile option for creating a clearly defined boundary while maintaining visibility.",
      details: "It is suitable for residential properties, agricultural land, gardens, open plots, commercial spaces, schools, institutions, and industrial premises. The mesh size, fence height, post spacing, and installation method can be selected according to the application.",
      benefits: ["High Visibility & Airflow", "Versatile Application Range", "Custom Height & Mesh Sizes"],
      applications: ["Residential Plots & Gardens", "Agricultural & Open Land", "Commercial & Institutional Premises", "Industrial Perimeters"],
    },
    {
      title: "Barbed Wire Fencing Services in Pondicherry",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed wire fencing provides a practical solution for properties with large boundaries.",
      details: "It is commonly suitable for agricultural fields, farms, plantations, vacant land, and open plots. For large properties, Fencing Contractors in Pondicherry can plan the positioning of posts, corners, gates, and wire runs to create a consistent perimeter.",
      benefits: ["Economical Perimeter Defense", "Ideal for Large Boundaries", "Effective Anti-Trespassing Lines"],
      applications: ["Agricultural Fields & Farms", "Plantations & Orchards", "Vacant Land & Open Plots", "Extensive Land Boundaries"],
    },
    {
      title: "RCC Cement Post Fencing Services in Pondicherry",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "RCC cement posts provide strong support for fencing systems and can be used for agricultural land, farms, industrial properties, open plots, and large boundary areas.",
      details: "Proper post positioning and spacing are important for maintaining the alignment and stability of the completed fence.",
      benefits: ["Pre-Stressed Heavy Concrete", "Structural Stability & Alignment", "Long Structural Lifespan"],
      applications: ["Agricultural Land Supports", "Industrial Boundary Lines", "Open Plot Perimeter Posts", "High-Tension Wire Support"],
    },
    {
      title: "PVC Chain Link Fencing Services in Pondicherry",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "PVC chain link fencing combines mesh construction with a protective coating and can provide a neat appearance for selected applications.",
      details: "It can be considered for residential properties, gardens, institutional premises, recreational areas, commercial spaces, and other outdoor locations.",
      benefits: ["Polymer Coating Protection", "Neat Aesthetic Appearance", "Resistant to Coastal Weather"],
      applications: ["Residential Properties & Villas", "Gardens & Institutional Premises", "Commercial & Recreational Areas", "Coastal Land Boundaries"],
    },
    {
      title: "Concertina Coil Fencing Services in Pondicherry",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Properties requiring enhanced perimeter protection can consider concertina coil fencing.",
      details: "It can be used around industrial facilities, warehouses, storage yards, restricted areas, and other security-sensitive locations. Our Fencing Contractors in Pondicherry can plan the installation according to the existing boundary and required security level.",
      benefits: ["High Security Anti-Climb Barrier", "Helical Razor Coil Protection", "Maximum Intrusion Deterrence"],
      applications: ["Industrial Facilities & Factories", "Warehouses & Storage Yards", "Restricted Premises", "High-Security Compounds"],
    },
    {
      title: "Metal Fencing Services in Pondicherry",
      icon: "fa-vector-square",
      slug: "metal-fencing",
      image: "/images/services/commercial_fence.png",
      description: "Metal fencing offers a structured and durable boundary solution for properties where strength and appearance are important.",
      details: "It can be considered for residential, commercial, industrial, institutional, and selected agricultural applications based on property requirements.",
      benefits: ["High Structural Strength", "Neat & Rigid Appearance", "Custom Height & Panel Layouts"],
      applications: ["Residential & Commercial Sites", "Industrial Premises", "Institutional Compounds", "Private Layouts"],
    },
    {
      title: "Rock Stone Fencing Services in Pondicherry",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Rock stone fencing creates a distinctive natural-looking boundary and can complement properties where landscaping and appearance are important.",
      details: "It can be suitable for farmhouses, resorts, agricultural properties, landscaped spaces, and selected residential and commercial developments across Pondicherry.",
      benefits: ["Natural Heavy-Duty Aesthetic", "Extreme Weather Durability", "Zero Maintenance Requirement"],
      applications: ["Farmhouses & Country Estates", "Resorts & Landscaped Areas", "Agricultural Boundaries", "Residential Developments"],
    },
  ];

  const propertyCategories = [
    {
      title: "Residential Fencing in Pondicherry",
      icon: "fa-house-lock",
      desc: "Residential fencing needs to provide an appropriate balance of security, privacy, appearance, and functionality.",
      scope: ["Independent houses", "Villas", "Residential plots", "Farmhouses", "Gardens", "Corner properties", "Residential layouts"],
      note: "Homeowners comparing Fencing Contractors in Pondicherry should consider the fencing material, installation quality, durability, maintenance requirements, and suitability for the property instead of comparing only the initial price.",
    },
    {
      title: "Agricultural & Farm Fencing",
      icon: "fa-wheat-awn",
      desc: "Agricultural properties often involve long boundaries, uneven ground, plantations, access roads, and multiple entry points. The fencing system therefore needs to be selected according to the land's specific conditions.",
      scope: ["Agricultural fields", "Farms", "Plantations", "Orchards", "Nurseries", "Farmhouses", "Livestock areas", "Vacant agricultural land"],
      note: "Barbed wire, chain link, RCC cement post, and other suitable fencing systems can be considered based on the property's requirements. For extensive agricultural boundaries, Fencing Contractors in Pondicherry can help plan the fencing layout to maintain consistent alignment across the site.",
    },
    {
      title: "Industrial & Commercial Fencing",
      icon: "fa-industry",
      desc: "Industrial and commercial properties often need a clearly controlled perimeter around operational and storage areas.",
      scope: ["Factories", "Warehouses", "Manufacturing units", "Storage yards", "Commercial buildings", "Construction sites", "Institutions", "Business premises"],
      note: "Chain link, metal fencing, concertina coil, and other systems can be selected according to the required level of perimeter protection. Fencing Contractors in Pondicherry can also plan fencing around access points, storage areas, loading zones, and restricted sections where required.",
    },
    {
      title: "Open Plot & Layout Fencing",
      icon: "fa-map-location-dot",
      desc: "Vacant properties and open plots can benefit from a clearly established physical boundary. Fencing can help identify property limits, discourage unauthorized access, and secure the land during periods when it is not occupied.",
      scope: ["Residential plots", "Vacant land", "Layouts", "Investment properties", "Construction sites", "Commercial plots", "Agricultural land"],
      note: "Our Fencing Contractors in Pondicherry can recommend an appropriate solution according to the plot dimensions, intended use, security requirements, and budget.",
    },
  ];

  const securityLevels = [
    {
      title: "Boundary Demarcation",
      desc: "For properties where the primary requirement is to establish visible boundaries, chain link or barbed wire fencing can provide practical options.",
      icon: "fa-map-pin",
    },
    {
      title: "Agricultural Protection",
      desc: "Farms and agricultural properties may require economical fencing capable of covering extensive boundary areas while keeping stray livestock out.",
      icon: "fa-wheat-field",
    },
    {
      title: "Residential Security",
      desc: "Residential properties may require a combination of boundary definition, privacy, appearance, and controlled access.",
      icon: "fa-shield-heart",
    },
    {
      title: "Enhanced Perimeter Protection",
      desc: "Industrial facilities, warehouses, storage yards, and restricted premises may require stronger fencing systems or additional barriers such as concertina coils.",
      icon: "fa-[#E52E2E]",
    },
  ];

  const decisionFactors = [
    { title: "Property Type", desc: "The requirements of a house, farm, factory, commercial property, and open plot can differ considerably.", icon: "fa-bullseye" },
    { title: "Boundary Length", desc: "The overall boundary length affects the quantity of fencing material, posts, labour, and installation requirements.", icon: "fa-ruler-combined" },
    { title: "Security Level", desc: "The required level of protection determines whether a basic boundary or enhanced security fencing is appropriate.", icon: "fa-shield-halved" },
    { title: "Site Conditions", desc: "Terrain, soil conditions, vegetation, existing structures, and accessibility can affect installation.", icon: "fa-mountain-sun" },
    { title: "Fence Height", desc: "The required height should be determined according to the application, security needs, and fencing type.", icon: "fa-arrows-up-down" },
    { title: "Supporting Structure", desc: "Posts and supporting components contribute significantly to the stability and durability of the completed fence.", icon: "fa-monument" },
  ];

  const priceFactorsList = [
    "Fencing material (Chain link, Barbed wire, PVC chain link, Concertina coil, Metal, Rock stone)",
    "Total boundary length in linear feet",
    "Fence height requirements",
    "Mesh gauge or wire thickness specifications",
    "Post type (RCC Cement, Metal, Rock Stone)",
    "Post spacing and foundation depth",
    "Ground conditions & soil characteristics",
    "Site accessibility for transport and crew",
    "Labour requirements & crew size",
    "Transportation & logistics to site",
    "Installation complexity & terrain leveling",
    "Additional security features (Concertina coils, razor wire brackets)",
  ];

  const pondicherryAreas = [
    "Puducherry",
    "Lawspet",
    "White Town",
    "Muthialpet",
    "Mudaliarpet",
    "Ariyankuppam",
    "Villianur",
    "Oulgaret",
    "Reddiarpalayam",
    "Thattanchavady",
    "Murungapakkam",
    "Thavalakuppam",
    "Bahour",
    "Nettapakkam",
    "Kirumampakkam",
    "Embalam",
    "Kalapet",
    "Kottakuppam",
  ];

  const pondicherryFaqs = [
    {
      question: "What types of fencing are available in Pondicherry?",
      answer: "Jayam Fencing provides chain link, barbed wire, PVC chain link, RCC cement post, concertina coil, metal, and rock stone fencing solutions for different property applications.",
    },
    {
      question: "Which fencing is suitable for agricultural land?",
      answer: "Barbed wire, chain link, and RCC cement post fencing can be considered for agricultural properties. The right option depends on land size, terrain, security requirements, intended use, and budget.",
    },
    {
      question: "Can you install fencing for residential properties?",
      answer: "Yes. Jayam Fencing provides fencing solutions for houses, villas, residential plots, farmhouses, gardens, and other residential properties.",
    },
    {
      question: "Do you provide industrial fencing?",
      answer: "Yes. Industrial properties can use chain link, metal fencing, concertina coil, and other suitable perimeter fencing systems depending on their security requirements.",
    },
    {
      question: "How much does fencing cost in Pondicherry?",
      answer: "The cost depends on the fencing material, boundary length, height, supporting posts, site conditions, labour, transportation, and installation requirements. A project-specific assessment provides a more accurate estimate.",
    },
    {
      question: "Can you fence vacant plots?",
      answer: "Yes. Our Fencing Contractors in Pondicherry provide fencing solutions for vacant plots, layouts, investment properties, agricultural land, and properties awaiting construction.",
    },
    {
      question: "How do I choose the right fencing contractor?",
      answer: "When comparing Fencing Contractors in Pondicherry, consider experience, material quality, installation standards, fencing options, supporting structures, project requirements, and overall value.",
    },
    {
      question: "How can I contact Jayam Fencing?",
      answer: "You can contact Jayam Fencing at 97904 18440 to discuss your property requirements and fencing project in Pondicherry.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `Jayam Fencing Contractors Pondicherry`,
          description: pondicherryData.description,
          url: `${siteConfig.domain}/locations/pondicherry`,
          telephone: pondicherryData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: pondicherryData.address,
            addressLocality: "Pondicherry",
            addressRegion: "Puducherry",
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
                Pondicherry & Surrounding Coastal & Urban Areas
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Pondicherry</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Professional Fencing Solutions for Residential, Agricultural, Commercial & Industrial Properties across Pondicherry, Lawspet, White Town, Muthialpet, Villianur, Oulgaret, Bahour & Surrounding Regions.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Pondicherry" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${pondicherryData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Pondicherry Team: 97904 18440</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={pondicherryData.heroImage}
                  alt="Fencing Contractors in Pondicherry"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Pondicherry Region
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

      {/* 2. OVERVIEW & INTRO */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROPERTY & BOUNDARY PROTECTION
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Professional Fencing Solutions for Residential, Agricultural, Commercial & Industrial Properties
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              A strong and properly planned boundary can help protect property, define land limits, manage access, and improve overall site security. Residential plots, agricultural land, farmhouses, commercial buildings, industrial facilities, and open layouts all have different fencing requirements.
            </p>
            <p>
              <strong className="text-gray-900">Jayam Fencing</strong> provides professionally planned and installed fencing solutions for properties across Pondicherry. As experienced <strong className="text-gray-900">Fencing Contractors in Pondicherry</strong>, we understand that fencing should be selected according to the property's purpose, boundary size, terrain, security requirements, appearance, and budget.
            </p>
            <p>
              From agricultural boundary fencing to residential and industrial perimeter protection, our Fencing Contractors in Pondicherry provide practical solutions using different fencing materials and supporting structures.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JAYAM FENCING */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN EXPERTISE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose Jayam Fencing?
          </h2>
          <p className="text-gray-600 text-sm">
            Property owners across Pondicherry trust Jayam Fencing for practical, durable, and expertly installed perimeter solutions.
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
          <i className="fas fa-shield-halved text-brand-orange mr-2 text-base" />
          A dependable fencing system starts with understanding the property and selecting materials that suit its actual requirements. Choose Jayam Fencing for high-durability boundary construction.
        </div>
      </section>

      {/* 4. COMPLETE FENCING SERVICES IN PONDICHERRY */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            OUR FENCING PORTFOLIO
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Complete Fencing Services in <span className="text-brand-orange">Pondicherry</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Every property requires a different approach to boundary protection. Fencing Contractors in Pondicherry can help determine the appropriate combination of fencing material, height, posts, and installation method based on the site.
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

                    {/* Key Highlights */}
                    <div className="pt-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-dark block mb-2">
                        Applications & Highlights:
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

                  {/* Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-gray-100">
                    <Link
                      href="/contact"
                      className="btn-pill btn-pill-orange text-xs sm:text-sm shadow-lg shadow-brand-orange/20"
                    >
                      <span>Get Pondicherry Site Quote</span>
                      <span className="btn-icon-wrapper">
                        <i className="fas fa-arrow-right text-xs" />
                      </span>
                    </Link>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-gray-600 hover:text-brand-orange transition-colors px-3 py-2"
                    >
                      <span>View Specifications</span>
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
                      <span>Pondicherry Service</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PROPERTY CATEGORIES */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            TAILORED SOLUTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Solutions for Different Property Needs
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            From residential homes and farmhouses to extensive agricultural fields, commercial units, and open plots in Pondicherry, we customize fencing for every purpose.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {propertyCategories.map((cat, idx) => (
            <div
              key={idx}
              className="bg-white p-7 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl shrink-0">
                    <i className={`fas ${cat.icon}`} />
                  </div>
                  <h3 className="text-xl font-extrabold text-brand-dark">{cat.title}</h3>
                </div>

                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                  {cat.desc}
                </p>

                <div className="space-y-2">
                  <span className="text-xs font-black uppercase text-brand-dark tracking-wider block">Scope of Coverage:</span>
                  <div className="flex flex-wrap gap-2">
                    {cat.scope.map((item, sIdx) => (
                      <span key={sIdx} className="bg-gray-100 text-gray-800 text-xs font-bold px-3 py-1 rounded-full border border-gray-200">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-xs text-gray-500 font-medium italic border-t border-gray-100 pt-3">
                {cat.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SECURITY REQUIREMENTS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            SECURITY LEVEL MATCHING
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing for Different Security Requirements
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            The level of security required from a fence depends largely on the property and its intended use.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {securityLevels.map((sec, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-3 hover:border-brand-orange/40 transition-colors">
              <div className="w-10 h-10 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-lg">
                <i className={`fas ${sec.icon}`} />
              </div>
              <h3 className="text-base font-extrabold text-brand-dark">{sec.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">{sec.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. HOW TO SELECT THE RIGHT FENCING */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            SELECTION GUIDE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            How to Select the Right Fencing
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Choosing a fencing system based only on price can result in an unsuitable solution. Several factors should be evaluated before installation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {decisionFactors.map((df, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-lg">
                <i className={`fas ${df.icon}`} />
              </div>
              <h3 className="text-base font-extrabold text-brand-dark">{df.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">{df.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. PRICE & COST FACTORS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1 rounded-full uppercase tracking-wider">
              COST ASSESSMENT
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-brand-dark">
              Fencing Contractors in Pondicherry Price Factors
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
            Fencing costs vary according to the specifications and conditions of each project. There is no single fixed price applicable to every property. When comparing Fencing Contractors in Pondicherry, consider the complete project value rather than looking only at the initial per-foot price.
          </p>

          <div className="pt-2 border-t border-gray-100">
            <h4 className="text-sm font-extrabold text-brand-dark uppercase tracking-wider mb-4">
              Factors Affecting Fencing Cost:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {priceFactorsList.map((factor, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-[#fafaf7] p-3.5 rounded-2xl border border-gray-200">
                  <i className="fas fa-circle-check text-brand-orange text-sm shrink-0" />
                  <span className="text-xs font-bold text-gray-800">{factor}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-brand-dark text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
            <div>
              <span className="text-xs font-bold text-brand-orange uppercase block">Site-Specific Assessment</span>
              <p className="text-xs text-gray-300">A site-specific assessment can help determine the appropriate fencing system and provide a more accurate project estimate.</p>
            </div>
            <Link href="/contact" className="btn-pill btn-pill-orange text-xs px-5 py-2.5 shrink-0">
              Request Site Assessment
            </Link>
          </div>
        </div>
      </section>

      {/* 9. AREAS WE SERVE IN PONDICHERRY */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            REGIONAL COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Pondicherry
          </h2>
          <p className="text-gray-600 text-sm">
            Jayam Fencing provides fencing services across Pondicherry and surrounding areas, including:
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {pondicherryAreas.map((area, idx) => (
            <div
              key={idx}
              className="bg-white p-3.5 rounded-2xl border border-gray-200 shadow-xs hover:border-brand-orange hover:shadow-md transition-all flex items-center gap-2.5 group"
            >
              <div className="w-7 h-7 rounded-lg bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xs group-hover:bg-brand-orange group-hover:text-white transition-colors shrink-0">
                <i className="fas fa-location-dot" />
              </div>
              <span className="text-xs font-extrabold text-brand-dark group-hover:text-brand-orange transition-colors truncate">
                {area}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-[#fafaf7] p-4 rounded-2xl border border-gray-200 text-center text-xs font-bold text-gray-600">
          If your property is outside the listed locations, contact Jayam Fencing to discuss your project and service availability.
        </div>
      </section>

      {/* RECENT PROJECTS SHOWCASE */}
      <Projects />

      {/* 10. FAQS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm">
            Got questions about fencing installation in Pondicherry? Find answers below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pondicherryFaqs.map((faq, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="text-base font-extrabold text-brand-dark flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-brand-orange/10 text-brand-orange text-xs flex items-center justify-center shrink-0 mt-0.5 font-black">
                  Q
                </span>
                {faq.question}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium pl-8">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. FINAL CALLOUT & CONTACT */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-brand-dark text-white p-8 sm:p-12 lg:p-16 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                TRUSTED FENCING CONTRACTORS IN PONDICHERRY
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Contact <span className="text-brand-orange">Jayam Fencing</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                A dependable fencing system starts with understanding the property and selecting materials that suit its actual requirements. Whether you need fencing for a residential plot, agricultural field, farmhouse, industrial facility, commercial property, vacant land, or layout, Jayam Fencing provides professionally planned fencing solutions.
              </p>

              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                With suitable materials, practical planning, and professional installation, our Fencing Contractors in Pondicherry can help create a strong and clearly defined property boundary. If you are searching for reliable Fencing Contractors in Pondicherry, contact Jayam Fencing to discuss your fencing requirements.
              </p>

              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="tel:9790418440"
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Jayam Fencing: 97904 18440</span>
                </a>

                <Link
                  href="/contact"
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-7 py-4 shadow-xl"
                >
                  <span>Request Free Survey</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Assistance Box */}
            <div className="lg:col-span-5 bg-white text-brand-dark p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-2xl space-y-6">
              <div className="space-y-2 border-b border-gray-100 pb-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-brand-orange tracking-wider">Direct Contact</span>
                  <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Pondicherry Team Ready
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-brand-dark">Jayam Fencing</h3>
                <p className="text-xs text-gray-500 font-medium">Get in touch with Jayam Fencing for a suitable fencing solution for your property in Pondicherry.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Call Us Directly</span>
                    <a href="tel:9790418440" className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      97904 18440
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3.5 bg-emerald-50/60 rounded-2xl border border-emerald-200">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fab fa-whatsapp" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-emerald-700 block">WhatsApp Chat</span>
                    <a
                      href="https://wa.me/919790418440?text=Hi%20Jayam%20Fencing,%20I%20need%20fencing%20in%20Pondicherry"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-black text-emerald-800 hover:underline"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1 text-center">
                  <span className="text-xs font-bold text-brand-dark block">Pondicherry Service Coverage</span>
                  <p className="text-[11px] text-gray-500 leading-tight">Serving Puducherry, Lawspet, White Town, Muthialpet, Villianur, Oulgaret, Bahour & all surrounding areas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
