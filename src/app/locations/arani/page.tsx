import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const araniData = locationsData.find((l) => l.slug === "arani") || {
  name: "Arani",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Arani, Tiruvannamalai District, Tamil Nadu",
  description: "Looking for reliable Fencing Contractors in Arani for your property? We provide professional fencing solutions for agricultural lands, residential properties, commercial spaces, industrial premises, open plots, and other boundary requirements across Arani.",
  heroImage: "/images/locations/arani/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Arani - Chain Link, Barbed Wire & Concertina Coil",
  description: "Looking for reliable Fencing Contractors in Arani? We provide professional fencing solutions for agricultural lands, residential, commercial, industrial properties & open plots across Arani.",
  path: "/locations/arani",
  image: araniData?.heroImage || "/images/locations/arani/bn1.jpg",
});

export default function AraniLocationPage() {
  const whyChooseItems = [
    { title: "Quality Fencing Materials", desc: "Selection of high-grade hot-dip galvanized wire, UV-stabilized PVC mesh, high-tensile barbed wire, and heavy pre-stressed RCC cement posts.", icon: "fa-shield-halved" },
    { title: "Professional Installation", desc: "Proper installation by experienced technical crews to maintain structural stability, correct tensioning, and perfect boundary alignment.", icon: "fa-user-gear" },
    { title: "Customized Fencing Solutions", desc: "Custom fencing systems designed based on property layout, boundary dimensions, fencing height, security requirements, and budget.", icon: "fa-sliders" },
    { title: "Solutions for Different Properties", desc: "Suitable for small residential plots, independent villas, commercial spaces, factory compounds, and sprawling agricultural farmlands.", icon: "fa-building-shield" },
    { title: "Durable Boundary Protection", desc: "Practical fencing systems built for long-term boundary security, weather resistance, anti-rust performance, and minimal maintenance.", icon: "fa-award" },
    { title: "10+ Years Contractor Experience", desc: "Proven track record executing perimeter security solutions across agricultural, commercial, and residential sectors in Tamil Nadu.", icon: "fa-clock-rotate-left" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Arani",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Chain Link Fencing in Arani is a practical and versatile fencing option for residential, agricultural, commercial, and industrial properties. It provides a defined boundary while maintaining visibility and airflow.",
      details: "Our Chain Link Fencing in Arani is customized in different heights, wire gauges, and mesh sizes based on property requirements. It is widely used across residential layouts, agricultural farmlands, open plots, industrial premises, commercial buildings, schools, institutions, and gardens.",
      benefits: ["Versatile & Airflow Friendly", "Available in Multi-Gauge Options", "Ideal for Plots, Farms & Schools"],
      applications: ["Residential Properties", "Agricultural Lands", "Open Plots & Layouts", "Industrial & Commercial Premises", "Schools & Recreational Grounds"],
    },
    {
      title: "Barbed Wire Fencing in Arani",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Barbed Wire Fencing in Arani is an economical and effective solution for securing large boundaries. It is commonly used for agricultural lands, farms, plantations, open plots, and property boundaries.",
      details: "Our Barbed Wire Fencing in Arani helps establish a clear property boundary while providing an additional physical security barrier against cattle straying and unauthorized entry. It can be installed using RCC cement posts or other suitable support structures depending on site requirements.",
      benefits: ["Maximum Cost Efficiency", "High Deterrent Barbed Strands", "Ideal for Large Farm Boundaries"],
      applications: ["Agricultural Lands & Farms", "Plantations & Paddy Fields", "Vacant Land Boundaries", "Rural Layout Perimeter Marking"],
    },
    {
      title: "Concertina Coil Fencing in Arani",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "For properties requiring a higher level of perimeter protection, Concertina Coil Fencing in Arani provides an effective security barrier.",
      details: "Concertina Coil Fencing is suitable for industrial facilities, warehouses, restricted areas, construction sites, and other locations where enhanced anti-intrusion security is required. Our Concertina Coil Fencing services in Arani are planned according to perimeter layout and specific security requirements.",
      benefits: ["High Security Anti-Climb Barrier", "Heavy-Duty Razor Coil Wire", "Maximum Anti-Intrusion Deterrent"],
      applications: ["Industrial Facilities & Factories", "Warehouses & Storage Yards", "Restricted Commercial Sites", "Construction Project Boundaries"],
    },
    {
      title: "PVC Chain Link Fencing in Arani",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "PVC Chain Link Fencing in Arani offers a combination of durability and appearance. The PVC coating provides an additional protective layer that enhances weather resistance.",
      details: "This fencing is suitable for properties where both functionality and visual appeal are important. Our PVC Chain Link Fencing in Arani can be used for residential properties, gardens, agricultural areas, commercial spaces, and other modern boundary applications.",
      benefits: ["Corrosion-Resistant Polymer Layer", "Aesthetic Modern Appearance", "Zero Rust Maintenance"],
      applications: ["Residential Villas & Compounds", "Gardens & Parks", "Commercial Hubs", "Agricultural Estates"],
    },
    {
      title: "RCC Cement Posts for Fencing in Arani",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "Strong support posts are essential for creating a stable and durable fencing structure. We provide RCC Cement Posts in Arani for different fencing applications.",
      details: "RCC posts can be used with suitable fencing materials for agricultural land, residential boundaries, open plots, and commercial and industrial properties. Proper post positioning, concrete grouting, and installation help maintain the strength and alignment of the fencing.",
      benefits: ["Pre-Stressed Heavy Concrete", "High Flexural Ground Stability", "All-Weather Long-Term Durability"],
      applications: ["Farmland Support Pillars", "Chain Link Anchor Posts", "Barbed Wire Line Posts", "Permanent Property Markers"],
    },
    {
      title: "Rock Stone Fencing in Arani",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Rock Stone Fencing in Arani provides a strong and natural-looking boundary solution. It is suitable for properties where a durable boundary combined with an attractive appearance is required.",
      details: "Our Rock Stone Fencing services in Arani can be customized according to the property's boundary design and overall requirements, offering natural strength and traditional boundary elegance for rural and semi-urban lands.",
      benefits: ["Natural Granite Pillar Strength", "Traditional Aesthetic Appeal", "Lifetime Structural Stability"],
      applications: ["Rural Farmland Boundaries", "Estate Compound Enclosures", "Hill-Side Land Protection", "Rustic Property Markers"],
    },
  ];

  const propertyTypeSolutions = [
    {
      title: "Agricultural Land Fencing",
      desc: "Agricultural properties often have large boundaries that require durable and economical fencing. We offer Barbed Wire Fencing, Chain Link Fencing, and RCC Cement Posts to define boundaries and protect crops, plantations, and livestock.",
      icon: "fa-wheat-awn",
    },
    {
      title: "Residential Fencing Contractors",
      desc: "Residential properties require fencing that provides security while complementing property appearance. Suitable for independent houses, villas, residential plots, and farmhouses focusing on privacy, security, durability, and aesthetics.",
      icon: "fa-house-lock",
    },
    {
      title: "Commercial Fencing Services",
      desc: "Commercial properties require secure and clearly defined boundaries. We provide commercial fencing for offices, business premises, commercial plots, institutions, and warehouses based on size, perimeter, and security needs.",
      icon: "fa-store",
    },
    {
      title: "Industrial Fencing Contractors",
      desc: "Industrial properties require stronger perimeter protection due to equipment, size, and security needs. We offer Chain Link, Barbed Wire, and Concertina Coil Fencing for factories, warehouses, and industrial plots.",
      icon: "fa-building-shield",
    },
    {
      title: "Open Plots & Vacant Lands",
      desc: "Open plots require clearly defined boundaries to prevent unauthorized access and encroachment. Barbed wire and chain link fencing provide cost-effective and practical coverage for large open land areas.",
      icon: "fa-map-location-dot",
    },
    {
      title: "Farmhouses & Large Estates",
      desc: "Secure farmhouse compounds and private rural holdings with customized chain link or rock stone fencing systems that combine safety, longevity, and high visual appeal.",
      icon: "fa-shield-halved",
    },
  ];

  const processSteps = [
    { num: "01", title: "Site Assessment", desc: "We evaluate property layout, boundary dimensions, soil terrain, and site conditions." },
    { num: "02", title: "Requirement Analysis", desc: "Based on property type and required security level, we identify suitable fencing options." },
    { num: "03", title: "Fencing Type Selection", desc: "We guide you in selecting chain link, barbed wire, concertina coil, PVC chain link, or RCC posts." },
    { num: "04", title: "Boundary Preparation", desc: "Site is prepared before installation, marking boundaries and identifying post hole positions." },
    { num: "05", title: "Fencing Installation", desc: "Posts and fencing materials are installed with exact alignment, grouting, and mechanical tensioning." },
    { num: "06", title: "Final Inspection", desc: "The completed fence is checked to ensure structural strength, alignment, and proper finishing." },
  ];

  const araniAreas = [
    "Fencing Contractors in Arani Town",
    "Fencing Contractors in Kosapalayam",
    "Fencing Contractors in Saidapet",
    "Fencing Contractors in Kannamangalam",
    "Fencing Contractors in Devikapuram",
    "Fencing Contractors in Kalambur",
    "Fencing Contractors in Polur Road",
    "Fencing Contractors in Cheyyar Road",
    "Fencing Contractors in Meyyur",
    "Fencing Contractors in West Arani",
    "Fencing Contractors in East Arani",
    "Fencing Contractors in Sevoor",
    "Fencing Contractors in Mullandrum",
    "Fencing Contractors in Agrapalayam",
    "Fencing Contractors in Sathanoor",
    "Fencing Contractors in Tajpura",
  ];

  const araniFaqs = [
    {
      question: "Who are the best fencing contractors in Arani?",
      answer: "The right fencing contractor should have experience with different fencing systems, use quality materials, and provide professional installation. JFencing brings 10+ years of dedicated experience across Tamil Nadu with transparent pricing and professional execution in Arani.",
    },
    {
      question: "What fencing is best for agricultural land in Arani?",
      answer: "Barbed Wire Fencing and Chain Link Fencing with RCC cement posts are commonly suitable for agricultural properties in Arani. The right option depends on the land size, security requirements, boundary conditions, and budget.",
    },
    {
      question: "How much does fencing cost in Arani?",
      answer: "Fencing cost in Arani depends on the fencing type, total boundary length, height, material quality, number of posts, site conditions, and installation requirements. A project-specific site assessment is recommended for an accurate estimate.",
    },
    {
      question: "Do you provide fencing installation in Arani?",
      answer: "Yes, professional fencing installation in Arani is provided for agricultural, residential, commercial, industrial, and open-plot properties based on the selected fencing system.",
    },
    {
      question: "Which fencing is suitable for industrial properties?",
      answer: "Chain Link Fencing, Barbed Wire Fencing, and Concertina Coil Fencing can be considered for industrial properties depending on the required level of perimeter security.",
    },
    {
      question: "Can I get fencing for a large agricultural property?",
      answer: "Yes. Fencing solutions can be planned for large agricultural properties based on total boundary length, terrain, fencing type, post spacing, and security requirements.",
    },
    {
      question: "Do you provide customized fencing solutions in Arani?",
      answer: "Yes. Fencing can be customized according to the property's boundary dimensions, fencing height, material gauge requirements, security needs, and budget.",
    },
    {
      question: "How can I get a quote for fencing in Arani?",
      answer: "Contact our fencing team with your property details and fencing requirements. Based on project specifications, a suitable fencing solution and quotation will be discussed.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Arani`,
          description: araniData.description,
          url: `${siteConfig.domain}/locations/arani`,
          telephone: araniData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: araniData.address,
            addressLocality: "Arani",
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
                Arani Agricultural & Commercial Hub
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Arani</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Professional Fencing Solutions for Agricultural Farmlands, Residential Layouts, Commercial Spaces, Industrial Premises, and Open Plots Across Arani.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Arani" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${araniData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Arani Team: {araniData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={araniData.heroImage}
                  alt="Fencing Contractors in Arani"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Arani District Region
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
            ARANI FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Professional Boundary & Perimeter Security Solutions Across Arani
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Looking for reliable <strong className="text-gray-900">Fencing Contractors in Arani</strong> for your property? We provide professional fencing solutions for agricultural lands, residential properties, commercial spaces, industrial premises, open plots, and other boundary requirements across Arani. Our fencing services are planned according to the property layout, security requirements, fencing type, and budget.
            </p>
            <p>
              As an experienced fencing company in Arani, we provide different types of fencing, including <strong className="text-gray-900">Chain Link Fencing, Barbed Wire Fencing, Concertina Coil Fencing, PVC Chain Link Fencing, RCC Cement Posts, and Rock Stone Fencing</strong>. Our team focuses on proper installation, durable materials, and practical fencing solutions that provide reliable boundary protection.
            </p>
            <p>
              Whether you need fencing for a farm, house, vacant plot, factory, warehouse, commercial property, or large agricultural land, our fencing services in Arani can be customized according to your specific requirements. We assist property owners across key areas such as <strong className="text-gray-900">Arani Town, Kosapalayam, Saidapet, Kannamangalam, Devikapuram, Kalambur, Polur Road, and Cheyyar Road</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE OUR FENCING CONTRACTORS IN ARANI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            WHY CHOOSE US
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose Our Fencing Contractors in Arani?
          </h2>
          <p className="text-gray-600 text-sm">
            Choosing an experienced fencing contractor in Arani makes a significant difference in the quality, durability, and overall performance of your fencing system.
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

      {/* 4. COMPLETE FENCING SERVICES IN ARANI */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            CORE FENCING SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Services Offered in <span className="text-brand-orange">Arani</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            We offer a complete range of fencing solutions for properties with different security and boundary requirements across Arani.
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
                      <span>Get Arani Site Quote</span>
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
                      <span>Arani Installation Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PROPERTY TYPE SOLUTIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            TAILORED SOLUTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Solutions for Different Properties in Arani
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            From small residential plots to large agricultural farmlands and industrial compounds, our fencing services in Arani are customized according to your specific property requirements.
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

      {/* 6. INSTALLATION PROCESS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            SYSTEMATIC PROCESS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Our Fencing Installation Process in Arani
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            We follow a structured 6-step approach to provide efficient, durable, and precisely aligned fencing installation in Arani.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((step, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/40 transition-all space-y-3 relative group">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-brand-orange">{step.num}</span>
                <div className="w-8 h-8 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xs group-hover:bg-brand-orange group-hover:text-white transition-colors">
                  <i className="fas fa-check" />
                </div>
              </div>
              <h3 className="text-base font-extrabold text-brand-dark">{step.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. HOW TO CHOOSE RIGHT FENCING & COST FACTORS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* How to choose */}
            <div className="space-y-4">
              <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
                GUIDE FOR PROPERTY OWNERS
              </div>
              <h3 className="text-2xl font-black text-brand-dark">How to Choose the Right Fencing in Arani?</h3>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                The right fencing depends on property purpose, required security level, boundary size, location, and budget:
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700 font-medium">
                <li className="flex items-start gap-2.5">
                  <i className="fas fa-seedling text-brand-orange mt-1 text-xs shrink-0" />
                  <span><strong>For agricultural land:</strong> Barbed Wire Fencing or Chain Link Fencing with RCC posts is recommended.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fas fa-house text-brand-orange mt-1 text-xs shrink-0" />
                  <span><strong>For residential properties:</strong> Chain Link Fencing, PVC Chain Link, or Rock Stone Fencing suit privacy and aesthetics.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fas fa-industry text-brand-orange mt-1 text-xs shrink-0" />
                  <span><strong>For industrial properties:</strong> Chain Link, Barbed Wire, or Concertina Coil Fencing for high perimeter security.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="fas fa-vector-square text-brand-orange mt-1 text-xs shrink-0" />
                  <span><strong>For open plots:</strong> Barbed Wire or Chain Link Fencing for clear boundary definition at economic cost.</span>
                </li>
              </ul>
            </div>

            {/* Fencing Cost */}
            <div className="space-y-4 bg-[#fafaf7] p-6 rounded-2xl border border-gray-200">
              <div className="inline-block bg-brand-dark text-white text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
                COST ESTIMATION
              </div>
              <h3 className="text-2xl font-black text-brand-dark">Fencing Cost in Arani</h3>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                The cost of fencing in Arani depends on several factors, including fencing type, total boundary length, fencing height, material quality, number of posts, site conditions, and installation requirements.
              </p>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                For this reason, fencing prices can vary from one property to another. A proper site assessment helps determine the exact materials and installation requirements needed.
              </p>
              <div className="pt-2">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-5 py-3 shadow-md inline-flex items-center gap-2">
                  <i className="fas fa-calculator" />
                  <span>Get Customized Arani Quote</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. AREAS WE SERVE IN ARANI */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            LOCAL ARANI COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Contractors Serving Arani and Nearby Areas
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            We provide professional fencing solutions for customers in Arani and surrounding agricultural, residential, commercial, and industrial areas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {araniAreas.map((area, idx) => (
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

      {/* RECENT PROJECTS COMPONENT */}
      <Projects />

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <i className="fas fa-circle-question text-brand-orange" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Frequently Asked Questions – Arani
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Arani.
          </p>
        </div>

        <div className="space-y-4">
          {araniFaqs.map((faq, index) => (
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
              Guaranteed Perimeter Security for Your Property in Arani
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From small residential boundary plots to sprawling agricultural estates, our site engineers ensure exact wire alignment, strong post footing, and anti-tamper security.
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
              href={`tel:${araniData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Arani</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Arani fencing specialists are ready to visit your site, provide land measurements, and recommend the best cost-effective fencing design.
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
                  href={`tel:${araniData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Arani Team: {araniData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Arani fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${araniData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {araniData.contactPhone}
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
                      href={`https://wa.me/${araniData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Arani,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Arani Town & All Surrounding Areas</span>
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
