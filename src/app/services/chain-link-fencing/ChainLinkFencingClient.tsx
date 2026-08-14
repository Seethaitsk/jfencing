"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import { siteConfig } from "@/config/siteConfig";

export default function ChainLinkFencingClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const heroBadges = [
    "10+ Years Experience",
    "Service Across Tamil Nadu",
    "Quality Fencing Materials",
    "Skilled Installation Team",
    "Free Site Inspection",
    "Timely Project Completion",
  ];

  const whyChooseReasons = [
    {
      title: "Cost-Effective Solution",
      desc: "Chain link fencing provides excellent security at a fraction of the cost of heavy compound walls while covering expansive property perimeters.",
      icon: "fa-coins",
    },
    {
      title: "Better Visibility & Ventilation",
      desc: "The open diamond mesh design allows natural airflow and unobstructed sight lines for continuous security monitoring.",
      icon: "fa-eye",
    },
    {
      title: "Low Maintenance",
      desc: "Galvanized zinc and PVC protective layers resist weather elements, requiring zero recurring painting or repair upkeep.",
      icon: "fa-screwdriver-wrench",
    },
    {
      title: "Quick Installation",
      desc: "Pre-stressed RCC posts and woven wire mesh enable rapid site installation with minimal operational downtime.",
      icon: "fa-bolt",
    },
    {
      title: "Durable Weatherproof Materials",
      desc: "GI and UV-stabilized PVC coatings provide extreme immunity against monsoon moisture, sun heat, and rust.",
      icon: "fa-shield-halved",
    },
  ];

  const fencingTypes = [
    {
      title: "GI Chain Link Fencing",
      icon: "fa-border-all",
      desc: "Manufactured using heavy hot-dip galvanized steel wire that provides outstanding break strength and rust resistance. Ideal for industrial and agricultural perimeters.",
      bestFor: [
        "Agricultural lands",
        "Industrial properties",
        "Open plots",
        "Commercial sites",
        "Factory premises",
      ],
    },
    {
      title: "PVC Chain Link Fencing",
      icon: "fa-layer-group",
      desc: "Features an extruded UV-stabilized polymer PVC layer over high-tensile steel wire. Enhances property aesthetics and provides maximum weather shielding.",
      bestFor: [
        "Residential properties",
        "Schools & Colleges",
        "Gardens & Parks",
        "Sports grounds",
        "Commercial buildings",
      ],
    },
    {
      title: "Heavy Duty Chain Link Fencing",
      icon: "fa-cubes",
      desc: "Utilizes thick gauge wire (8 SWG / 10 SWG) paired with reinforced RCC cement pillars for high-impact security against forced entry.",
      bestFor: [
        "Warehouses",
        "Industrial sites",
        "Factories",
        "High-security areas",
        "Commercial properties",
      ],
    },
  ];

  const applications = [
    { title: "Agricultural Land Fencing", icon: "fa-wheat-awn" },
    { title: "Factory Fencing", icon: "fa-industry" },
    { title: "Warehouse Protection", icon: "fa-warehouse" },
    { title: "School & College Fencing", icon: "fa-school" },
    { title: "Sports Grounds", icon: "fa-volleyball" },
    { title: "Open Plot Fencing", icon: "fa-map" },
    { title: "Garden Fencing", icon: "fa-tree" },
    { title: "Industrial Properties", icon: "fa-city" },
    { title: "Commercial Buildings", icon: "fa-building" },
    { title: "Residential Properties", icon: "fa-house" },
  ];

  const materialsUsed = [
    "GI Chain Link Mesh",
    "PVC Coated Chain Link Mesh",
    "RCC Fencing Posts",
    "Stone Fencing Posts",
    "GI Binding Wire",
    "Support Structures",
    "Heavy Galvanized Tension Wires",
  ];

  const installationSteps = [
    {
      num: "01",
      title: "Site Inspection",
      desc: "Our team visits the property to conduct precise boundary measurements and assess ground terrain conditions.",
    },
    {
      num: "02",
      title: "Material Selection",
      desc: "We guide customers in choosing the optimal mesh aperture size, wire gauge thickness, and post structural type.",
    },
    {
      num: "03",
      title: "Post Installation",
      desc: "RCC cement posts or stone pillars are deeply embedded in concrete footings at standardized 8ft–10ft centers.",
    },
    {
      num: "04",
      title: "Mesh Tensioning & Fixing",
      desc: "The chain link mesh is stretched, aligned, and mechanically fastened with GI binding wires for zero sagging.",
    },
    {
      num: "05",
      title: "Final Quality Check",
      desc: "Every post and mesh panel undergoes rigorous stability testing before project sign-off.",
    },
  ];

  const pricingFactors = [
    "Total Running Feet (Linear Distance)",
    "Fence Height (4ft to 12ft options)",
    "Wire Thickness Gauge (8, 10, 12 SWG)",
    "Mesh Aperture Size (2\"x2\" / 3\"x3\")",
    "RCC Cement vs Stone Post Type",
    "Site Terrain & Excavation Needs",
    "Material Grade (GI vs PVC Coated)",
    "Transportation & Labor Logistics",
  ];

  const faqs = [
    {
      q: "Which chain link fencing is best?",
      a: "GI chain link fencing provides excellent structural durability and economy for large lands, while PVC-coated fencing offers additional coastal weather protection and an attractive color finish for homes and schools.",
    },
    {
      q: "How long does chain link fencing last?",
      a: "Quality hot-dip galvanized and PVC-coated chain link fences last 20 to 25+ years when installed with heavy RCC concrete post footings.",
    },
    {
      q: "Is chain link fencing suitable for industrial properties?",
      a: "Yes. Heavy-duty 8 SWG or 10 SWG chain link fencing is widely used for factories, logistics yards, and warehouses due to its high impact resistance and clear security monitoring.",
    },
    {
      q: "Can chain link fencing be customized?",
      a: "Yes. Mesh height (4ft to 12ft), mesh hole size, wire thickness, post type, and top barb strands can be customized to match your exact budget and safety needs.",
    },
    {
      q: "How long does a chain link fencing project take?",
      a: "Execution timeline depends on site distance and ground conditions. Our skilled teams average 300–500 linear feet of post alignment and mesh installation per day.",
    },
  ];

  const tnDistricts = [
    "Chennai", "Chengalpattu", "Kanchipuram", "Tiruvallur", "Vellore",
    "Salem", "Coimbatore", "Trichy", "Erode", "Madurai", "Tiruppur",
    "Thoothukudi", "Tirunelveli", "Dindigul", "Thanjavur", "Cuddalore",
    "Villupuram", "Krishnagiri", "Dharmapuri", "Namakkal", "Karur", "Pudukkottai"
  ];

  const searchKeywords = [
    "Price Chain Link Fencing", "Chain Link Fencing Nearby", "Online Chain Link Fencing",
    "Black Chain Link Fencing", "New Chain Link Fencing", "GI Chain Link Fencing",
    "PVC Coated Chain Link Fencing", "Chain Link Fencing Cost", "Chain Link Fencing Rate",
    "Green Chain Link Fencing", "Vinyl Chain Link Fencing", "Garden Chain Link Fencing",
    "Chain Link Fencing Supplies", "Chain Link Fencing Companies Nearby", "How Much Does Chain Link Fencing Cost"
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
                <i className="fas fa-border-all text-brand-orange" />
                Chain Link Fencing Contractors in Chennai
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                Chain Link Fencing in <span className="text-brand-orange">Chennai & Tamil Nadu</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Secure Your Property with Trusted Chain Link Fencing Services Across Tamil Nadu. High-durability GI & PVC Coated Wire Mesh Solutions for Residential, Industrial & Agricultural Land.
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
                <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Chain Link Fencing" }]} />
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
                  src="/images/services/ss1.png"
                  alt="Chain Link Fencing Contractors in Chennai"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    GI & PVC Mesh
                  </span>
                  <span className="text-xs font-extrabold text-brand-orange bg-white px-3 py-1.5 rounded-lg shadow-md">
                    20+ Years Lifespan
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-brand-orange text-white px-4 py-3 rounded-2xl shadow-xl border border-white/20 flex items-center gap-3">
                <i className="fas fa-award text-2xl text-white" />
                <div>
                  <div className="text-sm font-black leading-none">100% Quality</div>
                  <div className="text-[10px] font-bold uppercase opacity-90">Hot-Dip Galvanized</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. OVERVIEW SECTION (COMPACT SPACING) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PREMIUM CHAIN LINK FENCING CONTRACTORS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Durable & Affordable Perimeter Protection for Every Property
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              JFencing provides professional <strong className="text-gray-900">Chain Link Fencing in Chennai</strong> and throughout Tamil Nadu using premium-quality materials and expert installation methods. Our experienced fencing contractors deliver durable, affordable, and long-lasting fencing solutions for residential, commercial, industrial, and agricultural properties.
            </p>
            <p>
              Chain Link Fencing is manufactured using high-tensile galvanized steel wire mesh supported by RCC or stone fencing posts to provide superior strength, structural stability, and perimeter deterrence.
            </p>
            <p>
              Compared to traditional masonry compound walls, chain link fencing offers a cost-effective, adaptable, and highly practical solution for securing vast boundaries while preserving complete visibility and natural airflow. It is widely specified for industrial complexes, factories, warehouses, schools, sports arenas, agricultural fields, and open plot demarcations.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY PROPERTY OWNERS CHOOSE CHAIN LINK FENCING */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            KEY BENEFITS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Property Owners Choose Chain Link Fencing
          </h2>
          <p className="text-gray-600 text-sm">
            Chain link fencing has become one of the most widely specified boundary security systems due to its unmatched versatility, low maintenance, and cost efficiency.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {whyChooseReasons.map((reason, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200/90 shadow-sm hover:border-brand-orange/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                  <i className={`fas ${reason.icon}`} />
                </div>
                <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
                  {reason.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  {reason.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TYPES OF CHAIN LINK FENCING WE OFFER */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            MESH OPTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Types of Chain Link Fencing We Offer
          </h2>
          <p className="text-gray-600 text-sm">
            Select from our specialized chain link fencing models engineered for high anti-corrosion performance across varied environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {fencingTypes.map((type, idx) => (
            <div
              key={idx}
              className="bg-white p-7 rounded-3xl border border-gray-200/90 shadow-sm hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Top Horizontal Light-Red Pill Bar with Centered Red Icon */}
                <div className="w-full bg-[#fde8e8] py-2.5 rounded-full flex items-center justify-center text-brand-orange text-lg shadow-inner">
                  <i className={`fas ${type.icon}`} />
                </div>

                <h3 className="text-xl font-black text-brand-dark group-hover:text-brand-orange transition-colors">
                  {type.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  {type.desc}
                </p>

                <div className="pt-3">
                  <div className="text-[11px] font-black uppercase text-brand-orange mb-2">Best For:</div>
                  <div className="space-y-1.5">
                    {type.bestFor.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-center gap-2 text-xs font-semibold text-gray-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-gray-100">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-extrabold text-brand-orange group-hover:text-brand-dark transition-colors"
                >
                  <span>Request Quote For {type.title}</span>
                  <i className="fas fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. APPLICATIONS & MATERIALS GRID */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        {/* Applications */}
        <div className="space-y-6">
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
              Applications of Chain Link Fencing
            </h2>
            <p className="text-gray-600 text-sm">
              We install customized chain link fencing across diverse residential, commercial, industrial, and institutional properties.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {applications.map((app, idx) => (
              <div
                key={idx}
                className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm text-center space-y-2 hover:border-brand-orange hover:shadow-md transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-base mx-auto group-hover:bg-brand-orange group-hover:text-white transition-colors">
                  <i className={`fas ${app.icon}`} />
                </div>
                <div className="text-xs font-bold text-gray-800 group-hover:text-brand-orange transition-colors">
                  {app.title}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Materials Used */}
        <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-lg">
              <i className="fas fa-boxes-stacked" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-brand-dark">Quality Materials Used</h3>
              <p className="text-xs text-gray-500 font-medium">We specify top-grade materials for lifetime fence performance</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {materialsUsed.map((mat, idx) => (
              <div
                key={idx}
                className="bg-[#fafaf7] border border-gray-200 text-gray-800 font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2"
              >
                <i className="fas fa-check-circle text-brand-orange text-xs" />
                <span>{mat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR 5-STEP INSTALLATION PROCESS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            WORKFLOW
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Our Professional Installation Process
          </h2>
          <p className="text-gray-600 text-sm">
            Every chain link fencing project follows a structured 5-step engineering workflow to ensure maximum structural stability.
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

      {/* 7. PRICE FACTORS & WHY CHOOSE US */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Price Factors */}
          <div className="lg:col-span-6 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <h3 className="text-2xl font-black text-brand-dark flex items-center gap-3">
              <i className="fas fa-calculator text-brand-orange" />
              Chain Link Fencing Price Factors
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              The cost of chain link fencing in Chennai is calculated transparently based on key site parameters:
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
                TRUSTED CONTRACTORS
              </div>
              <h3 className="text-2xl font-black text-white mb-4">Why Choose JFencing?</h3>
              <div className="space-y-3">
                {[
                  "10+ Years Dedicated Fencing Expertise",
                  "Direct Manufacturer Material Pricing",
                  "Skilled In-House Technical Technicians",
                  "Modern Concrete Post Anchoring",
                  "Turnkey On-Time Project Completion",
                  "Transparent Budget Quotes - No Hidden Fees",
                  "Service Coverage Across All 38 Districts of TN"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs font-bold text-gray-200">
                    <i className="fas fa-shield-halved text-brand-orange" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <Link href="/contact" className="btn-pill btn-pill-orange w-full text-center text-xs font-black">
                Get Your Custom Quote Today
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CHAIN LINK FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm">
            Answers to common questions about GI mesh, PVC coating, post selection, and project timelines.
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

      {/* 9. DISTRICT COVERAGE & KEYWORDS */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-md shadow-gray-100/80 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                <i className="fas fa-map-location-dot text-sm" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-brand-dark">
                  Chain Link Fencing Services Across Tamil Nadu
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
                  Chain Link Fencing
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-md shadow-gray-100/80 space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-500 border-b border-gray-100 pb-3">
            <i className="fas fa-magnifying-glass text-brand-orange text-xs" />
            <span>Search Keywords & Service Terms</span>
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

      {/* 10. FINAL CALL TO ACTION */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#161616] via-[#111111] to-[#0a0a0a] border border-white/10 p-8 sm:p-12 lg:p-16 shadow-2xl">
          {/* Ambient Lighting & Mesh Pattern */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-brand-orange/15 text-brand-orange text-xs font-black px-4 py-2 rounded-full uppercase tracking-wider border border-brand-orange/30 shadow-inner">
              <i className="fas fa-bolt text-brand-orange animate-pulse" />
              <span>FREE SITE ASSESSMENT & TRANSPARENT QUOTE</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
              Looking for Professional Chain Link Fencing in <span className="text-brand-orange">Chennai?</span>
            </h2>

            {/* Subtitle */}
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
              Safeguard your property boundaries with long-lasting GI & PVC Coated chain link fencing solutions from JFencing. Contact our team today for a free site assessment and transparent quotation.
            </p>

            {/* Trust Highlights Row */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-2">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 backdrop-blur-sm">
                <i className="fas fa-shield-halved text-brand-orange" />
                <span>100% Galvanized & Rust Proof</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 backdrop-blur-sm">
                <i className="fas fa-clock text-brand-orange" />
                <span>Same-Day Site Assessment</span>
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
