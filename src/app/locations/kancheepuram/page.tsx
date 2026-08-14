import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const kancheepuramData = locationsData.find((l) => l.slug === "kancheepuram") || {
  slug: "kancheepuram",
  name: "Kancheepuram",
  state: "Tamil Nadu",
  tagline: "Strong & Reliable Fencing Solutions for Every Property in Kancheepuram",
  heroImage: "/images/locations/kancheepuram/bn1.jpg",
  description: "Jayam Fencing provides professionally planned and installed fencing solutions across Kancheepuram for residential, agricultural, commercial, industrial, and open plot properties.",
  contactPhone: "+91 9790418440",
  address: "Jayam Fencing Regional Service Center, Kancheepuram, Tamil Nadu",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Kancheepuram - Chain Link, Barbed Wire & Concertina Coil",
  description: "Jayam Fencing provides strong & reliable fencing solutions across Kancheepuram, Sriperumbudur, Oragadam, Walajabad, Uthiramerur, Kundrathur, and surrounding areas. Call 97904 18440.",
  path: "/locations/kancheepuram",
  image: kancheepuramData.heroImage || "/images/locations/kancheepuram/bn1.jpg",
});

export default function KancheepuramLocationPage() {
  const whyChooseItems = [
    { title: "Multiple Fencing Options", desc: "We offer chain link, barbed wire, PVC chain link, RCC cement post, concertina coil, metal, and rock stone fencing.", icon: "fa-border-all" },
    { title: "Practical Recommendations", desc: "Our contractors evaluate property purpose, dimensions, security needs, and terrain before suggesting solutions.", icon: "fa-clipboard-check" },
    { title: "Quality Materials", desc: "We select high-grade fencing wire and supporting components suited for outdoor environmental durability.", icon: "fa-shield-halved" },
    { title: "Professional Installation", desc: "Precise post positioning, alignment, grouting, and mechanical tensioning create a sturdy and lasting barrier.", icon: "fa-user-gear" },
    { title: "Residential to Industrial Applications", desc: "Solutions tailored for homes, farms, agricultural land, commercial plots, industrial facilities, and layout boundaries.", icon: "fa-building-shield" },
    { title: "Long-Term Performance", desc: "A strong focus on material quality and execution ensures long-lasting boundary security with low maintenance.", icon: "fa-award" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing Services in Kancheepuram",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain link fencing is a practical choice when you need a clearly visible boundary without completely blocking the surrounding view.",
      details: "Its mesh structure provides a functional perimeter for residential plots, agricultural land, gardens, commercial properties, institutions, and industrial sites. Our Fencing Contractors in Kancheepuram can plan chain link fencing according to the required height, mesh specifications, post arrangement, and boundary dimensions.",
      benefits: ["High Visibility & Airflow", "Functional Perimeter Protection", "Custom Height & Mesh Options"],
      applications: ["Residential Plots", "Agricultural Land & Gardens", "Commercial Properties", "Industrial Sites"],
    },
    {
      title: "Barbed Wire Fencing Services in Kancheepuram",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed wire fencing is suitable for agricultural land, farms, plantations, vacant plots, and properties with extensive boundaries.",
      details: "It provides an economical way to establish a perimeter around large areas. Jayam Fencing installs barbed wire fencing with suitable supporting structures according to the property's terrain and boundary layout.",
      benefits: ["Maximum Cost Efficiency", "Ideal for Large Boundaries", "Effective Anti-Trespassing Barrier"],
      applications: ["Agricultural Fields & Farms", "Plantations & Orchards", "Vacant & Investment Plots", "Extensive Property Lines"],
    },
    {
      title: "RCC Cement Post Fencing Services in Kancheepuram",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "RCC cement posts provide a strong supporting structure for fencing systems across Kancheepuram.",
      details: "They are particularly useful for agricultural land, farms, open plots, industrial properties, and large boundaries. Proper post positioning and spacing are important for maintaining the stability and alignment of the completed fence.",
      benefits: ["Pre-Stressed Concrete Strength", "High Stability & Alignment", "Long Structural Lifespan"],
      applications: ["Agricultural Land Supports", "Industrial Property Lines", "Open Plot Markings", "High-Tension Wire Support"],
    },
    {
      title: "PVC Chain Link Fencing Services in Kancheepuram",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "PVC chain link fencing combines mesh construction with a protective polymer coating for enhanced durability and aesthetics.",
      details: "It provides a cleaner appearance for selected outdoor applications. It is suitable for residential properties, gardens, institutions, commercial spaces, recreational areas, and locations where functionality and appearance are both important.",
      benefits: ["Rust & Weather Resistant Coating", "Clean Aesthetic Finish", "Low Ongoing Maintenance"],
      applications: ["Residential Villas & Homes", "Educational Institutions", "Commercial Premises", "Parks & Recreational Areas"],
    },
    {
      title: "Concertina Coil Fencing Services in Kancheepuram",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Properties with higher security requirements may require an additional high-deterrent physical barrier.",
      details: "Concertina coil fencing can be used around industrial facilities, warehouses, storage yards, restricted areas, and other security-sensitive locations in Kancheepuram. Our Fencing Contractors can recommend an appropriate installation approach based on site security requirements.",
      benefits: ["High-Deterrent Anti-Climb Spiral", "High-Tensile Galvanized Steel Wire", "Critical Perimeter Defense"],
      applications: ["Factories & Industrial Parks", "Warehouses & Storage Yards", "Restricted Facilities", "Security-Sensitive Zones"],
    },
    {
      title: "Metal Fencing Services in Kancheepuram",
      icon: "fa-vector-square",
      slug: "metal-fencing",
      image: "/images/services/commercial_fence.png",
      description: "Metal fencing provides a structured and durable boundary for properties where strength and appearance are key.",
      details: "Jayam Fencing provides metal fencing solutions for suitable residential, commercial, industrial, institutional, and other applications based on the required design and security level.",
      benefits: ["High Structural Rigidity", "Modern Professional Look", "Customizable Height & Layout"],
      applications: ["Commercial Establishments", "Industrial Premises", "Institutional Campuses", "Private Layouts"],
    },
    {
      title: "Rock Stone Fencing Services in Kancheepuram",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Rock stone fencing offers a distinctive natural appearance while establishing a defined property boundary.",
      details: "It can be considered for farmhouses, resorts, landscaped properties, agricultural land, and selected residential or commercial developments in Kancheepuram district.",
      benefits: ["Natural Heavy-Duty Aesthetics", "Zero Maintenance Need", "Resilient Property Boundary"],
      applications: ["Farmhouses & Country Estates", "Resorts & Landscaped Sites", "Agricultural Boundaries", "Estate Developments"],
    },
  ];

  const propertyCategories = [
    {
      title: "Residential Fencing in Kancheepuram",
      icon: "fa-house-lock",
      desc: "Residential fencing should complement the property while providing the required level of security and privacy.",
      scope: ["Independent houses", "Villas", "Residential plots", "Farmhouses", "Gardens", "Corner properties", "Residential layouts"],
      note: "The material, height, design, and installation approach can be selected according to the property's layout, appearance, privacy preferences, and security requirements.",
    },
    {
      title: "Agricultural & Farm Fencing",
      icon: "fa-wheat-awn",
      desc: "Agricultural properties often have extensive boundaries and may include uneven terrain, plantations, access roads, livestock areas, and multiple entry points.",
      scope: ["Agricultural fields", "Farms", "Orchards", "Plantations", "Nurseries", "Farmhouses", "Livestock areas", "Rural properties"],
      note: "Chain link, barbed wire, RCC cement post, and other suitable systems can be considered according to the land's application. For larger properties, Jayam Fencing focuses on proper planning of corners, gates, posts, and boundary alignment.",
    },
    {
      title: "Industrial & Commercial Fencing",
      icon: "fa-industry",
      desc: "Industrial and commercial properties require dependable perimeter systems to help control access and protect equipment, materials, vehicles, and operational areas.",
      scope: ["Factories", "Warehouses", "Manufacturing units", "Storage yards", "Commercial buildings", "Construction sites", "Institutions", "Business premises"],
      note: "Chain link, metal fencing, concertina coil, and other suitable systems can be selected according to the site's security requirements with attention to property layout.",
    },
    {
      title: "Open Plot & Layout Fencing",
      icon: "fa-map-location-dot",
      desc: "An open plot without a clearly established boundary can be difficult to secure and identify. A suitable fence can help define property limits and discourage unauthorized access.",
      scope: ["Vacant land", "Residential plots", "Layouts", "Investment properties", "Land awaiting construction", "Commercial plots", "Agricultural land"],
      note: "Our Fencing Contractors in Kancheepuram can recommend a fencing system based on plot dimensions, intended use, security requirements, and available budget.",
    },
  ];

  const decisionFactors = [
    { title: "Property Purpose", desc: "Residential, agricultural, commercial, industrial, and vacant properties have different fencing requirements.", icon: "fa-bullseye" },
    { title: "Boundary Size", desc: "Large properties require careful planning of posts, corners, gates, materials, and installation.", icon: "fa-ruler-combined" },
    { title: "Security Requirements", desc: "A basic boundary may require a different solution from a site requiring enhanced perimeter protection.", icon: "fa-shield-halved" },
    { title: "Site Conditions", desc: "Ground level, soil conditions, accessibility, vegetation, and existing structures affect installation.", icon: "fa-mountain-sun" },
    { title: "Budget", desc: "Material selection, length, height, post structure, labour, and site conditions contribute to overall project cost.", icon: "fa-calculator" },
  ];

  const priceFactorsList = [
    "Type of fencing (Chain link, Barbed wire, PVC, Concertina, Metal, Rock Stone)",
    "Total boundary length in linear feet",
    "Required fence height",
    "Mesh gauge or wire thickness specifications",
    "Supporting post type (RCC Cement, Metal, Rock Stone)",
    "Post spacing and depth of foundation grouting",
    "Ground conditions & soil hardness",
    "Site accessibility for transport and machinery",
    "Labour and installation complexity",
    "Additional security features (Razor wire top coils, anti-climb brackets)",
  ];

  const kancheepuramAreas = [
    "Kancheepuram Town",
    "Sriperumbudur",
    "Uthiramerur",
    "Walajabad",
    "Kundrathur",
    "Oragadam",
    "Sunguvarchatram",
    "Padappai",
    "Enathur",
    "Ayyampettai",
    "Salavakkam",
    "Thirumukkudal",
    "Thiruporur",
    "Madurantakam",
    "Chengalpattu",
    "Maraimalai Nagar",
    "Singaperumal Koil",
    "Guduvanchery",
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `Jayam Fencing Contractors Kancheepuram`,
          description: kancheepuramData.description,
          url: `${siteConfig.domain}/locations/kancheepuram`,
          telephone: kancheepuramData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: kancheepuramData.address,
            addressLocality: "Kancheepuram",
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
                Kancheepuram District & Surrounding Hubs
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Kancheepuram</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Strong & Reliable Fencing Solutions for Every Property across Kancheepuram, Sriperumbudur, Oragadam, Sunguvarchatram, Walajabad, Uthiramerur, Kundrathur, and Surrounding Locations.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Kancheepuram" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${kancheepuramData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Kancheepuram Team: 97904 18440</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={kancheepuramData.heroImage}
                  alt="Fencing Contractors in Kancheepuram"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Kancheepuram District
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
            PROPERTIES & BOUNDARY PROTECTION
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Strong & Reliable Fencing Solutions for Every Property
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              A properly constructed boundary plays an important role in protecting land, controlling access, and clearly defining property limits. From residential plots and farmhouses to agricultural land, commercial buildings, industrial facilities, and open plots, every property requires a fencing solution suited to its specific purpose.
            </p>
            <p>
              <strong className="text-gray-900">Jayam Fencing</strong> provides professionally planned and installed fencing solutions across Kancheepuram. As experienced <strong className="text-gray-900">Fencing Contractors in Kancheepuram</strong>, we help property owners select suitable fencing materials and installation methods based on the site's size, terrain, purpose, security requirements, and budget.
            </p>
            <p>
              Whether you need a simple boundary for agricultural land or a stronger perimeter system for an industrial property, Jayam Fencing provides practical fencing solutions designed around your property's requirements.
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
            Property owners across Kancheepuram trust Jayam Fencing for practical, reliable, and high-quality perimeter fencing solutions.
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
          For homeowners and land developers comparing Fencing Contractors in Kancheepuram, consider both appearance and long-term performance. We deliver robust installations engineered for durability.
        </div>
      </section>

      {/* 4. COMPLETE FENCING SERVICES IN KANCHEEPURAM */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            OUR FENCING PORTFOLIO
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Complete Fencing Services in <span className="text-brand-orange">Kancheepuram</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Different properties require different types of fencing. Jayam Fencing offers multiple fencing options to meet residential, agricultural, commercial, industrial, and open-land requirements.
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
                      <span>Get Kancheepuram Site Quote</span>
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
                      <span>Kancheepuram Service</span>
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
            Fencing Solutions for Various Property Types
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            From private homes to expansive industrial plants and open plots across Kancheepuram, we customize installation methods for every layout.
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
                  <span className="text-xs font-black uppercase text-brand-dark tracking-wider block">Target Properties:</span>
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

      {/* 6. HOW TO CHOOSE THE RIGHT FENCING SYSTEM */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            SELECTION GUIDE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            How to Choose the Right Fencing System
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            The most suitable fencing solution depends on what the property needs to achieve. Consider these key factors before making a decision.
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

      {/* 7. PRICE FACTORS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1 rounded-full uppercase tracking-wider">
              PRICING CONSIDERATIONS
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-brand-dark">
              Fencing Contractors in Kancheepuram Price Factors
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
            Fencing costs vary from project to project. The final price can depend on the selected material, boundary length, fencing height, supporting posts, terrain, labour, transportation, and installation requirements.
          </p>

          <p className="text-xs sm:text-sm text-gray-700 font-extrabold">
            When comparing Fencing Contractors in Kancheepuram, consider material quality, installation standards, durability, and overall project value rather than focusing only on the initial price.
          </p>

          <div className="pt-2 border-t border-gray-100">
            <h4 className="text-sm font-extrabold text-brand-dark uppercase tracking-wider mb-4">
              Key Factors Affecting Fencing Cost:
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
              <span className="text-xs font-bold text-brand-orange uppercase block">Site-Specific Estimate</span>
              <p className="text-xs text-gray-300">A project-specific assessment provides an accurate estimate based on actual site requirements.</p>
            </div>
            <Link href="/contact" className="btn-pill btn-pill-orange text-xs px-5 py-2.5 shrink-0">
              Request On-Site Estimate
            </Link>
          </div>
        </div>
      </section>

      {/* 8. AREAS WE SERVE IN KANCHEEPURAM */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            REGIONAL COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Kancheepuram
          </h2>
          <p className="text-gray-600 text-sm">
            Jayam Fencing provides fencing services across Kancheepuram and surrounding locations:
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {kancheepuramAreas.map((area, idx) => (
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
          If your location is not listed above, contact Jayam Fencing to discuss service availability for your property.
        </div>
      </section>

      {/* RECENT PROJECTS SHOWCASE */}
      <Projects />

      {/* 9. FINAL CALLOUT & CONTACT */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-brand-dark text-white p-8 sm:p-12 lg:p-16 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                PROFESSIONAL FENCING SOLUTIONS
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Contact <span className="text-brand-orange">Jayam Fencing</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Every property has different requirements, and the right fencing system should be selected accordingly. Whether you need a boundary for agricultural land, a secure perimeter for an industrial facility, fencing for a residential plot, or protection for an open property, Jayam Fencing provides practical solutions.
              </p>

              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                If you are searching for reliable Fencing Contractors in Kancheepuram, our team can help you select a suitable fencing system based on your property's purpose, boundary dimensions, security needs, and budget. Choose Jayam Fencing for professionally planned and installed fencing solutions in Kancheepuram.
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
                    Kancheepuram Team Ready
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-brand-dark">Jayam Fencing</h3>
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Kancheepuram fencing supervisor for quick estimates and material advice.</p>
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
                      href="https://wa.me/919790418440?text=Hi%20Jayam%20Fencing,%20I%20need%20fencing%20in%20Kancheepuram"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-black text-emerald-800 hover:underline"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1 text-center">
                  <span className="text-xs font-bold text-brand-dark block">Kancheepuram Service Network</span>
                  <p className="text-[11px] text-gray-500 leading-tight">Serving Sriperumbudur, Oragadam, Sunguvarchatram, Walajabad, Uthiramerur & all Kancheepuram areas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
