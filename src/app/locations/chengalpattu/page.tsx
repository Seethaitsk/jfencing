import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const chengalpattuData = locationsData.find((l) => l.slug === "chengalpattu") || {
  name: "Chengalpattu",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Chengalpattu District, Tamil Nadu",
  description: "Chengalpattu is experiencing rapid growth across residential developments, industrial zones, agricultural lands, commercial properties, warehouses, and infrastructure projects. With developing areas such as Guduvanchery, Maraimalai Nagar, Mahindra City, Singaperumal Koil, Potheri, and surrounding regions, the need for reliable boundary protection is increasing.",
  heroImage: "/images/locations/chengalpattu/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Chengalpattu - Chain Link, Barbed Wire & Concertina Coil",
  description: "Trusted Fencing Experts in Chengalpattu for Agricultural, Industrial & Residential Properties across Guduvanchery, Maraimalai Nagar, Mahindra City & surrounding areas.",
  path: "/locations/chengalpattu",
  image: chengalpattuData?.heroImage || "/images/locations/chengalpattu/bn1.jpg",
});

export default function ChengalpattuLocationPage() {
  const whyChooseItems = [
    { title: "10+ Years of Experience", desc: "Decade-long proven expertise in executing complex fencing projects across Tamil Nadu.", icon: "fa-clock-rotate-left" },
    { title: "High-Quality Materials", desc: "Heavy hot-dip galvanized wire, UV-stabilized PVC mesh, and pre-stressed RCC posts.", icon: "fa-shield-halved" },
    { title: "Skilled Installation Team", desc: "Experienced technical crews providing precise alignment, post grouting, and tensioning.", icon: "fa-user-gear" },
    { title: "Customized Fencing Solutions", desc: "Fencing systems tailored according to land size, terrain, security level, and budget.", icon: "fa-sliders" },
    { title: "Affordable & Transparent Pricing", desc: "Direct factory pricing with detailed itemized cost estimates and zero hidden charges.", icon: "fa-tag" },
    { title: "Strong & Durable Systems", desc: "All-weather boundary protection engineered for high wind, rust resistance, and structural longevity.", icon: "fa-award" },
    { title: "On-Time Project Completion", desc: "Rapid site mobilization capable of completing up to 500+ linear feet per day.", icon: "fa-bolt" },
    { title: "Service Across All Corridors", desc: "Comprehensive service coverage across Guduvanchery, Maraimalai Nagar, Mahindra City, and all nearby areas.", icon: "fa-map-location-dot" },
    { title: "Free Site Inspection", desc: "Doorstep site survey, perimeter measurement, and expert fencing consultation.", icon: "fa-clipboard-check" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Chengalpattu",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain link fencing is a practical and versatile fencing solution for residential properties, agricultural lands, industrial areas, schools, commercial properties, and open plots.",
      details: "JFencing provides professionally installed chain link fencing designed to create a clear and secure boundary while maintaining visibility and airflow. It is suitable for both small and large properties and can be customized according to site requirements in Guduvanchery, Maraimalai Nagar, and surrounding hubs.",
      benefits: ["Clear & Secure Boundary", "Maintains Airflow & Visibility", "Custom Multi-Gauge Wire Options"],
      applications: ["Residential Layouts", "Agricultural Farmlands", "Industrial Compounds", "Schools & Commercial Sites", "Open Plot Perimeter"],
    },
    {
      title: "Barbed Wire Fencing in Chengalpattu",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed wire fencing is an economical and effective solution for agricultural lands, farms, open plots, industrial properties, and large boundary areas.",
      details: "It provides a physical barrier around the property while helping define clear boundaries and deter unauthorized access. JFencing uses suitable fencing materials and professional installation methods to provide durable barbed wire fencing solutions tailored to property size and boundary requirements.",
      benefits: ["Maximum Cost Efficiency", "High Deterrent Barbed Strands", "Ideal for Extensive Land Boundaries"],
      applications: ["Agricultural Lands & Farms", "Vacant Plot Demarcation", "Industrial Park Perimeters", "Rural Layout Boundaries"],
    },
    {
      title: "Concertina Coil Fencing in Chengalpattu",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Concertina coil fencing is designed for properties that require enhanced perimeter security. It is commonly used around industrial facilities, warehouses, factories, restricted areas, infrastructure facilities, and other high-security locations.",
      details: "JFencing provides concertina coil fencing solutions with proper installation and structural support. The fencing can be customized according to existing wall/fence boundaries and specific security requirements in Mahindra World City and Maraimalai Nagar industrial belts.",
      benefits: ["Maximum Anti-Intrusion Deterrent", "High-Tensile Razor Steel Wire", "Ideal for Factory & Warehouse Perimeters"],
      applications: ["Industrial Facilities", "Warehouses & Logistics Yards", "Restricted Government Compounds", "Infrastructure & Construction Sites"],
    },
    {
      title: "PVC Chain Link Fencing in Chengalpattu",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "PVC chain link fencing provides a durable and visually appealing alternative to traditional chain link fencing. Its protective coating helps improve resistance to outdoor conditions and makes it suitable for various residential, commercial, agricultural, and recreational applications.",
      details: "JFencing provides PVC chain link fencing solutions based on property requirements, desired height, and boundary layout. Our fencing contractors in Chengalpattu ensure proper installation to provide a stable and long-lasting fencing structure.",
      benefits: ["Corrosion-Resistant Polymer Layer", "Modern Aesthetic Appearance", "Zero Rust Maintenance"],
      applications: ["Gated Communities & Villas", "Parks & Playgrounds", "Commercial Premises", "Agricultural Estates"],
    },
    {
      title: "RCC Cement Post Fencing in Chengalpattu",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "RCC cement posts provide strong structural support for different fencing systems. They can be used with chain link fencing, barbed wire fencing, and other boundary fencing applications.",
      details: "JFencing supplies and installs RCC cement posts based on fencing design, property requirements, and ground conditions. Proper post spacing, concrete anchoring, and mechanical tensioning help provide long-term stability to the overall fencing structure.",
      benefits: ["Pre-Stressed Concrete Strength", "High Weather & Ground Resistance", "Long-Term Boundary Alignment"],
      applications: ["Farmland Support Pillars", "Chain Link Anchor Posts", "Barbed Wire Line Posts", "Permanent Property Line Markers"],
    },
    {
      title: "Rock Stone Fencing in Chengalpattu",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Rock stone fencing is a natural and durable fencing option, particularly suitable for agricultural lands, farms, rural properties, estates, and areas where a strong natural boundary is preferred.",
      details: "JFencing provides rock stone fencing solutions designed according to property layout and boundary requirements. The natural appearance of rock stone complements agricultural and rural environments while offering solid lifetime stability.",
      benefits: ["Natural Heavy-Duty Granite Strength", "Zero Maintenance Requirement", "Ideal for Rural Boundaries & Estates"],
      applications: ["Agricultural Farmlands", "Farmhouse Compounds", "Estate Boundaries", "Natural Rustic Layouts"],
    },
  ];

  const importancePoints = [
    { title: "Define Boundaries Clearly", desc: "Establishes permanent, legally compliant boundary markers to protect land from encroachment.", icon: "fa-map-location-dot" },
    { title: "Prevent Unauthorized Access", desc: "Acts as a strong physical barrier preventing trespassers and unauthorized entry.", icon: "fa-user-shield" },
    { title: "Protect Agricultural Lands", desc: "Keeps cattle, stray animals, and pests from damaging crops and plantations.", icon: "fa-wheat-awn" },
    { title: "Secure Industrial Properties", desc: "Safeguards factory premises, machinery, raw materials, and storage yards.", icon: "fa-building-shield" },
    { title: "Protect Open Plots & Vacant Land", desc: "Ensures vacant plots in expanding suburban corridors remain secure and untouched.", icon: "fa-vector-square" },
    { title: "Improve Perimeter Security", desc: "Combines high-tensile wire and razor coils to create an active security defense.", icon: "fa-shield-halved" },
    { title: "Protect Construction Sites", desc: "Encloses ongoing construction projects to protect equipment, building materials, and site workers.", icon: "fa-helmet-safety" },
    { title: "Secure Warehouses & Commercials", desc: "Provides heavy-duty perimeter fencing for commercial hubs and logistics parks.", icon: "fa-warehouse" },
    { title: "Reduce Risk of Boundary Disputes", desc: "Eliminates land disputes with neighboring property owners through clear physical markers.", icon: "fa-handshake-angle" },
  ];

  const chengalpattuAreas = [
    "Chengalpattu Town",
    "Tambaram Corridor",
    "Guduvanchery",
    "Maraimalai Nagar",
    "Mahindra World City",
    "Singaperumal Koil",
    "Potheri",
    "Urapakkam",
    "Vandalur",
    "Thiruporur",
    "Kelambakkam",
    "Madurantakam",
  ];

  const qualityMaterials = [
    { name: "Quality Chain Link Mesh", detail: "Heavy GI & PVC Coated Diamond Woven Mesh" },
    { name: "High-Tensile Barbed Wire", detail: "Dual-Strand Galvanized Sharp Barbed Wire" },
    { name: "Concertina Razor Coils", detail: "High-Deterrent Anti-Climb Spiral Steel Coils" },
    { name: "PVC-Coated Wire Mesh", detail: "UV-Stabilized Weatherproof Polymer Coating" },
    { name: "RCC Cement Posts", detail: "Heavy Pre-Stressed Reinforced Concrete Pillars" },
    { name: "Supporting Accessories", detail: "Corrosion-Resistant Tension Wires, Stiffeners & Brackets" },
    { name: "Quality Binding Materials", detail: "Heavy-Gauge Galvanized Fastener Wire & Fittings" },
  ];

  const trustPillars = [
    { title: "Experienced Fencing Team", desc: "Our skilled team understands different fencing requirements and site conditions in Chengalpattu.", icon: "fa-user-check" },
    { title: "Customized Solutions", desc: "We recommend fencing systems based on property size, application, and specific security requirements.", icon: "fa-sliders" },
    { title: "Quality Materials", desc: "We use suitable, corrosion-resistant fencing materials to support long-term durability and performance.", icon: "fa-shield-halved" },
    { title: "Professional Installation", desc: "Our team focuses on proper measurements, post placement, alignment, grouting, and tensioning.", icon: "fa-compass-drafting" },
    { title: "Transparent Pricing", desc: "We provide clear itemized quotations based on actual project specifications with no hidden charges.", icon: "fa-tag" },
    { title: "Reliable Service", desc: "We aim to complete fencing projects efficiently on schedule while maintaining installation quality.", icon: "fa-award" },
  ];

  const chengalpattuFaqs = [
    {
      question: "Who are the best fencing contractors in Chengalpattu?",
      answer: "JFencing is one of the most trusted fencing contractors in Chengalpattu. We bring 10+ years of dedicated experience, skilled installation crews, high-quality materials, transparent pricing, and complete coverage across Guduvanchery, Maraimalai Nagar, Mahindra City, and all surrounding areas.",
    },
    {
      question: "What fencing is best for industrial & commercial properties in Chengalpattu?",
      answer: "Concertina Coil Fencing combined with Chain Link or PVC-coated mesh is ideal for factories, warehouses, and industrial parks in Mahindra City and Maraimalai Nagar for maximum perimeter anti-intrusion security.",
    },
    {
      question: "Which fencing is suitable for agricultural lands and vacant plots in Chengalpattu?",
      answer: "Barbed Wire Fencing and Chain Link Fencing with RCC cement posts offer the most cost-effective and durable solution for securing agricultural farmlands and vacant plots in Chengalpattu.",
    },
    {
      question: "How do I get a free site inspection and quote in Chengalpattu?",
      answer: "Simply contact our Chengalpattu team via phone or WhatsApp at +91 9790418440 or submit an online quote request. Our site engineers will visit your location for boundary measurement and provide an itemized quote.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Chengalpattu`,
          description: chengalpattuData.description,
          url: `${siteConfig.domain}/locations/chengalpattu`,
          telephone: chengalpattuData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: chengalpattuData.address,
            addressLocality: "Chengalpattu",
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
                Chengalpattu Industrial & Suburban Hub
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Chengalpattu</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Trusted Fencing Experts in Chengalpattu for Agricultural, Industrial & Residential Properties Across Guduvanchery, Maraimalai Nagar, Mahindra City, Singaperumal Koil, Potheri & Surrounding Belts.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Chengalpattu" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${chengalpattuData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Chengalpattu Team: {chengalpattuData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={chengalpattuData.heroImage}
                  alt="Fencing Contractors in Chengalpattu"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Chengalpattu Region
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
            CHENGALPATTU FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Trusted Fencing Experts in Chengalpattu for Agricultural, Industrial & Residential Properties
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Chengalpattu is experiencing rapid growth across residential developments, industrial zones, agricultural lands, commercial properties, warehouses, and infrastructure projects. With developing areas such as <strong className="text-gray-900">Guduvanchery, Maraimalai Nagar, Mahindra City, Singaperumal Koil, Potheri, Urapakkam, Vandalur, and surrounding regions</strong>, the need for reliable boundary protection is increasing.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the trusted Fencing Contractors in Chengalpattu</strong>, providing complete fencing solutions for agricultural lands, industrial properties, residential layouts, commercial buildings, warehouses, open plots, and construction sites. We provide strong, durable, and professionally installed fencing systems designed to meet different property and security requirements.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN CHENGALPATTU */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN ADVANTAGES
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing as Your Fencing Contractors in Chengalpattu?
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Choosing the right fencing contractor is important for ensuring proper installation, durability, and long-term boundary protection. JFencing provides customized fencing solutions based on property size, site conditions, and specific requirements.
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
      </section>

      {/* 4. COMPLETE FENCING SERVICES IN CHENGALPATTU */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            COMPLETE SERVICES RANGE
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Complete Fencing Services in <span className="text-brand-orange">Chengalpattu</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            JFencing provides a complete range of fencing services for residential, agricultural, commercial, and industrial properties across Chengalpattu. Our team helps customers select suitable fencing systems based on property type, security requirements, boundary size, and budget.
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
                      <span>Get Chengalpattu Site Quote</span>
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
                      <span>Chengalpattu Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS IMPORTANT IN CHENGALPATTU */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CRITICAL BENEFIT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Important in Chengalpattu
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Chengalpattu continues to experience development across industrial, residential, agricultural, and commercial sectors. Proper fencing helps property owners establish clear boundaries and protect their land and infrastructure.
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

      {/* 6. AREAS WE SERVE IN CHENGALPATTU */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CORRIDOR COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Chengalpattu
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            JFencing provides fencing services across Chengalpattu and surrounding growth areas:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {chengalpattuAreas.map((area, idx) => (
            <div
              key={idx}
              className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs hover:border-brand-orange hover:shadow-md transition-all flex items-center gap-3 group"
            >
              <div className="w-8 h-8 rounded-xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xs group-hover:bg-brand-orange group-hover:text-white transition-colors shrink-0">
                <i className="fas fa-location-dot" />
              </div>
              <span className="text-xs font-extrabold text-brand-dark group-hover:text-brand-orange transition-colors">
                Fencing Contractors in {area}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* RECENT PROJECTS SHOWCASE */}
      <Projects />

      {/* 7. QUALITY MATERIALS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange text-white flex items-center justify-center text-xl shadow-md">
              <i className="fas fa-boxes-stacked" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-brand-dark">Quality Materials for Long-Lasting Fencing</h3>
              <p className="text-xs text-gray-500 font-medium">Selected for durability, outdoor exposure, and long-term security performance in Chengalpattu</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
            The quality of fencing materials plays an important role in the durability and performance of any fencing system. JFencing focuses on using suitable and reliable materials for every fencing project.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {qualityMaterials.map((mat, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#fafaf7] border border-gray-200 flex items-start gap-3">
                <i className="fas fa-shield-halved text-brand-orange text-base mt-0.5" />
                <div>
                  <h4 className="text-sm font-extrabold text-brand-dark">{mat.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">{mat.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHY PROPERTY OWNERS TRUST JFENCING */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <i className="fas fa-award text-brand-orange" />
            PROVEN REGIONAL TRUST
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark leading-tight">
            Why Property Owners Trust <span className="text-brand-orange">JFencing</span> in Chengalpattu
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            JFencing focuses on providing practical fencing solutions that combine quality materials, professional installation, and dependable service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustPillars.map((tp, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
                <i className={`fas ${tp.icon}`} />
              </div>
              <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
                {tp.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                {tp.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <i className="fas fa-circle-question text-brand-orange" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Frequently Asked Questions – Chengalpattu
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Chengalpattu.
          </p>
        </div>

        <div className="space-y-4">
          {chengalpattuFaqs.map((faq, index) => (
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

      {/* 10. CUSTOMER TRUST HIGHLIGHT & FINAL CTA BANNER MATCHING IMAGE DESIGN */}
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
              Guaranteed Perimeter Security for Your Property in Chengalpattu
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From small residential boundary plots to sprawling 50-acre agricultural estates & industrial compounds, our site engineers ensure exact wire alignment, strong post footing, and anti-tamper security.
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
              href={`tel:${chengalpattuData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Chengalpattu</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Chengalpattu fencing specialists are ready to visit your site, provide land measurements, and recommend the best cost-effective fencing design.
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
                  href={`tel:${chengalpattuData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Chengalpattu Team: {chengalpattuData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Chengalpattu fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${chengalpattuData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {chengalpattuData.contactPhone}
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
                      href={`https://wa.me/${chengalpattuData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Chengalpattu,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Chengalpattu & All Surrounding Corridors</span>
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
