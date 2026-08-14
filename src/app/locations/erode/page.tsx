import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import Projects from "@/components/home/Projects";
import { constructSEO } from "@/lib/seo";
import { locationsData } from "@/data/locations";
import { siteConfig } from "@/config/siteConfig";

const erodeData = locationsData.find((l) => l.slug === "erode") || {
  name: "Erode",
  contactPhone: "+91 9790418440",
  address: "JFencing Depot, Perundurai Road, Erode, Tamil Nadu",
  description: "JFencing provides professionally planned and installed fencing solutions for homes, farms, industrial premises, commercial properties, open plots, layouts, and other land areas across Erode.",
  heroImage: "/images/locations/erode/bn3.png",
};

export const metadata = constructSEO({
  title: "Fencing Contractors in Erode - Chain Link, Steel, Barbed Wire & Concertina Coil",
  description: "JFencing provides durable fencing solutions for residential, agricultural, commercial & industrial properties across Erode, Perundurai, Gobichettipalayam, Bhavani & surrounding areas.",
  path: "/locations/erode",
  image: erodeData?.heroImage || "/images/locations/erode/bn3.png",
});

export default function ErodeLocationPage() {
  const whyChooseItems = [
    { title: "Multiple Fencing Options", desc: "Choose from chain link, steel, barbed wire, concertina coil, PVC chain link, RCC cement post, and rock stone fencing.", icon: "fa-border-all" },
    { title: "Property-Specific Planning", desc: "We consider property type, boundary dimensions, security requirements, and site conditions before recommending a solution.", icon: "fa-compass-drafting" },
    { title: "Quality Materials", desc: "Suitable materials and supporting components are selected to provide reliable structural performance.", icon: "fa-shield-halved" },
    { title: "Professional Installation", desc: "Correct post positioning, alignment, fixing, tensioning, and installation practices help create a stable fencing structure.", icon: "fa-user-gear" },
    { title: "Solutions for Different Budgets", desc: "We help property owners identify practical fencing options based on their requirements and project budget.", icon: "fa-calculator" },
    { title: "Wide Range of Applications", desc: "Our fencing solutions are suitable for residential, agricultural, commercial, industrial, open plot, and layout properties.", icon: "fa-layer-group" },
    { title: "Experienced Fencing Professionals", desc: "Proven track record executing high-quality perimeter fencing across Erode district and Tamil Nadu.", icon: "fa-award" },
    { title: "Free Site Inspection & Consultation", desc: "Doorstep perimeter measurement, ground analysis, and technical consultation by expert fencing engineers.", icon: "fa-clipboard-check" },
    { title: "After-Installation Support", desc: "Long-term structural reliability, alignment checks, and dedicated customer service for every installation.", icon: "fa-headset" },
  ];

  const fencingServices = [
    {
      title: "Chain Link Fencing in Erode",
      icon: "fa-border-all",
      slug: "chain-link-fencing",
      image: "/images/locations/erode/ss1.png",
      description: "Chain link fencing is a versatile option for residential properties, agricultural land, open plots, gardens, commercial spaces, and industrial premises.",
      details: "Its strong mesh structure provides a defined boundary while maintaining visibility. Our Fencing Contractors in Erode install chain link fencing according to the property's dimensions and specific requirements across Erode, Perundurai, and Gobichettipalayam.",
      benefits: ["Versatile Mesh Boundary", "Maintains Airflow & Visibility", "Customized Height & Gauge"],
      applications: ["Residential Properties", "Agricultural Land & Farms", "Open Plots & Gardens", "Commercial & Industrial Premises"],
    },
    {
      title: "Steel Fencing in Erode",
      icon: "fa-shield-halved",
      slug: "industrial-fencing",
      image: "/images/locations/erode/commercial_fence.png",
      description: "For properties requiring a stronger and more structured boundary, steel fencing offers a durable and high-security solution.",
      details: "Steel fencing contractors in Erode can help businesses, industries, commercial properties, and other sites select suitable steel-based fencing according to their security requirements. Our Fencing Contractors in Erode recommend suitable steel fencing configurations based on the intended application.",
      benefits: ["High Structural Strength", "Superior Perimeter Deterrent", "Long-Lasting Heavy Protection"],
      applications: ["SIPCOT Perundurai Factories", "Industrial Premises & Mills", "Commercial Complexes", "High-Security Compounds"],
    },
    {
      title: "Barbed Wire Fencing in Erode",
      icon: "fa-shield-cat",
      slug: "barbed-wire-fencing",
      image: "/images/locations/erode/ss2.png",
      description: "Barbed wire fencing is a practical option for farms, plantations, vacant land, and large agricultural properties.",
      details: "It provides an effective perimeter barrier while being suitable for extensive boundary areas. Our Fencing Contractors in Erode can install barbed wire fencing with suitable supporting posts for agricultural and open-land applications across Cauvery basin farmlands.",
      benefits: ["Maximum Cost Efficiency", "Effective Perimeter Barrier", "Ideal for Extensive Boundaries"],
      applications: ["Sugarcane & Turmeric Farms", "Banana & Paddy Plantations", "Vacant Land & Open Plots", "Large Agricultural Holdings"],
    },
    {
      title: "Concertina Coil Fencing in Erode",
      icon: "fa-circle-nodes",
      slug: "concertina-coil-fencing",
      image: "/images/locations/erode/ss3.png",
      description: "Concertina coil fencing is designed for properties where enhanced perimeter security is required.",
      details: "It can be used around industrial premises, warehouses, restricted areas, and other locations requiring an additional security barrier. Our Fencing Contractors in Erode help determine whether concertina coil fencing is appropriate for your security requirements.",
      benefits: ["Maximum Anti-Intrusion Security", "High-Tensile Helical Steel Razor Wire", "Formidable Visual & Physical Deterrent"],
      applications: ["Factories & Warehouses", "SIPCOT Industrial Units", "Restricted Storage Compounds", "High-Value Security Premises"],
    },
    {
      title: "PVC Chain Link Fencing in Erode",
      icon: "fa-layer-group",
      slug: "pvc-chain-link-fencing",
      image: "/images/locations/erode/bn2.png",
      description: "PVC chain link fencing combines strong mesh construction with a protective weather-resistant PVC coating.",
      details: "It offers a neat appearance and can be used for residential properties, gardens, commercial areas, institutional premises, and other applications. Our Fencing Contractors in Erode provide PVC chain link fencing solutions based on property requirements and desired appearance.",
      benefits: ["Weatherproof Polymer Coating", "Neat & Modern Aesthetic Appearance", "Rust & Corrosion Resistance"],
      applications: ["Residential Villas & Gardens", "Commercial Premises", "Institutional Compounds", "Gated Township Plots"],
    },
    {
      title: "RCC Cement Post Fencing in Erode",
      icon: "fa-monument",
      slug: "rcc-cement-post-fencing",
      image: "/images/locations/erode/ss.png",
      description: "RCC cement posts provide strong structural support for fencing systems across agricultural land, open plots, and industrial properties.",
      details: "Properly installed posts help maintain the stability and alignment of the fencing over decades. Our Fencing Contractors in Erode combine RCC cement posts with suitable fencing materials to create a reliable and long-lasting boundary structure.",
      benefits: ["Pre-Stressed Heavy Strength", "High Soil & Moisture Resistance", "Permanent Structural Alignment"],
      applications: ["Agricultural Farmland Support", "Industrial Outer Perimeter Posts", "Chain Link & Barbed Wire Anchors", "Land Boundary Markers"],
    },
    {
      title: "Rock Stone Fencing in Erode",
      icon: "fa-cubes-stacked",
      slug: "rock-stone-fencing",
      image: "/images/locations/erode/ab.png",
      description: "Rock stone fencing provides both boundary protection and a distinctive natural appearance.",
      details: "It can be considered for farmhouses, agricultural properties, resorts, landscaped spaces, and selected residential or commercial applications. Our Fencing Contractors in Erode plan rock stone fencing according to the property's layout and design requirements.",
      benefits: ["Natural Granite Pillar Strength", "Zero Maintenance Requirement", "Distinctive Natural Appearance"],
      applications: ["Farmhouses & Estate Lands", "Resorts & Landscaped Spaces", "Agricultural Property Lines", "Rustic Boundary Walls"],
    },
  ];

  const propertyTypes = [
    {
      title: "Residential Fencing",
      desc: "Create a clearly defined boundary around houses, villas, gardens, and residential plots with fencing designed to suit privacy, security, and aesthetic requirements. Our Fencing Contractors in Erode recommend fencing options that balance durability and appearance.",
      icon: "fa-house-lock",
    },
    {
      title: "Agricultural & Farm Fencing",
      desc: "Protect agricultural land, plantations, nurseries, and farm properties with suitable fencing systems designed for large boundary areas and outdoor conditions. Our Fencing Contractors in Erode provide practical solutions for agricultural land.",
      icon: "fa-wheat-awn",
    },
    {
      title: "Industrial Fencing",
      desc: "Industrial facilities, factories, warehouses, and manufacturing units often require stronger perimeter protection. Steel fencing, chain link fencing, concertina coils, and other suitable systems can be selected according to security needs.",
      icon: "fa-industry",
    },
    {
      title: "Commercial Fencing",
      desc: "Commercial properties, institutions, storage areas, and business premises benefit from professionally installed fencing that provides a secure and clearly defined boundary.",
      icon: "fa-store",
    },
    {
      title: "Open Plot & Layout Fencing",
      desc: "Fencing around open plots and layouts helps establish property boundaries and restrict unauthorized access. We provide suitable solutions based on plot size, terrain, and required protection.",
      icon: "fa-map-location-dot",
    },
  ];

  const howToChooseFactors = [
    "Quality and durability of fencing materials",
    "Experience with different property types",
    "Professional installation practices",
    "Strength and stability of supporting posts",
    "Suitability of the fencing for local site conditions",
    "Overall project requirements and budget",
    "After-installation support and service",
  ];

  const priceListFactors = [
    "Type of fencing selected",
    "Total boundary length",
    "Required fencing height",
    "Type and number of supporting posts",
    "Material quality and specifications",
    "Ground and site conditions",
    "Labour and installation requirements",
    "Additional security features",
  ];

  const erodeAreas = [
    "Fencing Contractors in Erode",
    "Fencing Contractors in Bhavani",
    "Fencing Contractors in Gobichettipalayam",
    "Fencing Contractors in Sathyamangalam",
    "Fencing Contractors in Perundurai",
    "Fencing Contractors in Anthiyur",
    "Fencing Contractors in Modakkurichi",
    "Fencing Contractors in Kodumudi",
    "Fencing Contractors in Thalavadi",
    "Fencing Contractors in Nambiyur",
    "Fencing Contractors in Chennimalai",
    "Fencing Contractors in Arachalur",
    "Fencing Contractors in Ammapettai",
    "Fencing Contractors in Athani",
    "Fencing Contractors in Appakudal",
    "Fencing Contractors in Kasipalayam",
    "Fencing Contractors in Surampalayam",
    "Fencing Contractors in Veerappanchatram",
    "Fencing Contractors in Punjai Puliampatti",
    "Fencing Contractors in Kolappalur",
    "Fencing Contractors in Jambai",
    "Fencing Contractors in Elumathur",
    "Fencing Contractors in Kanjikoil",
    "Fencing Contractors in Nasiyanur",
    "Fencing Contractors in Pethampalayam",
    "Fencing Contractors in Seenapuram",
  ];

  const erodeFaqs = [
    {
      question: "Who are the best fencing contractors in Erode?",
      answer: "The best fencing contractor depends on factors such as material quality, installation experience, fencing options, project requirements, and service quality. JFencing provides multiple fencing solutions for residential, agricultural, commercial, and industrial properties.",
    },
    {
      question: "What types of fencing are available in Erode?",
      answer: "Common options include chain link fencing, steel fencing, barbed wire fencing, concertina coil fencing, PVC chain link fencing, RCC cement post fencing, and rock stone fencing. Our Fencing Contractors in Erode can help you select an option based on your property requirements.",
    },
    {
      question: "What is included in the fencing contractors in Erode price list?",
      answer: "Fencing costs generally depend on the fencing material, boundary length, height, supporting posts, site conditions, labour, and installation requirements. A project-specific quotation provides a more accurate estimate.",
    },
    {
      question: "Are steel fencing contractors in Erode suitable for industrial properties?",
      answer: "Yes. Steel fencing can be considered for industrial properties that require a strong and structured perimeter. The appropriate design depends on the site's security requirements and application.",
    },
    {
      question: "How can I choose the right fencing for my property?",
      answer: "Consider your property type, required security level, boundary size, site conditions, desired appearance, maintenance requirements, and budget before selecting a fencing system. Our Fencing Contractors in Erode can help you identify a suitable solution based on these factors.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="LocalBusiness"
        data={{
          name: `JFencing Contractors Erode`,
          description: erodeData.description,
          url: `${siteConfig.domain}/locations/erode`,
          telephone: erodeData.contactPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: erodeData.address,
            addressLocality: "Erode",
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
                Erode District & SIPCOT Industrial Hub
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white uppercase">
                Fencing Contractors in <span className="text-brand-orange">Erode</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Durable Fencing Solutions for Residential, Agricultural, Commercial & Industrial Properties across Erode, Perundurai, Gobichettipalayam, Bhavani, Sathyamangalam, and surrounding regions.
              </p>

              <div className="pt-2">
                <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: "Erode" }]} />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${erodeData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call Erode Team: {erodeData.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[320px] sm:h-[380px] border border-white/15 group">
                <Image
                  src={erodeData.heroImage}
                  alt="Fencing Contractors in Erode"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    Erode District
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

      {/* 2. OVERVIEW & DISTRICT BACKGROUND */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            EXPERIENCED FENCING PROFESSIONALS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Reliable Fencing Contractors in Erode for Residential, Agricultural, Commercial & Industrial Properties
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Looking for reliable <strong className="text-gray-900">Fencing Contractors in Erode</strong> for your property? <strong className="text-gray-900">JFencing</strong> provides professionally planned and installed fencing solutions for homes, farms, industrial premises, commercial properties, open plots, layouts, and other land areas across Erode. Our Fencing Contractors in Erode focus on delivering secure, durable, and practical boundary solutions for different types of properties.
            </p>
            <p>
              As experienced fencing professionals, we provide multiple fencing options based on property requirements, security needs, site conditions, and budget. From chain link and barbed wire fencing to steel fencing, PVC chain link, RCC cement posts, concertina coils, and rock stone fencing, our Fencing Contractors in Erode help property owners select a suitable fencing system.
            </p>
            <p>
              If you are comparing the top fencing contractors in Erode, it is important to consider material quality, installation standards, durability, project experience, and the suitability of the fencing system for your property.
            </p>
            <p>
              Whether you need fencing for farmland in Gobichettipalayam, an industrial unit in SIPCOT Perundurai, a commercial property in Bhavani, or an open layout plot in Sathyamangalam, our team ensures proper site measurement, structural support, and expert turnkey execution.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE JFENCING IN ERODE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PROVEN REGIONAL EXCELLENCE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing as Your Fencing Contractors in Erode?
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing provides fencing solutions designed around the actual requirements of each property. Our Fencing Contractors in Erode focus on proper planning, suitable material selection, and professional installation.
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
          Our Fencing Contractors in Erode focus on providing fencing solutions that balance security, durability, functionality, and overall project requirements.
        </div>
      </section>

      {/* 4. COMPLETE FENCING SERVICES IN ERODE */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            FENCING SERVICES AVAILABLE IN ERODE
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Services Available in <span className="text-brand-orange">Erode</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Our Fencing Contractors in Erode provide a range of fencing solutions designed for residential, agricultural, commercial, industrial, and open-plot applications.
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

                    {/* Key Highlights Badges */}
                    <div className="pt-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-dark block mb-2">
                        Erode Applications & Key Highlights:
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
                      <span>Get Erode Site Quote</span>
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
                      <span>Erode Unit</span>
                      <span className="text-brand-orange">Turnkey Installation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FENCING SOLUTIONS FOR DIFFERENT PROPERTIES IN ERODE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            TAILORED PROPERTY SOLUTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Fencing Solutions for Different Properties in Erode
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto font-medium">
            Our Fencing Contractors in Erode provide practical, application-specific fencing systems designed for residential, agricultural, commercial, industrial, and layout properties.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {propertyTypes.map((prop, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/40 transition-all space-y-3"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-lg">
                <i className={`fas ${prop.icon}`} />
              </div>
              <h3 className="text-lg font-extrabold text-brand-dark">{prop.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">{prop.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. HOW TO CHOOSE & PRICE LIST FACTORS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: How to Choose */}
          <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <div className="space-y-2">
              <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
                BUYER&apos;S GUIDE
              </div>
              <h3 className="text-2xl font-black text-brand-dark">
                How to Choose the Right Fencing Contractor in Erode
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              When selecting from the best fencing contractors in Erode, don&apos;t consider price alone. The quality of materials, installation methods, structural support, and suitability of the fencing system can directly affect its long-term performance.
            </p>

            <div className="space-y-3 pt-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-dark block">
                When evaluating Fencing Contractors in Erode, consider:
              </span>
              <ul className="space-y-2.5">
                {howToChooseFactors.map((factor, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 font-medium">
                    <i className="fas fa-circle-check text-brand-orange text-sm shrink-0 mt-0.5" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 2: Price List Factors */}
          <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <div className="space-y-2">
              <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
                COST GUIDE
              </div>
              <h3 className="text-2xl font-black text-brand-dark">
                Fencing Contractors in Erode Price List
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              The fencing contractors in Erode price list can vary depending on several factors. There is no single fixed price for every fencing project because the total cost depends on the selected fencing material, boundary length, height, post type, terrain, installation requirements, and project size.
            </p>

            <div className="space-y-3 pt-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-dark block">
                Factors that can influence fencing costs include:
              </span>
              <ul className="space-y-2.5">
                {priceListFactors.map((factor, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 font-medium">
                    <i className="fas fa-circle-check text-brand-orange text-sm shrink-0 mt-0.5" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#fafaf7] rounded-2xl border border-gray-200 text-xs font-bold text-gray-700">
              For an accurate estimate, the fencing requirements and site conditions should be evaluated before finalizing the fencing system.
            </div>
          </div>
        </div>
      </section>

      {/* 7. GET THE RIGHT FENCING SOLUTION FOR YOUR PROPERTY */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-brand-dark text-white p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl space-y-6">
          <div className="inline-block bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
            PROMPT SITE ASSESSMENT
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
            Get the Right Fencing Solution for Your Property in Erode
          </h2>
          <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
            Whether you need fencing for farmland, a residential plot, an industrial facility, commercial property, or an open layout, JFencing provides practical fencing solutions based on your specific requirements.
          </p>
          <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
            If you are searching for Fencing Contractors in Erode, comparing the top fencing contractors in Erode, looking for steel fencing contractors in Erode, or researching the best fencing contractors in Erode, our team can help you select a suitable fencing system for your property.
          </p>
          <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
            With professional planning, quality materials, and suitable installation methods, our Fencing Contractors in Erode aim to provide dependable boundary solutions for different property requirements.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
              <span>Contact JFencing Today</span>
              <span className="btn-icon-wrapper">
                <i className="fas fa-arrow-right text-xs" />
              </span>
            </Link>
            <a
              href={`tel:${erodeData.contactPhone.replace(/[^0-9+]/g, "")}`}
              className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
            >
              <i className="fas fa-phone-volume text-brand-orange mr-2" />
              <span>Call Erode Helpline: {erodeData.contactPhone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 8. AREAS WE SERVE IN ERODE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            LOCAL DISTRICT COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Areas We Serve in Erode
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing provides complete fencing coverage across all major towns, taluks, agricultural belts, and industrial zones in Erode district.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {erodeAreas.map((area, idx) => (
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

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <i className="fas fa-circle-question text-brand-orange" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Frequently Asked Questions – Erode
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto font-medium">
            Clear answers about fencing selection, costs, materials, and installation process in Erode.
          </p>
        </div>

        <div className="space-y-4">
          {erodeFaqs.map((faq, index) => (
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
              <span>TRUSTED LOCAL SERVICE GUARANTEE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Guaranteed Perimeter Security for Your Property in Erode
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-medium">
              From small residential boundary plots to sprawling agricultural farmlands & SIPCOT industrial facilities, our site engineers ensure exact wire alignment, strong post footing, and anti-tamper security.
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
              href={`tel:${erodeData.contactPhone.replace(/[^0-9+]/g, "")}`}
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
                READY TO SECURE YOUR ERODE PROPERTY?
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Contact Trusted Fencing Contractors in <span className="text-brand-orange">Erode</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                Get a complete, non-binding quote tailored to your property. Our Erode fencing specialists are ready to visit your site, provide land measurements, and recommend the best cost-effective fencing design.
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
                  href={`tel:${erodeData.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20"
                >
                  <i className="fas fa-phone-volume mr-2 text-sm" />
                  <span>Call Erode Team: {erodeData.contactPhone}</span>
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
                <p className="text-xs text-gray-500 font-medium">Speak directly with our Erode fencing supervisor for quick estimates and material advice.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 bg-brand-light rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-base shrink-0 shadow-md">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">DIRECT HOTLINE</span>
                    <a href={`tel:${erodeData.contactPhone.replace(/[^0-9+]/g, "")}`} className="text-sm font-black text-brand-dark hover:text-brand-orange transition-colors">
                      {erodeData.contactPhone}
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
                      href={`https://wa.me/${erodeData.contactPhone.replace(/[^0-9]/g, "")}?text=Hi%20JFencing%20Erode,%20I%20need%20a%20fencing%20quotation`}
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
                    <span className="text-xs font-extrabold text-brand-dark block">Erode & All Surrounding Regions</span>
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
