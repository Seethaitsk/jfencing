import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const dharmapuriData = locationsData.find((l) => l.slug === "dharmapuri") || {
  name: "Dharmapuri",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Dharmapuri District, Tamil Nadu",
  description: "JFencing is a trusted name among Fencing Contractors in Dharmapuri, offering complete fencing solutions for agricultural lands, farmhouses, industrial sites, commercial properties, residential plots, and open lands across Dharmapuri district.",
  heroImage: "/images/locations/dharmapuri/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Dharmapuri - Chain Link, Barbed Wire & Concertina Coil",
  description: "JFencing is a trusted name among Fencing Contractors in Dharmapuri, offering complete fencing solutions for agricultural lands, mango farm orchards, industrial sites, commercial, and residential properties across Dharmapuri District.",
  path: "/locations/dharmapuri",
  image: dharmapuriData?.heroImage || "/images/locations/dharmapuri/bn1.jpg",
});

export default function DharmapuriLocationPage() {
  const whyChooseItems = [
    { title: "10+ Years of Industry Experience", desc: "Proven expertise executing boundary fencing for mango orchards, agricultural lands, and industrial compounds across Tamil Nadu.", icon: "fa-award" },
    { title: "High-Quality Fencing Materials", desc: "Heavy hot-dip galvanized wire mesh, UV-coated PVC chain link, sharp barbed wire, and pre-stressed RCC posts.", icon: "fa-shield-halved" },
    { title: "Skilled Installation Team", desc: "Dedicated field technicians ensuring accurate post alignment, deep ground anchoring, and high wire tensioning.", icon: "fa-user-gear" },
    { title: "Customized Fencing Solutions", desc: "Tailored wire mesh height, post spacing, barb count, and support pillar types for your specific land topography.", icon: "fa-sliders" },
    { title: "Affordable Pricing Structure", desc: "Direct factory-direct rates with transparent per-foot cost breakdowns and zero hidden installation charges.", icon: "fa-calculator" },
    { title: "Timely Project Completion", desc: "Fast site deployment executing up to 500+ linear feet of fencing installation daily without delays.", icon: "fa-clock-rotate-left" },
    { title: "Service Across Dharmapuri District", desc: "Full coverage across Dharmapuri Town, Harur, Pennagaram, Palacode, Pappireddipatti, Karimangalam, Morappur, and surrounding areas.", icon: "fa-map-location-dot" },
    { title: "Free Site Inspection & Consultation", desc: "Doorstep perimeter measurement and technical guidance by experienced fencing engineers.", icon: "fa-clipboard-check" },
    { title: "Reliable Long-Term Support", desc: "Comprehensive structural alignment checks and maintenance guidance for decades of property protection.", icon: "fa-headset" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Dharmapuri",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain Link Fencing in Dharmapuri is widely used for residential layouts, industrial areas, schools, warehouses, and commercial properties. It provides strong boundary protection while maintaining visibility.",
      details: "In agricultural zones like Harur and Palacode, chain link fencing protects farmland and mango groves while maintaining clear line-of-sight. In residential layouts and commercial compounds in Dharmapuri town, it provides durable security against trespassing. Manufactured using high-grade hot-dip galvanized wire for maximum rust resistance.",
      benefits: ["Strong & Durable Structure", "Cost-Effective Security Solution", "Low Maintenance & Long-Lasting"],
      applications: ["Dharmapuri Town Layouts", "Harur & Palacode Farmlands", "Schools & Warehouses", "Commercial Property Compounds"],
    },
    {
      title: "Barbed Wire Fencing in Dharmapuri",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed Wire Fencing in Dharmapuri is one of the most popular choices for agricultural lands, mango farms, and open plots. It helps prevent trespassing and protects farming investments.",
      details: "This fencing system is extensively installed in mango cultivation belts, livestock grazing lands, and open agricultural plots in Harur, Pennagaram, Pappireddipatti, and Karimangalam. It provides an effective barrier against wild animals, cattle intrusion, and illegal land encroachment at minimal cost.",
      benefits: ["Affordable Fencing Solution", "Ideal for Agricultural Lands & Mango Farms", "Quick Installation & Minimal Maintenance"],
      applications: ["Harur Mango Orchards", "Pennagaram Agricultural Belts", "Pappireddipatti Farmlands", "Open Plot Boundary Protection"],
    },
    {
      title: "Concertina Coil Fencing in Dharmapuri",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "For high-security requirements, Concertina Coil Fencing in Dharmapuri is used in factories, warehouses, industrial sites, and restricted areas. It provides strong protection against unauthorized entry.",
      details: "Industrial compounds and storage godowns across Dharmapuri rely on Concertina Razor Coils installed over wall tops or chain link frames. The high-tensile spring steel and razor-sharp barbs create an unscalable anti-climb barrier that deters unauthorized intrusion.",
      benefits: ["High-Level Security Barrier", "Strong Intrusion Deterrent", "Durable Galvanized Spring Material"],
      applications: ["Industrial Factories & Warehouses", "Granite & Mining Units", "Government Facilities", "High-Security Storage Yards"],
    },
    {
      title: "PVC Chain Link Fencing in Dharmapuri",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "PVC Chain Link Fencing in Dharmapuri offers enhanced protection against rust and corrosion while improving the appearance of fencing systems. It is suitable for residential and commercial properties.",
      details: "The inner galvanized core is coated with a tough UV-stabilized polymer layer, offering an attractive green or black finish that resists weather elements and soil moisture. Highly recommended for farmhouses, residential gated compounds, and commercial premises.",
      benefits: ["Attractive Modern Finishing", "Rust-Resistant Polymer Coating", "Long Lifespan & Low Maintenance"],
      applications: ["Dharmapuri Farmhouses", "Gated Villa Layouts", "Commercial Office Grounds", "School & College Campuses"],
    },
    {
      title: "RCC Cement Posts in Dharmapuri",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "We supply strong RCC Cement Posts in Dharmapuri that provide excellent support for all types of fencing structures.",
      details: "Pre-stressed concrete pillars reinforced with high-tensile steel rebars provide high flexural strength and weather resistance. Essential for supporting multi-strand barbed wire and heavy chain link mesh in agricultural soil and rocky terrain across Dharmapuri.",
      benefits: ["High Structural Flexural Strength", "Weather & Termite Resistance", "Strong Cost-Effective Foundation"],
      applications: ["Agricultural Land Fencing", "Mango Grove Boundaries", "Industrial Security Walls", "Property Demarcation"],
    },
    {
      title: "Rock Stone Fencing in Dharmapuri",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Rock Stone Fencing in Dharmapuri is ideal for agricultural lands and large rural properties. It provides a natural and highly durable boundary solution.",
      details: "Utilizing solid natural granite pillars quarried locally, rock stone fencing offers permanent structural stability with virtually zero long-term maintenance. Highly suitable for hilly terrain in Pappireddipatti, Harur Hills, and Pennagaram.",
      benefits: ["Solid Natural Granite Pillar Strength", "Zero Maintenance Lifetime", "Natural Rustic Boundary Appearance"],
      applications: ["Harur & Palacode Hilly Farmlands", "Rural Agricultural Estates", "Large Open Plots", "Plantation Compound Boundaries"],
    },
  ];

  const dharmapuriAreas = [
    "Fencing Contractors in Dharmapuri Town",
    "Fencing Contractors in Harur",
    "Fencing Contractors in Pennagaram",
    "Fencing Contractors in Palacode",
    "Fencing Contractors in Pappireddipatti",
    "Fencing Contractors in Karimangalam",
    "Fencing Contractors in Nallampalli",
    "Fencing Contractors in Morappur",
    "Fencing Contractors in Bommidi",
    "Fencing Contractors in Kadathur",
    "Fencing Contractors in Papparapatti",
    "Fencing Contractors in Marandahalli",
    "Fencing Contractors in Harur Hills",
    "Fencing Contractors in Palacode Hills",
    "Fencing Contractors in Dharmapuri Rural",
    "Fencing Contractors in Pennagaram Hills",
  ];

  const qualityMaterials = [
    { name: "Chain Link Mesh", detail: "Heavy GI & PVC Coated Diamond Woven Mesh" },
    { name: "Barbed Wire", detail: "Dual-Strand Galvanized Sharp Barbed Wire" },
    { name: "Concertina Coils", detail: "Razor-Sharp Spiral Anti-Climb Coils" },
    { name: "PVC-Coated Mesh", detail: "UV-Stabilized Weatherproof Polymer Coating" },
    { name: "RCC Cement Posts", detail: "Pre-Stressed Heavy Reinforced Concrete Pillars" },
    { name: "Rock Stone Supports", detail: "Solid Natural Granite & Stone Pillars" },
    { name: "Galvanized Steel Components", detail: "Corrosion-Resistant Tension Wires & Brackets" },
  ];

  const propertyTypeSolutions = [
    { title: "Agricultural Lands", desc: "Protect farms, mango orchards, crop fields, and plantations in Harur & Palacode from animal damage and trespassing.", icon: "fa-wheat-awn" },
    { title: "Industrial Properties", desc: "Secure factories, warehouses, manufacturing units, and mining compounds with high-strength fencing.", icon: "fa-building-shield" },
    { title: "Residential Properties", desc: "Enhance safety, privacy, and clear property boundary definition for homes and layouts.", icon: "fa-house-lock" },
    { title: "Commercial Properties", desc: "Protect shops, office buildings, and business establishments with professional secure fencing.", icon: "fa-store" },
    { title: "Farmhouses", desc: "Safeguard farmhouse boundaries while maintaining the aesthetic appeal of rural spaces.", icon: "fa-[#fde8e8]" },
    { title: "Open Plots & Layouts", desc: "Prevent land encroachment and unauthorized activities on vacant plots across Dharmapuri.", icon: "fa-map-location-dot" },
  ];

  const dharmapuriFaqs = [
    {
      question: "Which fencing is best for agricultural land in Dharmapuri?",
      answer: "For agricultural properties, Barbed Wire Fencing in Dharmapuri and Chain Link Fencing in Dharmapuri are among the most preferred options. They provide effective boundary protection, help prevent unauthorized access, and are cost-effective for large farmland areas.",
    },
    {
      question: "Which fencing offers maximum security?",
      answer: "Concertina Coil Fencing in Dharmapuri offers the highest level of security and is widely used for industrial sites, warehouses, government properties, and restricted zones. Its sharp coil design acts as a strong deterrent against trespassing.",
    },
    {
      question: "Do you provide installation and materials?",
      answer: "Yes, JFencing provides complete fencing solutions, including high-quality fencing materials, RCC posts, accessories, and professional installation services. Our team ensures proper setup for long-lasting durability and protection.",
    },
    {
      question: "How long does fencing installation take?",
      answer: "The installation duration depends on factors such as the size of the property, fencing type, terrain conditions, and project requirements. Most residential and commercial fencing projects can be completed within a few days after site assessment.",
    },
    {
      question: "Do you serve outside Dharmapuri?",
      answer: "Yes, JFencing serves customers not only in Dharmapuri but also across all major districts of Tamil Nadu. We provide fencing installation, maintenance, and customized fencing solutions throughout the state.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Dharmapuri`,
          description: dharmapuriData.description,
          url: `${siteConfig.domain}/locations/dharmapuri`,
          telephone: dharmapuriData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: dharmapuriData.address,
            addressLocality: "Dharmapuri",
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
                Dharmapuri Agricultural & Industrial Zone
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Dharmapuri</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Professional Fencing Solutions for Agricultural Farmlands, Mango Orchards, Industrial Estates, Commercial Hubs, and Residential Layouts Across Dharmapuri District.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Dharmapuri" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${dharmapuriData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Dharmapuri Team: {dharmapuriData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={dharmapuriData.heroImage}
                  alt="Fencing Contractors in Dharmapuri"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Dharmapuri District
                  </span>
                  <span className="text-xs font-extrabold text-brand-orange bg-white px-3 py-1.5 rounded-lg shadow-md">
                    Orchard & Farm Security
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
            Complete Fencing Solutions for Agricultural, Industrial & Residential Properties in Dharmapuri
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Dharmapuri is one of Tamil Nadu’s key agricultural districts, well known for mango cultivation, farming activities, livestock rearing, and steadily growing industrial and residential developments. With increasing land value and expanding infrastructure, securing properties with strong and reliable fencing has become essential for farmers, landowners, and businesses.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is a trusted name among Fencing Contractors in Dharmapuri</strong>, offering complete fencing solutions for agricultural lands, farmhouses, industrial sites, commercial properties, residential plots, and open lands across <strong className="text-gray-900">Dharmapuri Town, Harur, Pennagaram, Palacode, Pappireddipatti, Karimangalam, Nallampalli, Morappur</strong>, and surrounding areas.
            </p>
            <p>
              We specialize in delivering durable fencing systems that ensure long-term protection, clear boundary marking, and cost-effective security solutions. Whether it is farmland protection or industrial perimeter security, our fencing solutions are designed to match your exact requirements.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN DHARMAPURI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN EXPERTISE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing as Your Fencing Contractors in Dharmapuri?
          </h2>
          <p className="text-gray-600 text-sm">
            As experienced Fencing Contractors in Dharmapuri, we understand local land conditions and provide fencing systems that perform exceptionally well in both agricultural and semi-urban environments.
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

      {/* 4. COMPLETE FENCING SERVICES IN DHARMAPURI */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            OUR CORE DHARMAPURI SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Services Offered in <span className="text-brand-orange">Dharmapuri</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            JFencing provides complete fencing solutions for different property types and security needs across Dharmapuri district.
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
                        Dharmapuri Applications & Key Highlights:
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
                      <span>Get Dharmapuri Site Quote</span>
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
                      <span>Dharmapuri Service Unit</span>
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
            Fencing Solutions for Every Property Type in Dharmapuri
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Dharmapuri district consists of agricultural lands, plantations, livestock farms, residential areas, and growing industrial developments. Proper fencing is essential to protect property investments and avoid land-related issues.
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

      {/* 6. AREAS WE SERVE IN DHARMAPURI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            LOCAL DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Dharmapuri
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing provides professional fencing installation across Dharmapuri district. Whether you are searching for Fencing Contractors in Harur, Pennagaram, Palacode, or Pappireddipatti, we deliver reliable fencing solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {dharmapuriAreas.map((area, idx) => (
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
              <p className="text-xs text-gray-500 font-medium">The durability of fencing depends on material quality. JFencing uses premium materials to ensure strong and long-lasting performance.</p>
            </div>
          </div>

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
            Why Property Owners Trust <span className="text-brand-orange">JFencing</span> in Dharmapuri
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
            JFencing has become a preferred choice for farmers, landowners, industrial clients, and residential customers by delivering reliable fencing solutions with professional workmanship across Dharmapuri district.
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
            <div className="text-[11px] text-gray-500 font-medium">Dharmapuri Site Visits</div>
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
              Guaranteed Perimeter Security for Your Property in Dharmapuri
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From small residential boundary plots to sprawling mango orchards and industrial compounds, our site engineers ensure exact wire alignment, strong post footing, and anti-tamper security.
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
              href={`tel:${dharmapuriData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
            Frequently Asked Questions – Dharmapuri
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing installation, material suitability, and property security in Dharmapuri District.
          </p>
        </div>

        <div className="space-y-4">
          {dharmapuriFaqs.map((faq, index) => (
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
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Dharmapuri</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Looking for reliable Fencing Contractors in Dharmapuri? JFencing provides complete fencing solutions including Chain Link Fencing, Barbed Wire Fencing, Concertina Coil Fencing, PVC Chain Link Fencing, RCC Cement Posts, and Rock Stone Fencing. Contact our team today for a free site inspection and customized quotation.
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
                  href={`tel:${dharmapuriData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Dharmapuri Team: {dharmapuriData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Dharmapuri fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Direct Hotline</span>
                    <a href={`tel:${dharmapuriData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {dharmapuriData.contactPhone}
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
                      href={`https://wa.me/${dharmapuriData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Dharmapuri,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Dharmapuri Town & All Surrounding Taluks</span>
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
