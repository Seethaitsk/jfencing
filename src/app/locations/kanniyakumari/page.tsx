import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const kanniyakumariData = locationsData.find((l) => l.slug === "kanniyakumari")!;

export const metadata = constructSEO({
  title: "Fencing Contractors in Kanniyakumari - Chain Link, Barbed Wire & Concertina Coil",
  description: "JFencing is one of the most trusted Fencing Contractors in Kanniyakumari, offering complete fencing solutions across Nagercoil, Marthandam, Kuzhithurai, Thuckalay, Colachel, and Kanyakumari town.",
  path: "/locations/kanniyakumari",
  image: kanniyakumariData?.heroImage || "/images/locations/kanniyakumari/bn1.jpg",
});

export default function KanniyakumariLocationPage() {
  const whyChooseItems = [
    { title: "10+ Years of Experience in Coastal Projects", desc: "Proven expertise executing perimeter security across coastal, agricultural, and commercial sectors in Tamil Nadu.", icon: "fa-award" },
    { title: "High-Quality Rust-Resistant Materials", desc: "Heavy hot-dip GI wire, UV-stabilized PVC mesh, high-tensile barbed wire, and anti-corrosive concrete posts.", icon: "fa-shield-halved" },
    { title: "Skilled Installation Team with Field Expertise", desc: "In-house technical workers specialized in coastal soil anchoring, post grouting, and mechanical wire tensioning.", icon: "fa-user-gear" },
    { title: "Customized Solutions for Coastal Conditions", desc: "Tailored fence height, wire gauge thickness, post spacing, and polymer coatings built for saline air resistance.", icon: "fa-sliders" },
    { title: "Affordable Pricing with Transparent Estimates", desc: "Direct factory pricing with detailed break-ups and zero hidden installation charges.", icon: "fa-calculator" },
    { title: "Timely Project Completion Across District", desc: "Fast site mobilization capable of completing up to 500 linear feet of fence installation daily.", icon: "fa-clock-rotate-left" },
    { title: "Service Coverage Across Kanniyakumari Region", desc: "Serving Nagercoil, Marthandam, Kuzhithurai, Thuckalay, Colachel, Kanyakumari Town, and surrounding taluks.", icon: "fa-map-location-dot" },
    { title: "Free Site Inspection and Consultation", desc: "Doorstep perimeter measurement and terrain evaluation by expert fencing engineers.", icon: "fa-clipboard-check" },
    { title: "Long-Term Durability & Maintenance Support", desc: "Comprehensive structural alignment checks and maintenance guidance for decades of stability.", icon: "fa-headset" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Kanniyakumari",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain Link Fencing in Kanniyakumari is widely used for agricultural lands, residential properties, schools, and commercial areas. It provides strong boundary protection while allowing ventilation and visibility.",
      details: "In coastal and rural regions, it is commonly used to protect coconut farms, rubber plantations, and open lands from encroachment and animal intrusion. Professional Fencing Contractors in Kanniyakumari ensure proper installation using galvanized materials suitable for coastal exposure.",
      benefits: ["High Visibility & Ventilation", "Economical Boundary Defense", "Ideal for Coconut & Rubber Plantations"],
      applications: ["Coconut Farms & Rubber Estates", "Residential Layouts", "Schools & Institutions", "Open Plot Protection"],
    },
    {
      title: "Barbed Wire Fencing in Kanniyakumari",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed Wire Fencing in Kanniyakumari is a cost-effective solution widely used in agricultural and rural areas. It is commonly used for coconut farms, banana plantations, and large open lands.",
      details: "It helps prevent unauthorized access, animal entry, and boundary disputes while covering large areas at minimal cost. Barbed wire fencing provides reliable physical deterrents against cattle straying and land encroachment in rural farmlands.",
      benefits: ["Maximum Cost Efficiency", "Cattle & Stray Animal Protection", "Ideal for Extensive Agro Farmlands"],
      applications: ["Banana & Coconut Plantations", "Rubber & Spice Estates", "Paddy Fields", "Large Rural Boundaries"],
    },
    {
      title: "Concertina Coil Fencing in Kanniyakumari",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Concertina Coil Fencing in Kanniyakumari is a high-security fencing system used in sensitive locations such as government properties, warehouses, institutions, and restricted areas.",
      details: "It provides strong physical protection and is ideal for properties that require maximum security against intrusion. Designed with high-tensile helical steel razor wire, it acts as a permanent physical and visual anti-climb barrier.",
      benefits: ["Maximum Anti-Intrusion Deterrent", "High-Tensile Razor Steel Wire", "Ideal for Government & Commercial Warehouses"],
      applications: ["Government Facilities", "Warehouses & Storage Yards", "Institutional Campuses", "Restricted Security Compounds"],
    },
    {
      title: "PVC Chain Link Fencing in Kanniyakumari",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "PVC Chain Link Fencing in Kanniyakumari is ideal for residential and commercial properties where both appearance and durability are important.",
      details: "The PVC coating provides protection against rust and salt corrosion, making it highly suitable for coastal regions like Kanniyakumari. It is widely preferred for gated communities, oceanfront resorts, educational campuses, and modern urban layouts.",
      benefits: ["Coastal Salt & Rust Resistance", "Modern Aesthetic Appearance", "Ideal for Coastal Resorts, Villas & Campuses"],
      applications: ["Gated Communities & Villas", "Oceanfront Resorts & Hotels", "Educational Campuses", "Parks & Commercial Compounds"],
    },
    {
      title: "RCC Cement Post Fencing in Kanniyakumari",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "RCC Cement Posts in Kanniyakumari provide strong structural support for fencing systems.",
      details: "These posts are highly durable and suitable for coastal soil conditions, ensuring long-term stability. Pre-stressed concrete pillars resist moisture absorption, coastal ground dampness, and strong ocean winds, giving permanent support to chain link and barbed wire fencing.",
      benefits: ["Pre-Stressed Reinforced Strength", "Resists Coastal Damp Soil", "Long-Term Structural Stability"],
      applications: ["Farmland & Plantation Boundaries", "Coastal Plot Layouts", "High-Tension Wire Support", "Permanent Land Markers"],
    },
    {
      title: "Rock Stone Fencing in Kanniyakumari",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Rock Stone Fencing in Kanniyakumari is widely used in rural agricultural areas.",
      details: "It provides natural boundary protection and long-lasting durability with minimal maintenance requirements. Used heavily in coconut groves, hillside plantations, and traditional rural properties where natural granite rock pillars offer unmatched structural strength.",
      benefits: ["Natural Heavy-Duty Strength", "Zero Maintenance Requirement", "Ideal for Rural Plantations & Estates"],
      applications: ["Coconut & Rubber Estates", "Rural Farmlands", "Permanent Boundary Marks", "Natural Rustic Layouts"],
    },
  ];

  const kanniyakumariAreas = [
    "Fencing Contractors in Nagercoil",
    "Fencing Contractors in Marthandam",
    "Fencing Contractors in Kuzhithurai",
    "Fencing Contractors in Thuckalay",
    "Fencing Contractors in Colachel",
    "Fencing Contractors in Kanyakumari Town",
    "Fencing Contractors in Padmanabhapuram",
    "Fencing Contractors in Vilavancode",
    "Fencing Contractors in Killiyoor",
    "Fencing Contractors in Agastheeswaram",
  ];

  const qualityMaterials = [
    { name: "Chain Link Mesh", detail: "Heavy GI & PVC Coated Diamond Woven Mesh" },
    { name: "High-Tensile Barbed Wire", detail: "Dual-Strand Galvanized Sharp Barbed Wire" },
    { name: "Concertina Razor Coils", detail: "High-Deterrent Anti-Climb Spiral Coils" },
    { name: "PVC-Coated Wire Mesh", detail: "UV-Stabilized Weatherproof Polymer Coating" },
    { name: "RCC Cement Posts", detail: "Heavy Pre-Stressed Reinforced Concrete Pillars" },
    { name: "Rock Stone Supports", detail: "Durable Natural Granite & Stone Pillars" },
    { name: "Galvanized Steel Components", detail: "Corrosion-Resistant Tension Wires & Brackets" },
  ];

  const importancePoints = [
    {
      title: "Protect Against Coastal Encroachment",
      desc: "Establishes clear, legally compliant physical boundary markers to protect high-value plots, commercial spaces, and residential developments.",
      icon: "fa-map-location-dot",
    },
    {
      title: "Agricultural Crop & Plantation Defense",
      desc: "Secures coconut groves, rubber plantations, banana farms, and paddy fields from stray cattle and unauthorized entry.",
      icon: "fa-wheat-awn",
    },
    {
      title: "Resist Severe Coastal Corrosion",
      desc: "Protects fencing infrastructure from salt-laden ocean air, high humidity, and heavy monsoon rains with anti-rust coatings.",
      icon: "fa-shield-halved",
    },
    {
      title: "Residential & Tourism Safety",
      desc: "Enhances perimeter security and privacy for gated townships, beachfront resorts, villas, and educational campuses.",
      icon: "fa-house-lock",
    },
    {
      title: "Prevent Boundary Disputes",
      desc: "Eliminates land confusion and neighbor conflicts through permanent, structurally anchored boundary fencing.",
      icon: "fa-handshake-angle",
    },
    {
      title: "Asset Value Enhancement",
      desc: "Well-fenced coastal and commercial properties retain higher market valuation, clearer documentation, and lower maintenance costs.",
      icon: "fa-chart-line",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Kanniyakumari`,
          description: kanniyakumariData.description,
          url: `${siteConfig.domain}/locations/kanniyakumari`,
          telephone: kanniyakumariData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: kanniyakumariData.address,
            addressLocality: "Kanniyakumari",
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
                Kanniyakumari Coastal & Agricultural District
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Kanniyakumari</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Professional Fencing Solutions for Coastal, Agricultural, Residential, Commercial, and Institutional Properties Across Nagercoil, Marthandam, Kuzhithurai, Colachel, Thuckalay, and Kanyakumari Town.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Kanniyakumari" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${kanniyakumariData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Kanniyakumari Team: {kanniyakumariData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={kanniyakumariData.heroImage}
                  alt="Fencing Contractors in Kanniyakumari"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Kanniyakumari District
                  </span>
                  <span className="text-xs font-extrabold text-brand-orange bg-white px-3 py-1.5 rounded-lg shadow-md">
                    100% Coastal Resistant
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
            COASTAL FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Professional Fencing Solutions for Coastal, Agricultural & Urban Properties in Kanniyakumari
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Kanniyakumari is the southernmost district of India, known for its unique coastal geography, rich agricultural lands, tourism-driven economy, fishing communities, and steadily growing residential and commercial developments. The district is surrounded by the Arabian Sea, Indian Ocean, and Bay of Bengal convergence, making it a highly exposed coastal region where properties require strong and weather-resistant infrastructure solutions.
            </p>
            <p>
              Over the years, Kanniyakumari has seen continuous development in agriculture, tourism, education, transportation, and small-scale industries. Areas such as <strong className="text-gray-900">Nagercoil, Marthandam, Kuzhithurai, Colachel, Thuckalay, and Kanyakumari town</strong> have witnessed increasing land value, residential expansion, and commercial activity. With this growth, property protection has become essential for farmers, homeowners, business owners, and institutions.
            </p>
            <p>
              Agricultural activity is strong in Kanniyakumari district, with widespread cultivation of coconut, banana, rubber, paddy, and spice crops. These lands require durable fencing systems to protect crops from animal intrusion, prevent land encroachment, and clearly define boundaries. At the same time, coastal environmental conditions such as heavy rainfall, humidity, and salt-laden air demand corrosion-resistant fencing materials.
            </p>
            <p>
              Residential and commercial development is also increasing across major towns. Gated communities, individual houses, commercial buildings, schools, and tourism-related properties require fencing systems for safety, privacy, and controlled access. Coastal tourism zones also require secure fencing to manage visitor movement and protect private properties.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the most trusted Fencing Contractors in Kanniyakumari</strong>, providing complete fencing solutions designed specifically for coastal environments. Our fencing systems are engineered to withstand high humidity, heavy rainfall, salt corrosion, and strong coastal winds while maintaining long-term durability and strength.
            </p>
            <p>
              We offer end-to-end fencing services including site inspection, planning, material selection, customization, and professional installation. Every project is executed with precision to ensure strong boundary protection and long-lasting performance.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN KANNIYAKUMARI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN EXPERTISE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing as Your Fencing Contractors in Kanniyakumari?
          </h2>
          <p className="text-gray-600 text-sm">
            As experienced Fencing Contractors in Kanniyakumari, we understand the challenges of coastal environments and provide fencing systems specifically designed to resist corrosion, moisture damage, and weather impact.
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
          We understand coastal salt spray, monsoon humidity, and agricultural plantation needs in Kanniyakumari, engineering fencing systems designed to resist rust and perform effectively for decades.
        </div>
      </section>

      {/* 4. COMPLETE FENCING SERVICES IN KANNIYAKUMARI */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            OUR CORE KANNIYAKUMARI SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Complete Fencing Services in <span className="text-brand-orange">Kanniyakumari</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            JFencing offers a wide range of coastal-grade fencing solutions for agricultural farmlands, rubber estates, coconut groves, residential layouts, resorts, and commercial properties across Kanniyakumari district.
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
                        Kanniyakumari Applications & Key Highlights:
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
                      <span>Get Kanniyakumari Site Quote</span>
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
                      <span>Kanniyakumari Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS IMPORTANT IN KANNIYAKUMARI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CRITICAL BENEFIT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Important in Kanniyakumari
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Kanniyakumari district includes coastal lands, agricultural fields, residential developments, tourism zones, and commercial areas. Proper fencing is essential to protect properties from encroachment, animal intrusion, and environmental damage.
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

        <div className="bg-brand-dark text-white p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-lg font-black text-white">Protect Your Investment in Kanniyakumari</h4>
            <p className="text-xs text-gray-300">Without proper fencing, landowners face risks such as boundary disputes, crop damage, and property encroachment. A strong fencing system ensures safety and long-term asset protection.</p>
          </div>
          <Link href="/contact" className="btn-pill btn-pill-orange text-xs font-black shrink-0 px-6 py-3">
            Schedule Site Survey
          </Link>
        </div>
      </section>

      {/* 6. AREAS WE SERVE IN KANNIYAKUMARI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            LOCAL DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Kanniyakumari
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing provides complete fencing coverage across all major towns, coastal villages, agricultural zones, and commercial areas in Kanniyakumari district.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {kanniyakumariAreas.map((area, idx) => (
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
              <p className="text-xs text-gray-500 font-medium">Engineered to withstand salt air, heavy rainfall, and humid coastal weather conditions</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
            JFencing uses high-quality, rust-resistant, and weatherproof materials suitable for coastal environments. Our materials include Chain Link Mesh, Barbed Wire, Concertina Coils, PVC-Coated Mesh, RCC Cement Posts, Rock Stone Supports, and Galvanized Steel Components designed to withstand salt air and heavy rainfall conditions.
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
            Why Property Owners Trust <span className="text-brand-orange">JFencing</span> in Kanniyakumari
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
            JFencing has successfully completed fencing projects across agricultural, residential, commercial, and institutional properties in Kanniyakumari district. Our focus on coastal durability, strong materials, and professional execution makes us a trusted fencing provider.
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
            <div className="text-[11px] text-gray-500 font-medium">Kanniyakumari Site Visits</div>
          </div>
        </div>

        {/* Trust Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all">
              <i className="fas fa-tag" />
            </div>
            <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
              Factory Direct Rates & Transparent Estimates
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
              Built to withstand Kanniyakumari's intense ocean salt spray, heavy monsoon rains, and coastal humidity with 20+ years of durability.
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
              Custom Engineering for Coastal & Agro Lands
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Tailored configurations for rubber estates in Kuzhithurai, commercial hubs in Nagercoil, and beachfront resorts in Kanyakumari town.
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
              Guaranteed Perimeter Security for Your Property in Kanniyakumari
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From small residential boundary plots to sprawling 50-acre rubber plantations and oceanfront resorts, our site engineers ensure exact wire alignment, strong post footing, and anti-tamper security.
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
              href={`tel:${kanniyakumariData.contactPhone.replace(/[^0-9+]/g, "")}`}
              className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
            >
              <i className="fas fa-phone-volume text-brand-orange mr-2" />
              <span>Call Specialist</span>
            </a>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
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
                READY TO SECURE YOUR COASTAL LAND?
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Kanniyakumari</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Kanniyakumari fencing specialists are ready to visit your site, provide land measurements, and recommend the best coastal-grade fencing design.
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
                  href={`tel:${kanniyakumariData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Kanniyakumari Team: {kanniyakumariData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Kanniyakumari fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Direct Hotline</span>
                    <a href={`tel:${kanniyakumariData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {kanniyakumariData.contactPhone}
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
                      href={`https://wa.me/${kanniyakumariData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Kanniyakumari,%20I%20need%20a%20fencing%20quotation`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-black text-emerald-800 hover:underline"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1 text-center">
                  <span className="text-xs font-bold text-brand-dark block">Kanniyakumari Service Hub</span>
                  <p className="text-[11px] text-gray-500 leading-tight">Serving Nagercoil, Marthandam, Kuzhithurai, Thuckalay, Colachel & Kanyakumari Town</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
