import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const tirunelveliData = locationsData.find((l) => l.slug === "tirunelveli") || {
  name: "Tirunelveli",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Tirunelveli District, Tamil Nadu",
  description: "JFencing provides complete fencing solutions planned around the size, purpose, location, and security requirements of your property across Tirunelveli for residential, agricultural, commercial, industrial, institutional, and vacant properties.",
  heroImage: "/images/locations/tirunelveli/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Tirunelveli - Chain Link, Barbed Wire & Concertina Coil",
  description: "Durable & professionally installed fencing solutions for residential, agricultural, commercial & industrial properties across Tirunelveli, Palayamkottai, Ambasamudram, Valliyur & surrounding areas.",
  path: "/locations/tirunelveli",
  image: tirunelveliData?.heroImage || "/images/locations/tirunelveli/bn1.jpg",
});

export default function TirunelveliLocationPage() {
  const whyChooseItems = [
    {
      title: "Complete Fencing Solutions",
      desc: "From basic boundary fencing to enhanced security systems, we provide multiple options for different property applications.",
      icon: "fa-border-all",
    },
    {
      title: "Suitable Material Selection",
      desc: "We help customers identify fencing materials that suit their property, application, security needs, and budget.",
      icon: "fa-shield-halved",
    },
    {
      title: "Professional Installation",
      desc: "Proper installation is essential for maintaining the strength and stability of the completed boundary.",
      icon: "fa-user-gear",
    },
    {
      title: "Solutions for Small & Large Properties",
      desc: "Our services can be planned for residential plots, farms, large agricultural properties, commercial premises, industrial sites, and open land.",
      icon: "fa-layer-group",
    },
    {
      title: "Practical Recommendations",
      desc: "Rather than recommending the same fencing system for every customer, we consider the property's specific requirements before suggesting a solution.",
      icon: "fa-compass-drafting",
    },
    {
      title: "Long-Term Value",
      desc: "We focus on suitable materials and proper installation to create fencing solutions designed for dependable outdoor performance.",
      icon: "fa-award",
    },
    {
      title: "Free Site Assessment & Inspection",
      desc: "Doorstep perimeter measurement, ground analysis, and technical consultation by expert fencing engineers.",
      icon: "fa-clipboard-check",
    },
    {
      title: "Comprehensive Regional Support",
      desc: "Dedicated service and prompt communication across all major towns and rural areas in Tirunelveli district.",
      icon: "fa-headset",
    },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Tirunelveli",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain link fencing is one of the most versatile options for properties that require a secure boundary without completely blocking visibility.",
      details: "The mesh structure provides a clearly visible boundary and can be installed with suitable posts according to the site conditions.",
      benefits: ["Clear & Visible Mesh Boundary", "Maintains Airflow & Visibility", "Customized Height & Post Options"],
      applications: [
        "Residential plots",
        "Agricultural land",
        "Gardens and nurseries",
        "Open plots",
        "Commercial properties",
        "Industrial premises",
        "Institutional properties",
      ],
    },
    {
      title: "Barbed Wire Fencing in Tirunelveli",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "For agricultural land and large properties, covering an extensive boundary can be a major consideration. Barbed wire fencing provides a practical perimeter solution for farms, plantations, vacant land, and other large outdoor areas.",
      details: "It can be installed with suitable RCC cement posts or other supporting structures depending on the project requirements.",
      benefits: ["Maximum Cost Efficiency", "Effective Perimeter Barrier", "Ideal for Extensive Boundaries"],
      applications: [
        "Agricultural farmlands",
        "Farms & Plantations",
        "Vacant land & Open plots",
        "Rural property perimeters",
        "Large outdoor land holdings",
      ],
    },
    {
      title: "RCC Cement Post Fencing in Tirunelveli",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/services/ss.png",
      description: "RCC cement posts provide a strong foundation for fencing systems and are particularly useful for agricultural properties, open plots, farms, and large boundary areas.",
      details: "The strength and stability of the posts can contribute significantly to the overall performance of the fence. Proper spacing, positioning, and installation are therefore important when creating a long boundary.",
      benefits: ["Pre-Stressed Heavy Concrete Support", "Proper Spacing & Alignment", "Long-Term Boundary Stability"],
      applications: [
        "Agricultural properties",
        "Open plots & Layouts",
        "Farms & Plantations",
        "Chain link & Barbed wire anchors",
        "Large boundary areas",
      ],
    },
    {
      title: "PVC Chain Link Fencing in Tirunelveli",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/bn2.png",
      description: "PVC-coated chain link fencing provides the functional benefits of mesh fencing along with a more finished appearance.",
      details: "The coating also provides an additional protective layer for outdoor use.",
      benefits: ["Protective Weatherproof Polymer Coating", "Finished & Modern Appearance", "Corrosion & Rust Resistance"],
      applications: [
        "Residential properties",
        "Gardens & Landscaped grounds",
        "Schools and institutions",
        "Commercial premises",
        "Recreational areas",
        "Selected agricultural applications",
      ],
    },
    {
      title: "Concertina Coil Fencing in Tirunelveli",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Properties requiring a higher level of perimeter security may require additional protective fencing. Concertina coil fencing creates a physical barrier that can be used around industrial facilities, warehouses, restricted areas, storage yards, and other security-sensitive locations.",
      details: "The appropriate installation should be planned according to the property's security requirements and existing boundary structure.",
      benefits: ["Maximum Anti-Intrusion Security", "Helical Razor Steel Coil Wall", "Formidable Visual & Physical Deterrent"],
      applications: [
        "Industrial facilities",
        "Warehouses & Logistics yards",
        "Restricted storage areas",
        "Security-sensitive locations",
        "High-value commercial perimeters",
      ],
    },
    {
      title: "Metal Fencing in Tirunelveli",
      icon: "fa-shield-halved",
      slug: "industrial-fencing",
      image: "/images/services/commercial_fence.png",
      description: "Metal fencing provides a structured and robust boundary solution for properties where strength and appearance are important considerations.",
      details: "It can be suitable for selected residential, commercial, industrial, institutional, and other applications. The design and specifications can be selected according to the property's purpose and required level of security.",
      benefits: ["Robust & Structured Boundary", "High Security & Aesthetic Finish", "Customized Design Specifications"],
      applications: [
        "Residential gated compounds",
        "Commercial complexes",
        "Industrial premises",
        "Institutional campuses",
        "Custom property perimeters",
      ],
    },
    {
      title: "Rock Stone Fencing in Tirunelveli",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/services/ab.png",
      description: "For farmhouses, resorts, landscaped properties, and selected residential or commercial developments, rock stone fencing can provide a more natural and distinctive boundary.",
      details: "It combines a physical property boundary with a visual element that can complement the surrounding landscape.",
      benefits: ["Natural Granite Strength", "Zero Maintenance Requirement", "Distinctive Natural Boundary Look"],
      applications: [
        "Farmhouses & Estate grounds",
        "Resort properties & Landscaped spaces",
        "Foothill agricultural developments",
        "Selected residential or commercial properties",
      ],
    },
  ];

  const residentialTypes = [
    "Individual houses",
    "Villas",
    "Residential plots",
    "Farmhouses",
    "Gardens",
    "Corner properties",
    "Gated residential areas",
  ];

  const agriculturalTypes = [
    "Agricultural fields",
    "Farms",
    "Plantations",
    "Orchards",
    "Nurseries",
    "Farmhouses",
    "Livestock areas",
    "Rural properties",
  ];

  const industrialTypes = [
    "Factories",
    "Warehouses",
    "Manufacturing units",
    "Storage yards",
    "Commercial buildings",
    "Construction sites",
    "Institutional premises",
    "Business properties",
  ];

  const openPlotBenefits = [
    "Establish the property perimeter",
    "Improve visibility of the boundary",
    "Discourage unauthorized entry",
    "Protect the land during development",
    "Define plot and layout limits",
  ];

  const planningSteps = [
    {
      step: "01",
      title: "Understand the Property",
      desc: "We consider the property type, boundary dimensions, terrain, existing structures, and access requirements.",
    },
    {
      step: "02",
      title: "Identify the Security Requirement",
      desc: "The required level of protection determines whether a basic boundary system or a stronger perimeter solution is appropriate.",
    },
    {
      step: "03",
      title: "Select the Fencing Material",
      desc: "The fencing material is selected according to durability, application, appearance, maintenance requirements, and budget.",
    },
    {
      step: "04",
      title: "Plan the Supporting Structure",
      desc: "Posts, spacing, fixing points, and other supporting components are considered to create a stable fencing system.",
    },
    {
      step: "05",
      title: "Professional Installation",
      desc: "The fencing is installed with attention to alignment, post positioning, fixing, tensioning, and overall site conditions.",
    },
    {
      step: "06",
      title: "Final Inspection",
      desc: "The completed boundary is checked to ensure the fencing has been installed properly and covers the intended area.",
    },
  ];

  const goodContractorPoints = [
    "Experience with different fencing types",
    "Quality of fencing materials",
    "Professional installation practices",
    "Proper supporting structures",
    "Ability to handle large and small projects",
    "Understanding of site conditions",
    "Clear project estimation",
    "Suitable recommendations for your property",
    "Reliable communication and service",
  ];

  const priceFactors = [
    "Type of fencing material",
    "Length of the boundary",
    "Required fence height",
    "Post material and spacing",
    "Ground conditions",
    "Level of the land",
    "Accessibility of the property",
    "Installation requirements",
    "Additional security features",
    "Quantity of materials required",
  ];

  const tirunelveliAreas = [
    "Fencing Contractors in Tirunelveli",
    "Fencing Contractors in Palayamkottai",
    "Fencing Contractors in Melapalayam",
    "Fencing Contractors in Pettai",
    "Fencing Contractors in Ambasamudram",
    "Fencing Contractors in Cheranmahadevi",
    "Fencing Contractors in Nanguneri",
    "Fencing Contractors in Radhapuram",
    "Fencing Contractors in Valliyur",
    "Fencing Contractors in Kalakkad",
    "Fencing Contractors in Alangulam",
    "Fencing Contractors in Manur",
    "Fencing Contractors in Thisayanvilai",
    "Fencing Contractors in Moolakaraipatti",
    "Fencing Contractors in Panagudi",
    "Fencing Contractors in Kallidaikurichi",
    "Fencing Contractors in Veeravanallur",
    "Fencing Contractors in Eruvadi",
  ];

  const tirunelveliFaqs = [
    {
      question: "What fencing options are available in Tirunelveli?",
      answer: "JFencing provides chain link, barbed wire, PVC chain link, RCC cement post, concertina coil, metal, and rock stone fencing solutions for different property requirements.",
    },
    {
      question: "Which fencing is suitable for agricultural land?",
      answer: "Chain link, barbed wire, and RCC cement post fencing are commonly considered for agricultural properties. The appropriate option depends on the size, terrain, boundary requirements, and intended use of the land.",
    },
    {
      question: "Can fencing be installed around a large farm?",
      answer: "Yes. Fencing can be planned for large agricultural properties, farms, plantations, orchards, and other extensive land areas. The fencing system and supporting structure can be selected according to the site requirements.",
    },
    {
      question: "Which fencing is suitable for an open plot?",
      answer: "Chain link, barbed wire, and RCC cement post fencing can be considered for open plots. The choice depends on the desired security level, boundary size, budget, and intended use of the land.",
    },
    {
      question: "Can you provide industrial fencing?",
      answer: "Yes. Industrial properties can use chain link, metal fencing, concertina coil, and other suitable perimeter solutions depending on the security requirements of the site.",
    },
    {
      question: "How much does fencing cost in Tirunelveli?",
      answer: "Fencing costs vary according to the material, boundary length, height, posts, terrain, labour, transportation, and installation requirements. A project-specific assessment is recommended for an accurate estimate.",
    },
    {
      question: "How do I select the right fencing contractor?",
      answer: "When comparing Fencing Contractors in Tirunelveli, consider experience, material quality, installation standards, available fencing options, project requirements, and overall value.",
    },
    {
      question: "Do you provide fencing for residential properties?",
      answer: "Yes. Fencing solutions can be planned for houses, villas, residential plots, gardens, farmhouses, and other residential properties based on security, privacy, appearance, and budget requirements.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Tirunelveli`,
          description: tirunelveliData.description,
          url: `${siteConfig.domain}/locations/tirunelveli`,
          telephone: tirunelveliData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: tirunelveliData.address,
            addressLocality: "Tirunelveli",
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
                Tirunelveli District & Tamiraparani Basin
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Tirunelveli</span>
              </h1>

              <p className="text-gray-200 text-sm sm:text-base font-bold tracking-wide">
                Strong, Reliable & Professionally Installed Fencing for Every Property
              </p>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Looking for experienced Fencing Contractors in Tirunelveli for your home, farmland, commercial property, industrial site, or open plot? JFencing provides complete fencing solutions planned around the size, purpose, location, and security requirements of your property.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Tirunelveli" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${tirunelveliData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Tirunelveli Team: {tirunelveliData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={tirunelveliData.heroImage}
                  alt="Fencing Contractors in Tirunelveli"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Tirunelveli District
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

      {/* 2. OVERVIEW & DETAILED INTRODUCTION */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            EXPERIENCED FENCING PROFESSIONALS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Complete Fencing Solutions Planned Around Your Property Requirements
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              A properly designed fence does more than mark a property boundary. It can help control access, improve site security, protect agricultural land, define plot limits, and give the property a finished appearance. With different fencing materials and installation options available, selecting the right system is important for achieving the required level of protection and durability.
            </p>
            <p>
              <strong className="text-gray-900">JFencing provides fencing solutions throughout Tirunelveli</strong> for residential, agricultural, commercial, industrial, institutional, and vacant properties.
            </p>
            <p>
              If you are comparing top fencing contractors in Tirunelveli, our approach focuses on understanding the property first and then recommending a fencing system that matches its practical requirements.
            </p>
          </div>
        </div>
      </section>

      {/* 3. FENCING SOLUTIONS DESIGNED FOR TIRUNELVELI PROPERTIES */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            TAILORED FENCING SYSTEMS
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Solutions Designed for <span className="text-brand-orange">Tirunelveli</span> Properties
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Different properties require different fencing approaches. A residential plot may need an attractive and secure boundary, while farmland may require economical fencing across several hundred metres. Industrial premises may require a stronger perimeter system. JFencing provides a selection of fencing solutions to meet these different requirements.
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

                    {/* Applications List */}
                    <div className="pt-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-dark block mb-2">
                        Suitable For & Key Highlights:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {service.applications.map((app, aIdx) => (
                          <span
                            key={aIdx}
                            className="bg-brand-light text-brand-dark border border-gray-200 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5"
                          >
                            <i className="fas fa-check text-brand-orange text-[10px]" />
                            {app}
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
                      <span>Get Tirunelveli Site Quote</span>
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
                      <span>Tirunelveli Unit</span>
                      <span className="text-brand-orange">Turnkey Installation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SPECIFIC PROPERTY TYPES IN TIRUNELVELI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            APPLICATION-SPECIFIC SOLUTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Solutions for Different Property Types in Tirunelveli
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Whether for residential living, extensive agriculture, heavy industrial perimeters, or vacant land, we match the right system to your property.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Residential */}
          <div className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl">
                <i className="fas fa-house-lock" />
              </div>
              <h3 className="text-xl font-black text-brand-dark">
                Fencing for Residential Properties in Tirunelveli
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                A residential boundary should provide security while complementing the appearance of the property. The fencing can be planned according to the property&apos;s layout, desired height, privacy requirements, and overall appearance. For homeowners looking for Fencing Contractors in Tirunelveli, selecting a suitable material is important because the right fencing should work with the property&apos;s design rather than simply function as a barrier.
              </p>
            </div>
            <div className="pt-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-dark block mb-2">
                JFencing provides fencing solutions for:
              </span>
              <div className="flex flex-wrap gap-2">
                {residentialTypes.map((item, idx) => (
                  <span key={idx} className="bg-brand-light border border-gray-200 text-xs font-bold text-gray-700 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <i className="fas fa-check text-brand-orange text-[10px]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Agricultural */}
          <div className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl">
                <i className="fas fa-wheat-awn" />
              </div>
              <h3 className="text-xl font-black text-brand-dark">
                Agricultural & Farm Fencing in Tirunelveli
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                Agricultural fencing has different requirements from residential fencing. Large farms and agricultural properties may have extensive boundaries, uneven terrain, access points, vegetation, and multiple sections that need protection. Barbed wire, chain link, RCC cement posts, and other fencing systems can be selected depending on the property&apos;s application. For large agricultural properties, proper planning is particularly important to maintain consistent boundary alignment across the entire site.
              </p>
            </div>
            <div className="pt-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-dark block mb-2">
                Fencing can be used around:
              </span>
              <div className="flex flex-wrap gap-2">
                {agriculturalTypes.map((item, idx) => (
                  <span key={idx} className="bg-brand-light border border-gray-200 text-xs font-bold text-gray-700 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <i className="fas fa-check text-brand-orange text-[10px]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Industrial & Commercial */}
          <div className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl">
                <i className="fas fa-industry" />
              </div>
              <h3 className="text-xl font-black text-brand-dark">
                Industrial & Commercial Fencing
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                Industrial and commercial properties often require a clearly controlled perimeter to manage access and protect equipment, materials, vehicles, and operational areas. Depending on the security requirements, chain link, metal fencing, concertina coil, or a combination of suitable systems can be considered. JFencing provides commercial and industrial fencing solutions planned around the site&apos;s layout and operational requirements.
              </p>
            </div>
            <div className="pt-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-dark block mb-2">
                Fencing can be installed around:
              </span>
              <div className="flex flex-wrap gap-2">
                {industrialTypes.map((item, idx) => (
                  <span key={idx} className="bg-brand-light border border-gray-200 text-xs font-bold text-gray-700 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <i className="fas fa-check text-brand-orange text-[10px]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Open Plot */}
          <div className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl">
                <i className="fas fa-map-location-dot" />
              </div>
              <h3 className="text-xl font-black text-brand-dark">
                Open Plot & Layout Fencing
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                Leaving an open plot without a defined boundary can make it difficult to clearly identify the property limits and control access. Whether the land is being held for future construction, used for agriculture, or being developed as part of a layout, a suitable fencing system can provide a practical temporary or long-term boundary.
              </p>
            </div>
            <div className="pt-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-dark block mb-2">
                Installing fencing around an open plot helps:
              </span>
              <div className="flex flex-wrap gap-2">
                {openPlotBenefits.map((item, idx) => (
                  <span key={idx} className="bg-brand-light border border-gray-200 text-xs font-bold text-gray-700 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <i className="fas fa-check text-brand-orange text-[10px]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW WE PLAN A FENCING PROJECT */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            SYSTEMATIC EXECUTION
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            How We Plan a Fencing Project
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            A successful fencing project begins before the installation starts. The property should be evaluated to understand its dimensions, terrain, access points, and intended use.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {planningSteps.map((stepItem, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/40 transition-all space-y-3 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-2xl bg-brand-orange text-white font-black flex items-center justify-center text-sm shadow-md">
                  {stepItem.step}
                </span>
                <i className="fas fa-check-circle text-brand-orange/30 text-2xl" />
              </div>
              <h3 className="text-lg font-extrabold text-brand-dark">{stepItem.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">{stepItem.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. WHAT MAKES A GOOD FENCING CONTRACTOR & PRICE FACTORS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: What Makes a Good Contractor */}
          <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <div className="space-y-2">
              <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
                CONTRACTOR EVALUATION
              </div>
              <h3 className="text-2xl font-black text-brand-dark">
                What Makes a Good Fencing Contractor?
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              When searching for Fencing Contractors in Tirunelveli, property owners often compare pricing, materials, and installation services. However, a good fencing contractor should also understand how different fencing systems perform in different applications.
            </p>

            <div className="space-y-3 pt-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-dark block">
                Consider the following before selecting a contractor:
              </span>
              <ul className="space-y-2.5">
                {goodContractorPoints.map((factor, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 font-medium">
                    <i className="fas fa-circle-check text-brand-orange text-sm shrink-0 mt-0.5" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#fafaf7] rounded-2xl border border-gray-200 text-xs font-bold text-gray-700">
              JFencing focuses on providing practical fencing solutions rather than using one standard system for every property.
            </div>
          </div>

          {/* Card 2: Price Factors */}
          <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <div className="space-y-2">
              <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
                COST ESTIMATION
              </div>
              <h3 className="text-2xl font-black text-brand-dark">
                Fencing Contractors in Tirunelveli Price
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              The cost of fencing depends on the requirements of each individual project. There is no universal price because the total investment can change according to the material, boundary length, height, posts, terrain, labour, transportation, and installation complexity. When comparing Fencing Contractors in Tirunelveli, consider the complete project value instead of comparing only the per-foot rate.
            </p>

            <div className="space-y-3 pt-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-dark block">
                Factors That Affect Fencing Cost:
              </span>
              <ul className="space-y-2.5">
                {priceFactors.map((factor, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 font-medium">
                    <i className="fas fa-circle-check text-brand-orange text-sm shrink-0 mt-0.5" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#fafaf7] rounded-2xl border border-gray-200 text-xs font-bold text-gray-700">
              A proper site assessment and project requirement review can provide a more accurate estimate.
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY JFENCING SUMMARY BANNER */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN EXCELLENCE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why JFencing?
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            We focus on suitable materials and proper installation to create fencing solutions designed for dependable outdoor performance.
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
                <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors flex items-center gap-2">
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

      {/* 8. AREAS WE SERVE IN TIRUNELVELI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            LOCAL DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Tirunelveli
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            JFencing provides fencing services across Tirunelveli and surrounding locations. If your location is not listed, contact JFencing to check service availability for your property.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tirunelveliAreas.map((area, idx) => (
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

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <i className="fas fa-circle-question text-brand-orange" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Frequently Asked Questions – Tirunelveli
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Tirunelveli.
          </p>
        </div>

        <div className="space-y-4">
          {tirunelveliFaqs.map((faq, index) => (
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

      {/* 10. CUSTOMER TRUST HIGHLIGHT & FINAL CTA BANNER */}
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
              <span>CHOOSE THE RIGHT FENCING FOR YOUR PROPERTY</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Choose the Right Fencing for Your Tirunelveli Property
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              The right fence depends on what you are trying to protect, the size of the property, the surrounding environment, and the level of security required. Whether you need a simple boundary for an agricultural field, a durable fence for an open plot, a secure perimeter for an industrial property, or an attractive boundary for a residential property, JFencing can help you identify a suitable solution.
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
              href={`tel:${tirunelveliData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                READY TO SECURE YOUR TIRUNELVELI PROPERTY?
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Tirunelveli</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                If you are searching for reliable Fencing Contractors in Tirunelveli, speak with our team about your property requirements. Contact JFencing today for professional fencing solutions in Tirunelveli.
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
                  href={`tel:${tirunelveliData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Tirunelveli Team: {tirunelveliData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Tirunelveli fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${tirunelveliData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {tirunelveliData.contactPhone}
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
                      href={`https://wa.me/${tirunelveliData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Tirunelveli,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Tirunelveli & All Surrounding Regions</span>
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
