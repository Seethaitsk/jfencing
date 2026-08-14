import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const cuddaloreData = locationsData.find((l) => l.slug === "cuddalore") || {
  name: "Cuddalore",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Cuddalore District, Tamil Nadu",
  description: "JFencing is a trusted name among Fencing Contractors in Cuddalore, providing complete fencing solutions designed for long-term durability, coastal weather resistance, and high-performance security across Cuddalore district.",
  heroImage: "/images/locations/cuddalore/bn6.png",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Cuddalore - Chain Link, Barbed Wire & Concertina Coil",
  description: "JFencing is a trusted name among Fencing Contractors in Cuddalore, offering complete fencing solutions for agricultural, industrial, commercial, and residential properties across Cuddalore District.",
  path: "/locations/cuddalore",
  image: cuddaloreData?.heroImage || "/images/locations/cuddalore/bn6.png",
});

export default function CuddaloreLocationPage() {
  const whyChooseItems = [
    { title: "10+ Years of Fencing Industry Experience", desc: "Proven track record executing perimeter security across coastal, agricultural, and industrial sectors in Tamil Nadu.", icon: "fa-award" },
    { title: "Premium Quality Fencing Materials", desc: "Heavy hot-dip GI wire, UV-stabilized PVC mesh, high-tensile barbed wire, and pre-stressed RCC cement posts.", icon: "fa-shield-halved" },
    { title: "Skilled Installation Team with Field Expertise", desc: "In-house technical workers specialized in post alignment, ground excavation, and high-tension wire weaving.", icon: "fa-user-gear" },
    { title: "Customized Fencing Solutions", desc: "Tailored fence height, wire gauge thickness, post spacing, and top barb configurations for every property type.", icon: "fa-sliders" },
    { title: "Affordable Pricing for All Property Types", desc: "Direct factory pricing with detailed per-foot break-ups and zero hidden installation charges.", icon: "fa-calculator" },
    { title: "Timely Project Completion & Professional Execution", desc: "Fast site mobilization executing up to 500+ linear feet of fence installation daily.", icon: "fa-clock-rotate-left" },
    { title: "Service Coverage Across Entire Cuddalore District", desc: "Serving Cuddalore Town, Neyveli, Panruti, Chidambaram, Vadalur, Vriddhachalam, Kurinjipadi, Parangipettai, and all surrounding regions.", icon: "fa-map-location-dot" },
    { title: "Free Site Inspection & Technical Consultation", desc: "Doorstep perimeter measurement and terrain evaluation by expert fencing engineers.", icon: "fa-clipboard-check" },
    { title: "Reliable After-Sales Support & Maintenance Guidance", desc: "Comprehensive structural alignment checks and coastal anti-corrosion maintenance advice for decades of stability.", icon: "fa-headset" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Cuddalore",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain Link Fencing in Cuddalore is one of the most widely used fencing systems due to its flexibility, strength, and cost-effectiveness. It is extensively used in industrial estates, residential layouts, schools, colleges, sports grounds, commercial complexes, and agricultural lands.",
      details: "In industrial regions such as Neyveli surroundings and SIPCOT-linked zones, chain link fencing is used to secure large perimeters while allowing visibility and air circulation. In residential layouts, it provides clear boundary marking and enhances security. In agricultural lands, it protects crops and prevents encroachment. The durability of chain link fencing depends on material quality, galvanization process, and proper installation technique. JFencing uses high-grade galvanized steel mesh that ensures long-term resistance against rust and coastal environmental conditions.",
      benefits: ["High Durability & Flexibility", "Ideal for Neyveli & SIPCOT Zones", "Protects Farmlands & Residential Layouts"],
      applications: ["Neyveli Industrial Belts", "Chidambaram Educational Hubs", "Panruti & Kurinjipadi Farmlands", "Residential Layouts & Parks"],
    },
    {
      title: "Barbed Wire Fencing in Cuddalore",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed Wire Fencing in Cuddalore is one of the most cost-effective fencing solutions for agricultural and rural properties. It is widely preferred by farmers due to its ability to cover large land areas at minimal cost while providing effective boundary protection.",
      details: "This fencing system is commonly used in paddy fields, sugarcane farms, coconut plantations, cashew farms, and large open agricultural lands in Panruti, Chidambaram, Kurinjipadi, and surrounding belts. It prevents cattle intrusion, wildlife damage, and unauthorized access to farmland. Barbed wire fencing is also widely used for boundary marking in undeveloped plots and rural expansion areas where large perimeter coverage is required.",
      benefits: ["Maximum Cost Efficiency", "Cattle & Wildlife Deterrence", "Ideal for Cashew & Sugarcane Groves"],
      applications: ["Panruti Cashew Plantations", "Kurinjipadi Paddy Fields", "Chidambaram Coconut Farms", "Open Farmland Boundaries"],
    },
    {
      title: "Concertina Coil Fencing in Cuddalore",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "For properties requiring high-security protection, Concertina Coil Fencing in Cuddalore is the most reliable solution. It is widely used in industrial zones, warehouses, chemical plants, government facilities, and restricted areas.",
      details: "This fencing system acts as a strong physical barrier against intrusion and unauthorized access. It is commonly installed in high-risk zones where security cannot be compromised. Industrial establishments in Neyveli and surrounding zones prefer concertina coil fencing due to its durability, strength, and long-term protection capability.",
      benefits: ["Maximum Anti-Intrusion Deterrence", "High Cut & Tamper Resistance", "Ideal for Mining & Industrial Plants"],
      applications: ["Neyveli Mining Compounds", "Cuddalore Port Logistics Yards", "Chemical & Fertilizer Units", "Restricted Government Zones"],
    },
    {
      title: "PVC Chain Link Fencing in Cuddalore",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "PVC Chain Link Fencing in Cuddalore is an advanced fencing solution that provides enhanced protection against rust, corrosion, and environmental damage. It is widely used in residential communities, educational institutions, commercial buildings, and modern infrastructure projects.",
      details: "This fencing type is preferred in urban and semi-urban regions where aesthetics and durability are equally important. The PVC coating improves appearance while increasing lifespan and reducing maintenance requirements. It is especially suitable for coastal districts like Cuddalore, where humidity and moisture levels are consistently high.",
      benefits: ["Weatherproof Coastal Polymer Coating", "Modern Architectural Appearance", "Ideal for High-Humidity Saline Air"],
      applications: ["Chidambaram Campus Grounds", "Cuddalore Town Villa Layouts", "Resorts & Coastal Properties", "Gated Residential Estates"],
    },
    {
      title: "RCC Cement Posts in Cuddalore",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "RCC Cement Posts in Cuddalore are essential structural components that provide strong support for fencing systems. They are widely used in both agricultural and industrial fencing projects.",
      details: "These posts offer high durability and stability, especially in coastal soil conditions and high-moisture environments. They ensure proper alignment and long-term strength for chain link and barbed wire fencing systems. JFencing ensures precise installation techniques for RCC posts to guarantee long-lasting structural performance.",
      benefits: ["Pre-Stressed Heavy Concrete", "High Flexural & Ground Stability", "Impervious to Saline Corrosion"],
      applications: ["Farmland Boundaries", "Neyveli Industrial Walls", "Wire Tension Support", "Permanent Land Markers"],
    },
    {
      title: "Rock Stone Fencing in Cuddalore",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Rock Stone Fencing in Cuddalore is a traditional and highly durable fencing method commonly used in rural agricultural areas. It is widely used for large farmland boundaries, rural properties, and coastal agricultural zones.",
      details: "This fencing system provides natural strength and permanent boundary protection with minimal maintenance requirements. It is ideal for uneven terrain and long-term agricultural land protection. Farmers prefer rock stone fencing for its durability, stability, and resistance to environmental conditions.",
      benefits: ["Natural Granite Pillar Strength", "Zero Maintenance Lifetime", "Ideal for Rural & Uneven Land"],
      applications: ["Vriddhachalam & Vadalur Agro", "Rural Boundary Markers", "Large Farmland Compounds", "Rustic Estate Enclosures"],
    },
  ];

  const cuddaloreAreas = [
    "Fencing Contractors in Cuddalore Town",
    "Fencing Contractors in Neyveli",
    "Fencing Contractors in Panruti",
    "Fencing Contractors in Chidambaram",
    "Fencing Contractors in Kurinjipadi",
    "Fencing Contractors in Vadalur",
    "Fencing Contractors in Vriddhachalam",
    "Fencing Contractors in Bhuvanagiri",
    "Fencing Contractors in Parangipettai",
    "Fencing Contractors in Kattumannarkoil",
    "Fencing Contractors in Tittakudi",
    "Fencing Contractors in Mangalampet",
    "Fencing Contractors in Veppur",
    "Fencing Contractors in Pennadam",
    "Fencing Contractors in Nellikuppam",
    "Fencing Contractors in C. Mutlur",
    "Fencing Contractors in Killai",
    "Fencing Contractors in Srimushnam",
    "Fencing Contractors in Kumaratchi",
    "Fencing Contractors in Melbhuvanagiri",
  ];

  const qualityMaterials = [
    { name: "Chain Link Mesh", detail: "Heavy GI & PVC Coated Diamond Woven Mesh" },
    { name: "High-Tensile Barbed Wire", detail: "Dual-Strand Galvanized Sharp Barbed Wire" },
    { name: "Concertina Razor Coils", detail: "High-Deterrent Anti-Climb Spiral Coils" },
    { name: "PVC-Coated Mesh", detail: "UV-Stabilized Weatherproof Coastal Polymer Coating" },
    { name: "RCC Cement Posts", detail: "Heavy Pre-Stressed Reinforced Concrete Pillars" },
    { name: "Rock Stone Supports", detail: "Durable Natural Granite & Stone Pillars" },
    { name: "Galvanized Steel Components", detail: "Corrosion-Resistant Tension Wires & Brackets" },
  ];

  const propertyTypeSolutions = [
    { title: "Agricultural Lands", desc: "Protect crops, plantations, and farming investments in Panruti & Chidambaram with strong boundary systems.", icon: "fa-wheat-awn" },
    { title: "Industrial Properties", desc: "Secure factories, warehouses, and mining units in Neyveli with high-security fencing.", icon: "fa-building-shield" },
    { title: "Commercial Properties", desc: "Protect shops, offices, and business establishments from unauthorized access.", icon: "fa-store" },
    { title: "Residential Properties", desc: "Ensure safety, privacy, and clear boundary definition for homes and gated layouts.", icon: "fa-house-lock" },
    { title: "Farmhouses & Estates", desc: "Secure large farmhouse properties and surrounding land areas in coastal zones.", icon: "fa-[#fde8e8]" },
    { title: "Open Plots & Layouts", desc: "Prevent encroachment and maintain proper land ownership clarity.", icon: "fa-map-location-dot" },
  ];

  const cuddaloreFaqs = [
    {
      question: "Which fencing is best for agricultural land in Cuddalore?",
      answer: "Barbed Wire Fencing in Cuddalore and Chain Link Fencing in Cuddalore are commonly preferred for agricultural lands because they provide strong boundary protection at an affordable cost and are suitable for large farming areas.",
    },
    {
      question: "Which fencing provides the highest security for industrial properties?",
      answer: "Concertina Coil Fencing in Cuddalore is the best option for industrial and high-security areas. It offers strong protection against intrusion and is widely used in factories, warehouses, and restricted zones.",
    },
    {
      question: "Do you provide complete fencing installation services in Cuddalore?",
      answer: "Yes, JFencing provides complete fencing services in Cuddalore including material supply, site inspection, design recommendation, and professional installation for all property types.",
    },
    {
      question: "What type of fencing is suitable for residential properties?",
      answer: "Chain Link Fencing in Cuddalore and PVC Chain Link Fencing in Cuddalore are ideal for residential properties as they provide safety, clear boundary marking, and a neat appearance with long-lasting durability.",
    },
    {
      question: "How long does fencing installation take in Cuddalore?",
      answer: "The installation time depends on land size, fencing type, and site conditions. Small residential projects may take a few days, while large industrial or agricultural fencing projects may take longer.",
    },
    {
      question: "Do you provide fencing for agricultural farms and plantations?",
      answer: "Yes, we provide fencing for all types of agricultural lands including paddy fields, coconut farms, cashew plantations, sugarcane fields, and open rural lands across Cuddalore district.",
    },
    {
      question: "Are your fencing materials suitable for coastal areas like Cuddalore?",
      answer: "Yes, all materials used by JFencing are designed to withstand coastal conditions such as humidity, salt exposure, and heavy rainfall, ensuring long-term durability.",
    },
    {
      question: "Do you offer site inspection before starting the fencing work?",
      answer: "Yes, we provide free site inspection and consultation in Cuddalore to understand the land conditions and recommend the most suitable fencing solution.",
    },
    {
      question: "Can fencing help prevent land encroachment?",
      answer: "Yes, proper fencing clearly defines property boundaries and significantly reduces the risk of land encroachment, disputes, and unauthorized access.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Cuddalore`,
          description: cuddaloreData.description,
          url: `${siteConfig.domain}/locations/cuddalore`,
          telephone: cuddaloreData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: cuddaloreData.address,
            addressLocality: "Cuddalore",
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
                Cuddalore Coastal & Industrial Zone
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Cuddalore</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Professional Fencing Solutions for Agricultural Farmlands, Neyveli Industrial Estates, Commercial Hubs, and Coastal Residential Properties Across Cuddalore District.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Cuddalore" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${cuddaloreData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Cuddalore Team: {cuddaloreData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={cuddaloreData.heroImage}
                  alt="Fencing Contractors in Cuddalore"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Cuddalore Coastal District
                  </span>
                  <span className="text-xs font-extrabold text-brand-orange bg-white px-3 py-1.5 rounded-lg shadow-md">
                    Coastal Weatherproof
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
            DISTRICT FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Complete Fencing Solutions Across Coastal, Agricultural & Industrial Belts in Cuddalore
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Cuddalore is one of Tamil Nadu’s most strategically important coastal districts, known for its strong agricultural base, industrial development, port connectivity, fishing economy, and rapidly expanding residential and commercial infrastructure. The district has a unique combination of coastal geography, fertile agricultural lands, industrial corridors, and developing urban centers, making it one of the most diverse regions in terms of land usage and infrastructure development.
            </p>
            <p>
              Over the last decade, Cuddalore has witnessed continuous growth in agriculture, industries, logistics, real estate, and commercial sectors. Areas such as <strong className="text-gray-900">Neyveli, Panruti, Chidambaram, Vadalur, Vriddhachalam, Kurinjipadi, and Parangipettai</strong> have seen a steady rise in land value, property development, and infrastructure expansion. With this rapid development, land protection has become extremely important for farmers, industries, and property owners.
            </p>
            <p>
              Agricultural lands in Cuddalore are highly productive and widely used for paddy cultivation, sugarcane farming, cashew plantations, coconut groves, and mixed crop farming. These lands require strong fencing systems to protect crops from animals, unauthorized entry, and land encroachment. At the same time, industrial areas such as <strong className="text-gray-900">Neyveli and surrounding zones</strong> require high-security fencing systems to protect factories, warehouses, mining operations, and restricted industrial zones.
            </p>
            <p>
              Residential development is also increasing across towns and semi-urban areas, where gated communities, housing layouts, apartments, and villas require proper boundary protection for safety and privacy. Commercial establishments along highways and town centers also require secure fencing systems for asset protection and property definition.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is a trusted name among Fencing Contractors in Cuddalore</strong>, providing complete fencing solutions designed for long-term durability, coastal weather resistance, and high-performance security. Our fencing systems are engineered to withstand moisture, humidity, salt exposure, and environmental wear typical of coastal regions like Cuddalore.
            </p>
            <p>
              We provide fencing solutions not just as installation work but as complete boundary protection systems. Every project is carefully planned after understanding soil conditions, land usage, security requirements, and long-term durability expectations. This ensures that every fencing structure delivers maximum strength and reliability over time.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN CUDDALORE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN EXPERTISE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing as Your Fencing Contractors in Cuddalore?
          </h2>
          <p className="text-gray-600 text-sm">
            As experienced Fencing Contractors in Cuddalore, we understand the region’s coastal environment, soil variations, agricultural demands, and industrial security requirements.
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
          <i className="fas fa-water text-brand-orange mr-2 text-base" />
          Our fencing solutions are specifically designed to perform effectively under high humidity, saline air exposure, and long-term outdoor conditions across Cuddalore district.
        </div>
      </section>

      {/* 4. COMPLETE FENCING SERVICES IN CUDDALORE */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            OUR CORE CUDDALORE SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Services Offered in <span className="text-brand-orange">Cuddalore</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            JFencing offers complete fencing solutions tailored for agricultural, industrial, residential, and commercial properties across Cuddalore district.
          </p>
        </div>

        {/* Stacked Cards Layout matching Homepage ServicesSection */}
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
                {/* Left Content Column (7 Cols) */}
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

                    {/* Key Applications & Highlights Badges */}
                    <div className="pt-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-dark block mb-2">
                        Cuddalore Applications & Key Highlights:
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
                      <span>Get Cuddalore Site Quote</span>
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

                {/* Right Image Column (5 Cols) */}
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
                      <span>Cuddalore Service Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PROPERTY TYPE SOLUTIONS & IMPORTANCE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROPERTY TYPE SOLUTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Solutions for Every Property Type in Cuddalore
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Cuddalore district consists of agricultural lands, industrial estates, residential developments, warehouses, coastal zones, and commercial establishments. Proper fencing plays a crucial role in protecting these assets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {propertyTypeSolutions.map((pt, idx) => (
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

      {/* 6. AREAS WE SERVE IN CUDDALORE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            LOCAL DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Cuddalore
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing provides complete fencing coverage across all major towns, rural zones, industrial corridors, and coastal agricultural belts in Cuddalore district.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {cuddaloreAreas.map((area, idx) => (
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

      {/* RECENT COMPLETED PROJECTS SHOWCASE */}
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
              <p className="text-xs text-gray-500 font-medium">Selected to withstand moisture, corrosion, salt exposure, and long-term environmental conditions in Cuddalore</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
            The strength and durability of any fencing system depend heavily on the quality of materials used. JFencing uses only industry-grade, high-durability materials that ensure long-term performance in coastal and rural environments.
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
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <i className="fas fa-certificate text-brand-orange" />
            PROVEN REGIONAL TRUST & EXCELLENCE
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-dark leading-tight">
            Why Property Owners Trust <span className="text-brand-orange">JFencing</span> in Cuddalore
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
            Over the years, JFencing has successfully completed fencing projects for farmers, industries, builders, and commercial developers across Cuddalore district with guaranteed durability and coastal anti-corrosion protection.
          </p>
        </div>

        {/* Key Performance Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-md text-center space-y-1 hover:border-brand-orange/40 transition-colors">
            <div className="text-3xl sm:text-4xl font-black text-brand-orange">1,500+</div>
            <div className="text-xs sm:text-sm font-extrabold text-brand-dark uppercase tracking-wider">Projects Completed</div>
            <div className="text-[11px] text-gray-500 font-medium">Across Tamil Nadu</div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-md text-center space-y-1 hover:border-brand-orange/40 transition-colors">
            <div className="text-3xl sm:text-4xl font-black text-brand-dark">10+ Years</div>
            <div className="text-xs sm:text-sm font-extrabold text-brand-dark uppercase tracking-wider">Field Experience</div>
            <div className="text-[11px] text-gray-500 font-medium">Fencing Specialization</div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-md text-center space-y-1 hover:border-brand-orange/40 transition-colors">
            <div className="text-3xl sm:text-4xl font-black text-brand-orange">100%</div>
            <div className="text-xs sm:text-sm font-extrabold text-brand-dark uppercase tracking-wider">Factory Direct</div>
            <div className="text-[11px] text-gray-500 font-medium">Zero Middleman Markup</div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-md text-center space-y-1 hover:border-brand-orange/40 transition-colors">
            <div className="text-3xl sm:text-4xl font-black text-brand-dark">24 Hours</div>
            <div className="text-xs sm:text-sm font-extrabold text-brand-dark uppercase tracking-wider">Response Time</div>
            <div className="text-[11px] text-gray-500 font-medium">Cuddalore Site Visits</div>
          </div>
        </div>

        {/* Trust Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-tag" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              Factory Direct Rates & Itemized Quotes
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              No hidden fees or unexpected costs. We provide crystal-clear per-foot quotes for materials, RCC posts, and labor installation.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-shield-halved" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              Heavy Anti-Corrosion GI & PVC Coating
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Specially engineered to withstand coastal humidity, saline air exposure, and heavy monsoon rains in Cuddalore.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-user-gear" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              In-House Certified Installation Crews
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              We never subcontract. Our dedicated technicians execute precise post anchoring, ground leveling, and mechanical wire tensioning.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-compass-drafting" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              Custom Engineering for Every Land Type
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Tailored configurations for Panruti cashew plantations, Neyveli industrial compounds, and Chidambaram educational sites.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-bolt" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              Rapid Mobilization & Fast Execution
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Capable of completing up to 500+ linear feet per day, securing your property boundary without project delays.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-handshake-angle" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              Free Site Survey & Structural Warranty
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Free doorstep terrain assessment and long-term structural alignment assurance for complete peace of mind.
            </p>
          </div>
        </div>

        {/* Customer Trust Highlight Banner */}
        <div className="bg-gradient-to-r from-brand-dark via-[#1e232a] to-brand-dark text-white p-7 sm:p-10 rounded-3xl border border-white/10 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-xs" />
                ))}
              </div>
              <span>Trusted Local Service Guarantee</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Guaranteed Perimeter Security for Your Property in Cuddalore
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From small residential boundary plots to sprawling industrial compounds and agricultural estates, our site engineers ensure exact wire alignment, strong post footing, and anti-tamper security.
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
              href={`tel:${cuddaloreData.contactPhone.replace(/[^0-9+]/g, "")}`}
              className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
            >
              <i className="fas fa-phone-volume text-brand-orange mr-2" />
              <span>Call Specialist</span>
            </a>
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <i className="fas fa-circle-question text-brand-orange" />
            GOT QUESTIONS?
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Frequently Asked Questions – Cuddalore
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing installation, material suitability, and property security in Cuddalore District.
          </p>
        </div>

        <div className="space-y-4">
          {cuddaloreFaqs.map((faq, index) => (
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

      {/* 10. FINAL CTA */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-brand-dark text-white p-8 sm:p-12 lg:p-16 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                READY TO SECURE YOUR LAND?
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Cuddalore</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Looking for reliable Fencing Contractors in Cuddalore? JFencing provides complete fencing solutions including Chain Link Fencing, Barbed Wire Fencing, Concertina Coil Fencing, PVC Chain Link Fencing, RCC Cement Posts, and Rock Stone Fencing. Contact our team today for a free site inspection and customized quotation.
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
                  href={`tel:${cuddaloreData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Cuddalore Team: {cuddaloreData.contactPhone}</span>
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

            {/* Right Contact / Quick Assistance Card */}
            <div className="lg:col-span-5 bg-white text-brand-dark p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-2xl space-y-6">
              <div className="space-y-2 border-b border-gray-100 pb-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-brand-orange tracking-wider">Instant Assistance</span>
                  <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Site Engineers Active
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-brand-dark">Direct Consultation</h3>
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Cuddalore fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Direct Hotline</span>
                    <a href={`tel:${cuddaloreData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {cuddaloreData.contactPhone}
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
                      href={`https://wa.me/${cuddaloreData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Cuddalore,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Regional Service Area</span>
                    <span className="text-xs font-extrabold text-brand-dark block">Cuddalore Town & All Surrounding Taluks</span>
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
