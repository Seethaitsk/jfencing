import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const tiruvarurData = locationsData.find((l) => l.slug === "tiruvarur") || {
  name: "Tiruvarur",
  contactPhone: "+91 9790418440",
  address: "JFencing Regional Service Center, Tiruvarur District, Tamil Nadu",
  description: "Tiruvarur is located in the fertile Cauvery delta region, known for paddy cultivation, irrigation canal systems, coconut farming, and traditional village settlements.",
  heroImage: "/images/locations/tiruvarur/bn1.jpg",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Tiruvarur - Chain Link, Barbed Wire & Concertina Coil",
  description: "Strong & Reliable Fencing Solutions Across Tiruvarur, Mannargudi, Thiruthuraipoondi, Nannilam, Kudavasal & Needamangalam.",
  path: "/locations/tiruvarur",
  image: tiruvarurData?.heroImage || "/images/locations/tiruvarur/bn1.jpg",
});

export default function TiruvarurLocationPage() {
  const whyChooseItems = [
    { title: "10+ Years Agricultural Experience", desc: "Proven expertise installing paddy field, coconut farm, and canal perimeter fencing across Cauvery delta.", icon: "fa-clock-rotate-left" },
    { title: "Suitable for Wet Soil Conditions", desc: "Heavy hot-dip galvanized wire, anti-corrosive PVC mesh, and pre-stressed RCC concrete posts engineered for delta clay.", icon: "fa-shield-halved" },
    { title: "Skilled Field Installation Team", desc: "Experienced site engineers equipped for wet soil post grouting, canal boundary alignment, and wire tensioning.", icon: "fa-user-gear" },
    { title: "Affordable Pricing for Farmers", desc: "Direct factory pricing structured to offer maximum cost value for agricultural land owners and farmers.", icon: "fa-tag" },
    { title: "Customized Fencing per Field Type", desc: "Fencing designs planned specifically according to soil moisture, canal proximity, security need, and budget.", icon: "fa-sliders" },
    { title: "On-Time Project Completion", desc: "Rapid project execution ensuring paddy fields and farm perimeters are secured before cultivation cycles.", icon: "fa-bolt" },
    { title: "District-Wide Delta Service", desc: "Complete regional coverage across Mannargudi, Thiruthuraipoondi, Nannilam, Kudavasal, Needamangalam & Muthupettai.", icon: "fa-map-location-dot" },
    { title: "Free Site Inspection & Consultation", desc: "Free doorstep site measurement, soil foundation evaluation, and itemized quote.", icon: "fa-clipboard-check" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Tiruvarur",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/services/ss1.png",
      description: "Widely used for residential layouts, schools, warehouses, and agricultural boundaries. It provides strong protection with visibility.",
      details: "JFencing supplies heavy-gauge hot-dip galvanized chain link fencing across Tiruvarur. Engineered with anti-rust zinc coating for long-lasting performance around village layouts, commercial premises, and paddy field boundaries.",
      benefits: ["Clear Visibility & Boundary Line", "Heavy Galvanized Steel Wire", "Ideal for Village Layouts & Farmlands"],
      applications: ["Residential Layout Plots", "Educational Campuses", "Commercial Warehouses", "Village Housing Compounds", "Farm Boundaries"],
    },
    {
      title: "Barbed Wire Fencing in Tiruvarur",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/services/ss2.png",
      description: "Most commonly used for paddy fields, coconut farms, and agricultural lands to prevent cattle intrusion and encroachment.",
      details: "High-tensile barbed wire fencing installed with pre-stressed RCC concrete posts. Offers an economical physical barrier to protect delta paddy fields, banana plantations, and coconut groves in Mannargudi and Nannilam.",
      benefits: ["Maximum Cost Efficiency", "High Deterrent Barbed Strands", "Ideal for Paddy & Coconut Farms"],
      applications: ["Mannargudi Paddy Fields", "Nannilam Agricultural Farmlands", "Kudavasal Banana Plantations", "Thiruthuraipoondi Coconut Farms"],
    },
    {
      title: "Concertina Coil Fencing in Tiruvarur",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/services/ss3.png",
      description: "Used in industrial and high-security areas for stronger protection and restricted access control.",
      details: "Helical concertina razor coil fencing engineered to prevent unauthorized climbing and scaling. Essential for rice mills, agricultural storage godowns, and high-security commercial premises.",
      benefits: ["High-Security Anti-Climb Barrier", "Heavy Stainless / Galvanized Razor Wire", "Maximum Perimeter Intrusion Defense"],
      applications: ["Modern Rice Mills", "Agricultural Storage Godowns", "Commercial Warehouses", "Restricted Utility Premises"],
    },
    {
      title: "PVC Chain Link Fencing in Tiruvarur",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/services/commercial_fence.png",
      description: "Rust-resistant fencing ideal for humid delta regions, offering long-term durability and clean appearance.",
      details: "Features a thick protective polymer coating over hot-dip galvanized wire mesh. Outstanding resistance to humid delta weather, monsoon rains, and canal moisture near Thiruthuraipoondi coastal belts.",
      benefits: ["100% Rust & Moisture Protection", "Aesthetic Clean Green / Black Finish", "Zero Maintenance Requirement"],
      applications: ["Coastal Farmland Boundaries", "Residential Villas & Layouts", "Commercial Showroom Grounds", "Farmhouse Compounds"],
    },
    {
      title: "RCC Cement Posts in Tiruvarur",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/home/ss.png",
      description: "Strong support system essential for fencing stability in wet and soft soil conditions.",
      details: "Pre-stressed RCC cement posts manufactured for high structural stability in wet delta soil. Embedded deeply with concrete footings to resist soil shifting and canal water seepage.",
      benefits: ["Pre-Stressed Heavy Concrete", "High Resistance to Wet Delta Soil", "Permanent Property Line Pillars"],
      applications: ["Wet Soil Paddy Line Anchors", "Farmland Boundary Pillars", "Chain Link Line Posts", "Canal Boundary Markers"],
    },
    {
      title: "Rock Stone Fencing in Tiruvarur",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/home/ab.png",
      description: "Traditional and durable fencing method widely used in rural agricultural lands for strong boundary protection.",
      details: "Natural granite stone pillar fencing providing heavy physical boundary definition for rural farmlands in Mannargudi, Nannilam, and Needamangalam. Delivers lifetime durability with zero maintenance.",
      benefits: ["Natural Heavy-Duty Granite Strength", "Zero Maintenance Requirement", "Lifetime Structural Stability"],
      applications: ["Rural Farmland Boundaries", "Estate Compound Enclosures", "Canal Plot Boundaries", "Rustic Property Markers"],
    },
  ];

  const importancePoints = [
    { title: "Prevent Land Encroachment", desc: "Establishes clear, legal physical boundary lines across expanding delta village lands and farmlands.", icon: "fa-map-location-dot" },
    { title: "Protect Paddy Fields & Coconut Farms", desc: "Safeguards valuable paddy crops, banana plantations, and coconut groves from cattle straying.", icon: "fa-wheat-awn" },
    { title: "Secure Irrigation-Based Farming Areas", desc: "Defines precise boundaries near Cauvery canal networks without interfering with water flow.", icon: "fa-water" },
    { title: "Define Clear Land Ownership Boundaries", desc: "Eliminates boundary disputes with neighbouring land owners using permanent physical fencing.", icon: "fa-compass-drafting" },
    { title: "Prevent Cattle Intrusion & Crop Damage", desc: "Prevents stray livestock from entering cultivated fields and causing heavy financial crop losses.", icon: "fa-shield-halved" },
    { title: "Improve Land Safety & Property Value", desc: "Increases overall resale market value of land while ensuring controlled access to private plots.", icon: "fa-chart-line" },
  ];

  const propertyTypes = [
    { title: "Agricultural Lands (Cauvery Delta Paddy Fields)", desc: "Barbed wire and chain link fencing with RCC posts engineered for paddy field and crop protection.", icon: "fa-wheat-awn" },
    { title: "Coconut & Banana Farms", desc: "Durable perimeter fencing designed to secure coconut groves and banana plantations from trespassing.", icon: "fa-tree" },
    { title: "Residential Village Areas", desc: "Aesthetic PVC chain link and galvanized fencing for village houses, layouts, and private plots.", icon: "fa-house" },
    { title: "Commercial Buildings & Shops", desc: "Professional perimeter enclosures for retail spaces, commercial compounds, and rice mills.", icon: "fa-store" },
    { title: "Farmhouses & Rural Properties", desc: "Customized fencing solutions for rural retreat farmhouses, eco-stays, and private compounds.", icon: "fa-wheat-awn" },
    { title: "Open Plots & Layout Developments", desc: "Cost-effective barbed wire or chain link fencing to secure open residential plots and layout expansions.", icon: "fa-vector-square" },
  ];

  const tiruvarurAreas = [
    "Fencing Contractors in Tiruvarur Town",
    "Fencing Contractors in Mannargudi",
    "Fencing Contractors in Thiruthuraipoondi",
    "Fencing Contractors in Nannilam",
    "Fencing Contractors in Kudavasal",
    "Fencing Contractors in Needamangalam",
    "Fencing Contractors in Valangaiman",
    "Fencing Contractors in Koothanallur",
    "Fencing Contractors in Muthupettai",
    "Fencing Contractors in Koradacheri",
    "Fencing Contractors in Thiruthuraipoondi Coastal Belt",
  ];

  const tiruvarurFaqs = [
    {
      question: "Who are the best fencing contractors in Tiruvarur?",
      answer: "JFencing is widely trusted among fencing contractors in Tiruvarur for delivering heavy-duty delta farm fencing, paddy field protection, and layout fencing across Mannargudi, Thiruthuraipoondi, Nannilam, and Kudavasal.",
    },
    {
      question: "What fencing is best for wet delta agricultural lands and paddy fields in Tiruvarur?",
      answer: "High-tensile Barbed Wire or PVC Coated Chain Link anchored on pre-stressed RCC concrete posts with deep foundation grouting provides maximum stability in wet delta soil.",
    },
    {
      question: "How much does fencing cost in Tiruvarur?",
      answer: "Fencing cost in Tiruvarur depends on the selected fencing type, boundary length, post specifications, and site soil terrain. Contact our Tiruvarur team for a free site evaluation and itemized quote.",
    },
    {
      question: "Do you serve Mannargudi, Thiruthuraipoondi, Nannilam, and Kudavasal?",
      answer: "Yes! We provide complete turnkey fencing services across all parts of Tiruvarur district including Tiruvarur town, Mannargudi, Thiruthuraipoondi, Nannilam, Kudavasal, Needamangalam, Valangaiman, Koothanallur, and Muthupettai.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Tiruvarur`,
          description: tiruvarurData.description,
          url: `${siteConfig.domain}/locations/tiruvarur`,
          telephone: tiruvarurData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: tiruvarurData.address,
            addressLocality: "Tiruvarur",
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
                Tiruvarur Cauvery Delta Paddy Belt
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Tiruvarur</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Strong and Reliable Fencing Solutions Across Tiruvarur and Nearby Cauvery Delta Regions like Mannargudi, Thiruthuraipoondi, Nannilam, Kudavasal & Needamangalam.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Tiruvarur" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${tiruvarurData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Tiruvarur Team: {tiruvarurData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={tiruvarurData.heroImage}
                  alt="Fencing Contractors in Tiruvarur"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Tiruvarur District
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
            TIRUVARUR FENCING SPECIALISTS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Strong & Reliable Fencing Solutions Across Tiruvarur & Cauvery Delta Belts
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Tiruvarur is one of the most important agricultural districts in Tamil Nadu, located in the fertile Cauvery delta region. The district is widely known for paddy cultivation, irrigation canal systems, coconut farming, and traditional village settlements. Along with agriculture, Tiruvarur is also developing in residential layouts, small-scale industries, rice mills, and commercial establishments in <strong className="text-gray-900">Mannargudi, Thiruthuraipoondi, and Nannilam</strong>.
            </p>
            <p>
              With high agricultural activity and valuable farmland, protecting land through strong fencing systems has become essential for farmers, landowners, and property developers. Encroachment prevention, crop protection, and boundary marking are major concerns in this region.
            </p>
            <p>
              <strong className="text-gray-900">JFencing is one of the leading Fencing Contractors in Tiruvarur</strong>, offering complete fencing solutions for agricultural lands, paddy fields, residential properties, commercial spaces, farmhouses, and open plots. We provide durable fencing systems specially designed for delta soil conditions and long-term agricultural usage.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN TIRUVARUR */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            DELTA EXPERTISE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Property Owners Choose JFencing in Tiruvarur
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            JFencing is widely trusted among Fencing Contractors in Tiruvarur because we understand the unique agricultural and irrigation-based land conditions of the Cauvery delta region.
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

      {/* 4. COMPLETE FENCING SERVICES IN TIRUVARUR */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            REGIONAL SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Services in <span className="text-brand-orange">Tiruvarur</span> Region
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Complete fencing solutions for paddy fields, coconut groves, village housing plots, and commercial rice mills across Tiruvarur.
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
                      <span>Get Tiruvarur Field Quote</span>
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
                      <span>Tiruvarur Unit</span>
                      <span className="text-brand-orange">Turnkey Setup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY FENCING IS IMPORTANT IN TIRUVARUR */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CRITICAL BENEFIT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Fencing is Important in Tiruvarur
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Being a major agricultural district, fencing plays a vital role in protecting land and crop investments.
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
            Specialized fencing solutions engineered for paddy fields, coconut groves, farmhouses, and village housing plots across Tiruvarur.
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

      {/* 7. AREAS WE SERVE IN TIRUVARUR AND NEARBY REGIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            TIRUVARUR DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Tiruvarur and Nearby Regions
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            JFencing provides complete fencing coverage across the entire Cauvery delta agricultural belt of Tiruvarur district:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tiruvarurAreas.map((area, idx) => (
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
            Frequently Asked Questions – Tiruvarur
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Tiruvarur.
          </p>
        </div>

        <div className="space-y-4">
          {tiruvarurFaqs.map((faq, index) => (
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
              <span>TRUSTED DELTA AGRICULTURAL SERVICE GUARANTEE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Guaranteed Perimeter Security for Your Farmland in Tiruvarur
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From Mannargudi & Nannilam paddy fields to Thiruthuraipoondi & Kudavasal coconut groves, our site engineers ensure exact wire alignment, strong RCC post footing in wet soil, and anti-tamper security.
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
              href={`tel:${tiruvarurData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Tiruvarur</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Tiruvarur fencing specialists are ready to visit your field or plot, provide measurements, and recommend the best cost-effective fencing design.
              </p>

              {/* Guarantees List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left">
                <div className="flex items-center gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                  <i className="fas fa-circle-check text-brand-orange text-sm shrink-0" />
                  <span className="text-xs font-bold text-gray-200">Free Doorstep Field Survey</span>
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
                  href={`tel:${tiruvarurData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Tiruvarur Team: {tiruvarurData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Tiruvarur fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${tiruvarurData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {tiruvarurData.contactPhone}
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
                      href={`https://wa.me/${tiruvarurData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Tiruvarur,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Tiruvarur District & Delta Belts</span>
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
