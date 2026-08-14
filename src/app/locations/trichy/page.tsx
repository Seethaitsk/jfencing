import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const trichyData = locationsData.find((l) => l.slug === "trichy") || {
  name: "Trichy",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Tiruchirappalli District, Tamil Nadu",
  description: "Tiruchirappalli (Trichy) stands at the heart of Tamil Nadu, connecting major districts through its industrial, commercial, and transportation networks. It is home to large-scale industries in Thuvakudi SIDCO, educational institutions, busy residential zones like Srirangam and KK Nagar, and fertile agricultural regions.",
  heroImage: "/images/locations/trichy/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Trichy - Chain Link, Barbed Wire & Concertina Coil",
  description: "Strong, Reliable Fencing Solutions Across Trichy City, Thuvakudi SIDCO, Srirangam, KK Nagar, Manapparai, Lalgudi & Musiri.",
  path: "/locations/trichy",
  image: trichyData?.heroImage || "/images/locations/trichy/bn1.jpg",
});

export default function TrichyLocationPage() {
  const whyChooseItems = [
    { title: "Strong Industrial & Agro Expertise", desc: "Proven track record delivering heavy industrial & agricultural perimeter protection across Trichy district.", icon: "fa-clock-rotate-left" },
    { title: "High-Grade Climate Ready Materials", desc: "Heavy hot-dip galvanized wire, UV-stabilized PVC mesh, and pre-stressed concrete posts.", icon: "fa-shield-halved" },
    { title: "Customized Fencing per Land Usage", desc: "Fencing designs planned specifically for SIDCO industrial plants, residential plots, and farmlands.", icon: "fa-sliders" },
    { title: "Skilled Installation Team", desc: "Field-experienced site engineers delivering precise alignment, post grouting, and anti-tamper security.", icon: "fa-user-gear" },
    { title: "Cost-Effective Direct Factory Pricing", desc: "Transparent, itemized cost estimates structured to provide maximum value for any budget.", icon: "fa-tag" },
    { title: "Timely Project Execution", desc: "Mobilization team capable of rapidly completing large industrial perimeters and plot boundaries.", icon: "fa-bolt" },
    { title: "Service Across Trichy District", desc: "Complete regional coverage across Thuvakudi, Srirangam, KK Nagar, Manapparai, Lalgudi & Musiri.", icon: "fa-map-location-dot" },
    { title: "Free Site Evaluation & Survey", desc: "Free doorstep site inspection, soil terrain assessment, and boundary measurement.", icon: "fa-clipboard-check" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Trichy",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Used widely across residential layouts, schools, industries, and commercial buildings. It offers strong visibility with reliable protection.",
      details: "JFencing supplies and installs premium galvanized chain link fencing across Trichy. Built with customizable wire gauge options, height choices, and anti-corrosion hot-dip zinc coating.",
      benefits: ["Clear Visibility & Airflow", "Heavy Galvanized Steel Wire", "Ideal for Layout Plots, Schools & Industries"],
      applications: ["Residential Layouts", "Educational Institutions", "Commercial Premises", "Thuvakudi Industrial Grounds", "Open Land Plots"],
    },
    {
      title: "Barbed Wire Fencing in Trichy",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "A cost-effective solution for agricultural lands in Manapparai, Lalgudi, and Musiri regions, helping prevent trespassing and crop damage.",
      details: "High-tensile barbed wire fencing installed with sturdy pre-stressed RCC cement posts. Provides an economical deterrent to protect agricultural crops, paddy fields, and large vacant land holdings.",
      benefits: ["Maximum Cost Efficiency", "High Deterrent Barbed Strands", "Ideal for Extensive Agricultural Belts"],
      applications: ["Agricultural Lands in Manapparai", "Lalgudi Paddy Fields", "Musiri Farmlands", "Vacant Land Plot Boundaries"],
    },
    {
      title: "Concertina Coil Fencing in Trichy",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Designed for high-security zones such as factories, warehouses, and restricted industrial areas in Thuvakudi and SIDCO estates.",
      details: "Helical concertina razor coil fencing engineered to stop unauthorized climbing and forced entry. Essential for heavy manufacturing units, power facilities, and high-value warehouses.",
      benefits: ["High-Security Anti-Climb Barrier", "Heavy Stainless / Galvanized Razor Wire", "Maximum Perimeter Intrusion Defense"],
      applications: ["Thuvakudi SIDCO Industrial Plants", "Warehouses & Storage Facilities", "Restricted Utility Sub-Stations", "High-Security Compound Walls"],
    },
    {
      title: "PVC Chain Link Fencing in Trichy",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "Best suited for residential and commercial properties needing rust resistance and long-term durability.",
      details: "Features a thick protective polymer coating over hot-dip galvanized wire mesh. Provides high weather durability against humidity and atmospheric moisture while giving a modern aesthetic finish.",
      benefits: ["100% Rust & Moisture Protection", "Clean Modern Aesthetic Finish", "Zero Maintenance Requirement"],
      applications: ["Residential Townships in Srirangam", "KK Nagar & Woraiyur Compounds", "Commercial Showrooms", "Park & Garden Boundaries"],
    },
    {
      title: "RCC Cement Posts in Trichy",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "Provides strong structural stability for all fencing types, especially in large-scale industrial and agricultural projects.",
      details: "Pre-stressed RCC cement posts manufactured for high load-bearing capacity and ground stability. Deeply anchored with concrete footing to ensure long-term boundary alignment.",
      benefits: ["Pre-Stressed Heavy Concrete", "High Weather & Ground Resistance", "Permanent Property Line Pillars"],
      applications: ["Industrial Compound Anchors", "Farmland Support Pillars", "Chain Link Line Posts", "Land Boundary Markers"],
    },
    {
      title: "Rock Stone Fencing in Trichy",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Ideal for rural and farmland boundaries, offering natural strength and long-lasting protection.",
      details: "Utilizes natural granite stone pillars for heavy physical boundary definition. Extremely popular in rural agricultural areas around Manapparai and Thuraiyur for lifetime durability.",
      benefits: ["Natural Heavy-Duty Granite Strength", "Zero Maintenance Requirement", "Lifetime Structural Stability"],
      applications: ["Rural Farmland Boundaries", "Estate Compound Enclosures", "Riverbank Land Boundaries", "Rustic Property Markers"],
    },
  ];

  const importancePoints = [
    { title: "Protect Land from Encroachment", desc: "Establishes permanent, legal physical boundary lines in fast-expanding urban and semi-urban corridors.", icon: "fa-map-location-dot" },
    { title: "Secure Industrial & Manufacturing Units", desc: "Safeguards valuable machinery, raw material stock, and facilities in Thuvakudi SIDCO.", icon: "fa-building-shield" },
    { title: "Safeguard Agricultural & Irrigation Lands", desc: "Prevents crop damage from stray cattle and trespassers across Manapparai, Lalgudi & Musiri.", icon: "fa-wheat-awn" },
    { title: "Define Clear Legal Boundaries", desc: "Eliminates boundary disputes with neighboring landowners through permanent physical fencing.", icon: "fa-compass-drafting" },
    { title: "Improve Safety in Residential Communities", desc: "Enhances perimeter security for gated layouts, townships, and housing plots in KK Nagar & Srirangam.", icon: "fa-house-lock" },
    { title: "Control Unauthorized Access", desc: "Acts as a strong physical barrier preventing trespassers from entering private properties.", icon: "fa-user-shield" },
  ];

  const propertyTypes = [
    { title: "Industrial Estates (Thuvakudi & SIDCO)", desc: "Heavy-duty chain link and concertina coil fencing engineered for manufacturing plants and logistics yards.", icon: "fa-industry" },
    { title: "Residential Townships (Srirangam & KK Nagar)", desc: "Aesthetic PVC chain link and galvanized fencing for housing layouts, private villas, and plots.", icon: "fa-city" },
    { title: "Agricultural Lands (Manapparai & Lalgudi)", desc: "Barbed wire and chain link fencing with RCC posts engineered for farmland protection.", icon: "fa-wheat-awn" },
    { title: "Educational Institutions & Campuses", desc: "Safe, durable perimeter fencing for colleges, schools, and university campuses across Trichy.", icon: "fa-graduation-cap" },
    { title: "Commercial Buildings & Shops", desc: "Professional perimeter enclosures for retail spaces, commercial plots, and business premises.", icon: "fa-store" },
    { title: "Open Plots & Layout Developments", desc: "Cost-effective barbed wire or chain link fencing to secure layout plots and vacant lands.", icon: "fa-vector-square" },
  ];

  const trichyAreas = [
    "Fencing Contractors in Trichy City",
    "Fencing Contractors in Srirangam",
    "Fencing Contractors in Thuvakudi",
    "Fencing Contractors in Manapparai",
    "Fencing Contractors in Lalgudi",
    "Fencing Contractors in Musiri",
    "Fencing Contractors in Thuraiyur",
    "Fencing Contractors in Samayapuram",
    "Fencing Contractors in Woraiyur",
    "Fencing Contractors in KK Nagar",
    "Fencing Contractors in Navalpattu",
    "Fencing Contractors in Edamalaipatti Pudur",
  ];

  const trichyFaqs = [
    {
      question: "Who are the best fencing contractors in Trichy?",
      answer: "JFencing is one of the most trusted fencing contractors in Trichy with 10+ years of experience, high-grade materials, skilled installation teams, transparent pricing, and complete coverage across Thuvakudi, Srirangam, KK Nagar, Manapparai, and all nearby areas.",
    },
    {
      question: "What fencing is best for industrial estates in Thuvakudi SIDCO?",
      answer: "Concertina Coil Fencing and heavy-gauge Galvanized Chain Link Fencing anchored on high-strength RCC cement posts provide maximum security against anti-climbing and unauthorized intrusion.",
    },
    {
      question: "How much does fencing cost in Trichy?",
      answer: "Fencing cost in Trichy depends on the fencing type, total boundary length, post specifications, and site terrain. Contact our Trichy team for a free site evaluation and itemized quotation.",
    },
    {
      question: "Do you serve Srirangam, Manapparai, and Lalgudi?",
      answer: "Yes! We provide complete turnkey fencing services across all parts of Tiruchirappalli district including Trichy city center, Srirangam, Thuvakudi, Manapparai, Lalgudi, Musiri, Samayapuram, and surrounding areas.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Trichy`,
          description: trichyData.description,
          url: `${siteConfig.domain}/locations/trichy`,
          telephone: trichyData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: trichyData.address,
            addressLocality: "Tiruchirappalli",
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
                Trichy Central Industrial & Commercial Hub
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Trichy</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Strong, Reliable, and Long-Lasting Fencing Solutions Across Trichy City, Thuvakudi SIDCO Industrial Corridors, Srirangam, KK Nagar, Manapparai, Lalgudi & Musiri.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Trichy" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${trichyData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Trichy Team: {trichyData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={trichyData.heroImage}
                  alt="Fencing Contractors in Trichy"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Trichy District Region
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
            TRICHY FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Strong, Reliable, and Long-Lasting Fencing Solutions Across Trichy City & Suburbs
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Tiruchirappalli (Trichy) stands at the heart of Tamil Nadu, connecting major districts through its industrial, commercial, and transportation networks. It is home to large-scale industries in <strong className="text-gray-900">Thuvakudi SIDCO</strong>, educational institutions of national importance, busy residential zones like <strong className="text-gray-900">Srirangam, KK Nagar, and Woraiyur</strong>, and fertile agricultural regions along the Cauvery delta belt in <strong className="text-gray-900">Manapparai, Lalgudi, and Musiri</strong>.
            </p>
            <p>
              Over the past decade, rapid development in real estate, industrial expansion, and infrastructure projects has significantly increased the need for secure boundary protection. Open lands are being converted into layouts, industries are expanding their facilities, and agricultural lands require stronger protection from encroachment and external threats.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the most trusted Fencing Contractors in Trichy</strong>, delivering high-quality fencing solutions designed for long-term durability, safety, and performance. We specialize in providing fencing systems that suit every type of property—from small residential plots to large industrial complexes and extensive agricultural lands.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN TRICHY */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN TRUST
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Property Owners Trust JFencing in Tiruchirappalli
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Choosing the right fencing contractor is essential because fencing is not just a boundary structure—it is a long-term security investment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseItems.map((item, idx) => (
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
                <p className="text-xs text-gray-600 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. COMPLETE FENCING SERVICES IN TRICHY */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            TRICHY REGIONAL SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Services in <span className="text-brand-orange">Trichy</span> Region
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            JFencing provides complete fencing solutions for agricultural, industrial, residential, and commercial properties using high-quality materials and expert installation.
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
                      <span>Get Trichy Site Quote</span>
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
                      <span>Trichy Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS ESSENTIAL IN TRICHY */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CRITICAL REQUIREMENT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Essential in Trichy
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            With rapid expansion across all sectors, fencing has become a necessity rather than an option.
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

      {/* 6. FENCING SOLUTIONS FOR EVERY PROPERTY TYPE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            VERSATILE COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Solutions for Every Property Type
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Customized fencing solutions planned according to land type, security needs, and property usage across Trichy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {propertyTypes.map((pt, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/40 transition-all space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-dark text-white flex items-center justify-center text-lg">
                <i className={`fas ${pt.icon} text-brand-orange`} />
              </div>
              <h3 className="text-base font-extrabold text-brand-dark">{pt.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">{pt.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. AREAS WE SERVE IN TRICHY AND NEARBY REGIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            TRICHY DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Trichy and Nearby Regions
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            JFencing ensures complete district-wide coverage for both urban and rural fencing requirements:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {trichyAreas.map((area, idx) => (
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

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <i className="fas fa-circle-question text-brand-orange" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Frequently Asked Questions – Trichy
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Trichy.
          </p>
        </div>

        <div className="space-y-4">
          {trichyFaqs.map((faq, index) => (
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

      {/* 9. CUSTOMER TRUST HIGHLIGHT & FINAL CTA BANNER MATCHING REFERENCE IMAGE DESIGN */}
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
              <span>TRUSTED REGIONAL SERVICE GUARANTEE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Guaranteed Perimeter Security for Your Property in Trichy
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From Thuvakudi industrial plants & Srirangam housing plots to Manapparai & Lalgudi farmlands, our site engineers ensure exact wire alignment, strong RCC post footing, and anti-tamper security.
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
              href={`tel:${trichyData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Trichy</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Trichy fencing specialists are ready to visit your site, provide land measurements, and recommend the best cost-effective fencing design.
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
                  href={`tel:${trichyData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Trichy Team: {trichyData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Trichy fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${trichyData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {trichyData.contactPhone}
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
                      href={`https://wa.me/${trichyData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Trichy,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Trichy City & All Surrounding Regions</span>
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
