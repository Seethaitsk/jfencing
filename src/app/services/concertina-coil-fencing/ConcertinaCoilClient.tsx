"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import { siteConfig } from "@/config/siteConfig";

export default function ConcertinaCoilClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const heroBadges = [
    "10+ Years Experience",
    "Razor Wire Security",
    "Galvanized Steel",
    "Skilled Installation",
    "Free Site Inspection",
    "Turnkey Solutions",
  ];

  const whyImportantPoints = [
    {
      title: "Physical & Psychological Deterrent",
      desc: "Razor-sharp blades and interlocking spiral coils intimidate intruders and physically block unauthorized climbing or cutting attempts.",
      icon: "fa-shield-cat",
    },
    {
      title: "Wall Top Security Upgrade",
      desc: "Installing concertina coils over existing compound walls creates an impenetrable top barrier against forced trespassing.",
      icon: "fa-border-top-left",
    },
    {
      title: "Cost-Effective High Security",
      desc: "Delivers military-grade perimeter defense for large acreage industrial plants, solar farms, and warehouses at manageable budget costs.",
      icon: "fa-coins",
    },
    {
      title: "High Tensile Corrosion Proof Wire",
      desc: "Hot-dip galvanized steel core wire resists weather moisture, extreme heat, rusting, and mechanical wire cutters.",
      icon: "fa-award",
    },
  ];

  const fencingModels = [
    {
      title: "Standard Concertina Coil Fencing",
      icon: "fa-circle-notch",
      desc: "Galvanized razor coils mounted along property lines or security posts. Provides maximum perimeter deterrence for general commercial sites.",
      bestFor: [
        "Factories & Mills",
        "Commercial Buildings",
        "Logistics Warehouses",
        "Private Boundaries",
        "Industrial Sites",
      ],
    },
    {
      title: "Wall Top Concertina Fencing",
      icon: "fa-[#fde8e8] fa-border-all",
      desc: "Engineered with V-shape or Y-shape brackets retrofitted on existing RCC compound walls to block wall-scaling trespassing.",
      bestFor: [
        "Compound Walls",
        "Commercial Estates",
        "Institutional Campuses",
        "Industrial Compounds",
        "Residential Gated Enclosures",
      ],
    },
    {
      title: "Double Coil Concertina Fencing",
      icon: "fa-cubes text-brand-orange",
      desc: "Utilizes overlapping concentric inner and outer razor loops. Creates a dense multi-layered physical barrier that is impossible to cross.",
      bestFor: [
        "High-Security Warehouses",
        "Critical Assets",
        "Industrial Premises",
        "Solar Power Plants",
        "Restricted Storage Yards",
      ],
    },
    {
      title: "Heavy Duty Concertina Coil Fencing",
      icon: "fa-shield-halved",
      desc: "Built with extra-thick steel wire core and larger coil diameters (600mm to 900mm) for maximum heavy-impact defense.",
      bestFor: [
        "Government Properties",
        "Power Plants & Sub-stations",
        "Airports & Rail Yards",
        "Restricted Infrastructure",
        "High-Risk Zones",
      ],
    },
  ];

  const applications = [
    { title: "Industrial Facilities", icon: "fa-industry" },
    { title: "Warehouses & Logistics", icon: "fa-warehouse" },
    { title: "Commercial Properties", icon: "fa-building" },
    { title: "Solar Power Plants", icon: "fa-solar-panel" },
    { title: "Open Acreage Lands", icon: "fa-map" },
    { title: "Government Facilities", icon: "fa-landmark" },
    { title: "Educational Institutions", icon: "fa-school" },
    { title: "Restricted Premises", icon: "fa-[#fde8e8] fa-lock" },
  ];

  const installationSteps = [
    {
      num: "01",
      title: "Site Inspection",
      desc: "Our engineers inspect the perimeter, evaluating compound wall strength, height, and security vulnerabilities.",
    },
    {
      num: "02",
      title: "Bracket & Spec Selection",
      desc: "We recommend the optimal coil diameter (450mm/600mm/900mm) and Y-angle/L-angle support bracket mounting.",
    },
    {
      num: "03",
      title: "Support Mounting",
      desc: "Heavy-duty steel brackets and high-tension strain wires are securely anchored along the perimeter wall.",
    },
    {
      num: "04",
      title: "Coil Stretching & Fastening",
      desc: "Razor spiral coils are uniformly expanded and mechanically locked using heavy-duty GI clips.",
    },
    {
      num: "05",
      title: "Final Security Inspection",
      desc: "Our technicians perform tension checks and structural alignment verification across every linear meter.",
    },
  ];

  const pricingFactors = [
    "Coil Diameter (450mm, 600mm, 750mm, 900mm)",
    "Blade Type & Steel Sheet Specification",
    "Single Coil vs Overlapping Double Coil",
    "Y-Bracket / L-Bracket Concrete Anchor Spec",
    "Total Running Meters (Linear Perimeter)",
    "Installation Height (Wall Top vs Ground Post)",
    "Site Accessibility & Terrain Condition",
    "Transport & Heavy Rigging Logistics",
  ];

  const faqs = [
    {
      q: "How long does Concertina Coil Fencing last?",
      a: "High-quality hot-dip galvanized concertina coils last 20 to 25+ years with zero rust or blade degradation, even in coastal humid climates.",
    },
    {
      q: "Is Concertina Coil Fencing suitable for industrial properties?",
      a: "Yes. Concertina coil is the industry standard for high-security industrial protection, specified for factories, warehouses, power grids, and logistics hubs.",
    },
    {
      q: "Can concertina coils be installed on existing walls?",
      a: "Yes. Our team fabricates custom Y-angle or L-angle brackets that bolt directly onto existing RCC compound walls, brick walls, or precast panels.",
    },
    {
      q: "Does concertina fencing require maintenance?",
      a: "Very little to no maintenance is required. Hot-dip galvanized razor wire inherently resists rust, sun heat, and weather corrosion.",
    },
    {
      q: "Do you provide site inspections?",
      a: "Yes. JFencing provides free site visits, threat assessments, and customized transparent cost estimates across Chennai and Tamil Nadu.",
    },
  ];

  const tnDistricts = [
    "Chennai", "Coimbatore", "Madurai", "Salem", "Trichy",
    "Erode", "Vellore", "Tiruppur", "Kanchipuram", "Tiruvallur",
    "Chengalpattu", "Thanjavur", "Dindigul", "Cuddalore", "Villupuram",
    "Krishnagiri", "Dharmapuri", "Namakkal", "Karur", "Pudukkottai",
    "Ramanathapuram", "Sivaganga", "Tirunelveli", "Thoothukudi"
  ];

  const searchKeywords = [
    "Price Concertina Coil Fencing", "Concertina Coil Fencing Nearby", "Online Concertina Coil Fencing",
    "Buy Concertina Coil Fencing", "New Concertina Coil Fencing", "Metal Concertina Coil Fencing",
    "Razor Wire Fencing Chennai", "Wall Top Concertina Fencing", "Double Coil Concertina Fencing",
    "Industrial Concertina Coil Fencing", "Concertina Coil Rate Per Meter", "Razor Blade Fencing Contractors"
  ];

  return (
    <main className="min-h-screen bg-[#fafaf7] text-brand-dark">

      {/* 1. HERO BANNER WITH HIGHLIGHTED TOP IMAGE & COMPACT SPACING */}
      <section className="bg-[#111111] text-white py-10 sm:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="" />
        <div className="" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
                <i className="fas fa-shield-cat text-brand-orange" />
                Concertina Coil Fencing Contractors in Chennai
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                Concertina Coil Fencing in <span className="text-brand-orange">Chennai & Tamil Nadu</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Protect Your Property with High-Security Concertina Coil Fencing Across Tamil Nadu. Advanced Razor Wire Security Solutions for Factories, Solar Plants & Warehouses.
              </p>

              {/* Checklist Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {heroBadges.map((badge, idx) => (
                  <span
                    key={idx}
                    className="bg-white/10 text-gray-200 text-[11px] font-bold px-3 py-1 rounded-full border border-white/15 flex items-center gap-1.5"
                  >
                    <i className="fas fa-check-circle text-brand-orange text-xs" />
                    {badge}
                  </span>
                ))}
              </div>

              <div className="pt-1">
                <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Concertina Coil Fencing" }]} />
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Request Free Quotation</span>
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </Link>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                  className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-5 py-3 shadow-lg"
                >
                  <i className="fas fa-phone-volume text-brand-orange mr-2" />
                  <span>Call: {siteConfig.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Highlighted Hero Image Column */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[340px] sm:h-[400px] border border-white/15 group">
                <Image
                  src="/images/services/ss3.png"
                  alt="Concertina Coil Fencing Contractors in Chennai"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    High Tensile Razor Wire
                  </span>
                  <span className="text-xs font-extrabold text-brand-orange bg-white px-3 py-1.5 rounded-lg shadow-md">
                    Max Security Barrier
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-brand-orange text-white px-4 py-3 rounded-2xl shadow-xl border border-white/20 flex items-center gap-3">
                <i className="fas fa-shield-halved text-2xl text-white" />
                <div>
                  <div className="text-sm font-black leading-none">Galvanized Razor Steel</div>
                  <div className="text-[10px] font-bold uppercase opacity-90">Anti-Climb & Anti-Cut</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. OVERVIEW & INTRODUCTORY CONTENT (COMPACT SPACING) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            HIGH-SECURITY CONCERTINA COIL CONTRACTORS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Advanced Perimeter Protection for High-Value Assets
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              In today's rapidly growing industrial and commercial environment, protecting valuable properties has become more important than ever before. Industrial facilities, warehouses, commercial establishments, agricultural lands, government properties, solar plants, and open lands are continuously exposed to risks such as unauthorized entry, theft, land encroachment, and security threats. Property owners require advanced security solutions that provide maximum physical deterrence.
            </p>
            <p>
              Chennai and various districts across Tamil Nadu have experienced rapid industrial growth, real estate development, and infrastructure expansion. As property investments increase, securing these valuable assets has become a top priority. Traditional fencing systems may provide basic boundary definition, but high-risk industrial areas require stronger razor wire security measures.
            </p>
            <p>
              <strong className="text-brand-orange">JFencing</strong> provides professional Concertina Coil Fencing in Chennai using premium quality razor coils, galvanized materials, and expert installation techniques. Our security fencing solutions deliver maximum physical defense for factories, warehouses, commercial compounds, solar farms, and restricted premises across Tamil Nadu.
            </p>
          </div>
        </div>
      </section>

      {/* 3. ABOUT CONCERTINA COIL FENCING */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-3.5 h-3.5 rounded-full bg-brand-orange shrink-0 shadow-md shadow-brand-orange/40" />
            <h2 className="text-2xl sm:text-3xl font-black text-brand-dark tracking-tight">
              About Concertina Coil Fencing
            </h2>
          </div>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
            <p>
              Concertina Coil Fencing is one of the most advanced perimeter security systems available today. It consists of high tensile galvanized steel core wire combined with razor-sharp blades formed into continuous spiral coils. These coils create a formidable physical and visual barrier that completely deters unauthorized access.
            </p>
            <p>
              Unlike ordinary wire fencing systems, concertina coils are engineered specifically for high-security applications. The sharp razor blades, rigid steel core, and interlocking circular coil matrix make it virtually impossible for intruders to climb or cut through without specialized heavy tools.
            </p>
            <p>
              Concertina Coil Fencing is widely installed atop compound walls and security posts in factories, warehouses, power sub-stations, government compounds, railway yards, solar energy farms, airports, and private lands. The durability and effectiveness of concertina fencing make it an essential security investment for high-value properties.
            </p>
          </div>
        </div>
      </section>

      {/* 4. WHY CONCERTINA COIL FENCING IS IMPORTANT */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            SECURITY ADVANTAGES
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Concertina Coil Fencing is Essential
          </h2>
          <p className="text-gray-600 text-sm">
            Installing concertina coils above compound walls or security posts dramatically elevates overall perimeter security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {whyImportantPoints.map((point, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200/90 shadow-sm hover:border-brand-orange/50 hover:shadow-lg transition-all duration-300 flex items-start gap-4 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl shrink-0 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                <i className={`fas ${point.icon}`} />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
                  {point.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  {point.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TYPES OF CONCERTINA COIL FENCING WE OFFER */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            FENCING MODELS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Types of Concertina Coil Fencing We Offer
          </h2>
          <p className="text-gray-600 text-sm">
            We manufacture and install customized razor wire configurations tailored to your specific perimeter threat profile.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {fencingModels.map((model, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200/90 shadow-sm hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Top Horizontal Light-Red Pill Bar with Centered Red Icon */}
                <div className="w-full bg-[#fde8e8] py-2.5 rounded-full flex items-center justify-center text-brand-orange text-lg shadow-inner">
                  <i className={`fas ${model.icon.split(" ")[0]}`} />
                </div>

                <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
                  {model.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed font-medium">
                  {model.desc}
                </p>

                <div className="pt-2">
                  <div className="text-[11px] font-black uppercase text-brand-orange mb-2">Best For:</div>
                  <div className="space-y-1.5">
                    {model.bestFor.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-center gap-2 text-xs font-semibold text-gray-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-gray-100">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-extrabold text-brand-orange group-hover:text-brand-dark transition-colors"
                >
                  <span>Get Estimate For {model.title}</span>
                  <i className="fas fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. APPLICATIONS GRID */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Applications of Concertina Coil Fencing
          </h2>
          <p className="text-gray-600 text-sm">
            Extensively deployed across high-risk commercial, industrial, and infrastructure domains.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {applications.map((app, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm text-center space-y-2 hover:border-brand-orange hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-lg mx-auto group-hover:bg-brand-orange group-hover:text-white transition-colors">
                <i className={`fas ${app.icon.split(" ")[0]}`} />
              </div>
              <div className="text-xs font-extrabold text-gray-800 group-hover:text-brand-orange transition-colors">
                {app.title}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. OUR 5-STEP INSTALLATION PROCESS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            WORKFLOW
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Our Installation Process
          </h2>
          <p className="text-gray-600 text-sm">
            Every concertina coil project follows rigorous safety and structural alignment standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {installationSteps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-3 relative group hover:border-brand-orange transition-all"
            >
              <div className="text-2xl font-black text-brand-orange">{step.num}</div>
              <h4 className="font-extrabold text-brand-dark text-sm">{step.title}</h4>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. PRICE FACTORS & WHY CHOOSE US */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Price Factors */}
          <div className="lg:col-span-6 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <h3 className="text-2xl font-black text-brand-dark flex items-center gap-3">
              <i className="fas fa-calculator text-brand-orange" />
              Concertina Coil Price Factors in Chennai
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Concertina coil pricing is estimated transparently based on key technical project metrics:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pricingFactors.map((factor, idx) => (
                <div key={idx} className="flex items-center gap-2 p-3 bg-[#fafaf7] rounded-xl border border-gray-150 text-xs font-bold text-gray-800">
                  <i className="fas fa-chevron-right text-brand-orange text-[10px]" />
                  <span>{factor}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose JFencing */}
          <div className="lg:col-span-6 bg-[#111111] text-white p-8 rounded-3xl border border-white/10 shadow-xl space-y-6 flex flex-col justify-between">
            <div>
              <div className="inline-block bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                HIGH SECURITY EXPERTS
              </div>
              <h3 className="text-2xl font-black text-white mb-4">Why Choose JFencing?</h3>
              <div className="space-y-3">
                {[
                  "Premium Grade Hot-Dip Galvanized Razor Steel Wire",
                  "Heavy-Duty Custom Y-Brackets & Angle Anchors",
                  "Certified Professional Installation Technicians",
                  "Full Site Security Threat & Vulnerability Audit",
                  "Timely Project Execution - Zero Operational Delay",
                  "Transparent Direct Pricing Across All 38 Districts of TN"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs font-bold text-gray-200">
                    <i className="fas fa-shield-cat text-brand-orange" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <Link href="/contact" className="btn-pill btn-pill-orange w-full text-center text-xs font-black">
                Get Free Site Inspection & Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CONCERTINA FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm">
            Answers to common questions about razor coil durability, wall mounting, and material specs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 ${isOpen ? "bg-white border-brand-orange shadow-md" : "bg-white border-gray-200"
                  }`}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex justify-between items-center gap-4 focus:outline-none cursor-pointer"
                >
                  <h3 className="font-extrabold text-sm sm:text-base text-brand-dark">
                    {faq.q}
                  </h3>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-all ${isOpen
                      ? "bg-brand-orange text-white border-brand-orange"
                      : "bg-gray-100 text-gray-500 border-gray-200"
                      }`}
                  >
                    <i className={`fas fa-chevron-down text-xs ${isOpen ? "rotate-180" : ""}`} />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-gray-600 text-xs sm:text-sm leading-relaxed border-t border-gray-100">
                    <p className="font-medium">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. DISTRICT COVERAGE & KEYWORDS */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-md shadow-gray-100/80 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                <i className="fas fa-map-location-dot text-sm" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-brand-dark">
                  Concertina Coil Fencing Services Across Tamil Nadu
                </h3>
                <p className="text-[11px] font-medium text-gray-500">
                  Providing professional supply & installation across major districts
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping" />
              Statewide Coverage
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {tnDistricts.map((district, idx) => (
              <div
                key={idx}
                className="group relative bg-[#fafaf7] hover:bg-white border border-gray-200/80 hover:border-brand-orange/50 rounded-2xl p-3 text-center transition-all duration-300 hover:shadow-md hover:shadow-brand-orange/10 hover:-translate-y-0.5 cursor-default"
              >
                <div className="flex items-center justify-center gap-1.5 text-xs font-extrabold text-gray-800 group-hover:text-brand-orange transition-colors">
                  <i className="fas fa-location-dot text-[10px] text-gray-400 group-hover:text-brand-orange transition-colors" />
                  <span>{district}</span>
                </div>
                <div className="text-[10px] font-medium text-gray-400 mt-0.5 group-hover:text-gray-600 transition-colors">
                  Concertina Coil Fencing
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-md shadow-gray-100/80 space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-500 border-b border-gray-100 pb-3">
            <i className="fas fa-magnifying-glass text-brand-orange text-xs" />
            <span>Search Keywords & Specs</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {searchKeywords.map((kw, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 bg-[#fafaf7] hover:bg-white border border-gray-200/80 hover:border-brand-orange/40 text-gray-700 hover:text-brand-orange text-xs font-semibold px-3.5 py-1.5 rounded-full hover:shadow-sm transition-all cursor-default"
              >
                <span className="text-gray-400 text-[10px]">#</span>
                {kw}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FINAL CALL TO ACTION */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#161616] via-[#111111] to-[#0a0a0a] border border-white/10 p-8 sm:p-12 lg:p-16 shadow-2xl">
          {/* Ambient Lighting & Mesh Pattern */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-brand-orange/15 text-brand-orange text-xs font-black px-4 py-2 rounded-full uppercase tracking-wider border border-brand-orange/30 shadow-inner">
              <i className="fas fa-[#fde8e8] fa-shield-cat text-brand-orange animate-pulse" />
              <span>HIGH SECURITY RAZOR BARRIER</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
              Looking for High-Security Concertina Coil Fencing in <span className="text-brand-orange">Chennai?</span>
            </h2>

            {/* Subtitle */}
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
              Safeguard your industrial and commercial assets with durable razor coil security solutions from JFencing. Contact our specialists today for a free site assessment and quote.
            </p>

            {/* Trust Highlights Row */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-2">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 backdrop-blur-sm">
                <i className="fas fa-[#fde8e8] fa-shield-halved text-brand-orange" />
                <span>Hot-Dip Galvanized Razor Wire</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 backdrop-blur-sm">
                <i className="fas fa-clock text-brand-orange" />
                <span>Free On-Site Vulnerability Audit</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 backdrop-blur-sm">
                <i className="fas fa-tags text-brand-orange" />
                <span>Direct Factory Prices</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                className="btn-pill btn-pill-orange text-xs sm:text-sm px-8 py-4 shadow-xl shadow-brand-orange/20 hover:scale-105 transition-transform"
              >
                <i className="fas fa-phone-volume mr-2" />
                <span>Call Specialist: {siteConfig.phone}</span>
              </a>

              <Link
                href="/contact"
                className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-8 py-4 shadow-xl hover:scale-105 transition-transform"
              >
                <span>Get Free Site Inspection</span>
                <span className="btn-icon-wrapper">
                  <i className="fas fa-arrow-right text-xs" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
