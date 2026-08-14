"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import { siteConfig } from "@/config/siteConfig";

export default function PVCChainLinkClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const heroBadges = [
    "100% Rust Proof",
    "UV Stabilized PVC",
    "4 Color Options",
    "10+ Yrs Lifespan",
    "Free Site Inspection",
    "Service Across TN",
  ];

  const usageDomains = [
    {
      title: "Residential Properties",
      desc: "Widely specified around houses, villas, apartments, and private grounds to ensure boundary privacy while preserving air movement.",
      icon: "fa-house-user",
    },
    {
      title: "Gardens & Parks",
      desc: "The organic green PVC coating blends naturally into flora, making it ideal for municipal parks and landscape boundaries.",
      icon: "fa-tree",
    },
    {
      title: "Schools & Playgrounds",
      desc: "Educational institutions prefer PVC-coated fencing because it creates child-safe boundaries without dark enclosed visuals.",
      icon: "fa-school",
    },
    {
      title: "Industrial Premises",
      desc: "Factories and storage yards install heavy-duty PVC chain link to resist chemical vapors and coastal salt humidity.",
      icon: "fa-industry",
    },
    {
      title: "Agricultural Lands",
      desc: "Farm owners protect crops, orchards, and livestock from animal intrusion with low-maintenance weather-sealed mesh.",
      icon: "fa-wheat-awn",
    },
    {
      title: "Sports Grounds",
      desc: "Cricket practice nets, football perimeters, and tennis courts rely on flexible, impact-absorbing PVC-coated mesh.",
      icon: "fa-volleyball",
    },
  ];

  const fencingTypes = [
    {
      title: "Green PVC Chain Link Fencing",
      icon: "fa-leaf text-emerald-600",
      desc: "The most popular option for outdoor environments. Its vibrant natural green finish complements gardens, farms, and school playgrounds.",
      bestFor: [
        "Residential properties",
        "Gardens & public parks",
        "Schools & colleges",
        "Agricultural lands",
        "Recreational playgrounds",
      ],
    },
    {
      title: "Black PVC Chain Link Fencing",
      icon: "fa-border-all text-gray-900",
      desc: "Delivers a sleek, modern, and high-contrast appearance preferred by corporate offices, modern commercial spaces, and warehouses.",
      bestFor: [
        "Commercial properties",
        "Industrial premises",
        "Logistics warehouses",
        "Corporate office buildings",
        "Modern layouts",
      ],
    },
    {
      title: "Heavy-Duty PVC Chain-Link Fencing",
      icon: "fa-shield-halved text-brand-orange",
      desc: "Manufactured using thick gauge wire (8 SWG / 10 SWG) encapsulated in heavy PVC polymer for extreme impact and wear protection.",
      bestFor: [
        "Factory compounds",
        "Industrial heavy sites",
        "Port storage yards",
        "High-security warehouses",
        "Large commercial plots",
      ],
    },
    {
      title: "Customized PVC Chain Link Fencing",
      icon: "fa-sliders text-brand-orange",
      desc: "Custom-tailored in mesh height (4ft to 12ft), wire aperture, post type, and custom color coating to suit exact architectural specs.",
      bestFor: [
        "Sports arenas & courts",
        "Gated layout developments",
        "Custom commercial lands",
        "Special perimeter projects",
        "Institutional campuses",
      ],
    },
  ];

  const colorOptions = [
    {
      name: "Green PVC",
      code: "bg-emerald-600",
      textColor: "text-emerald-700",
      borderColor: "border-emerald-200",
      desc: "Blends seamlessly into landscapes, gardens, and farms. Most popular choice.",
    },
    {
      name: "Black PVC",
      code: "bg-gray-900",
      textColor: "text-gray-900",
      borderColor: "border-gray-300",
      desc: "Sleek, modern, and professional aesthetic for commercial & industrial sites.",
    },
    {
      name: "Blue PVC",
      code: "bg-blue-600",
      textColor: "text-blue-700",
      borderColor: "border-blue-200",
      desc: "Custom color option ideal for sports courts, institutions & theme parks.",
    },
    {
      name: "Grey PVC",
      code: "bg-gray-500",
      textColor: "text-gray-600",
      borderColor: "border-gray-200",
      desc: "Subtle industrial finish matching corporate factories and warehouse walls.",
    },
  ];

  const keyFeatures = [
    "100% Rust & Corrosion Resistance",
    "UV-Stabilized Weather Proof Polymer",
    "Smooth & Child-Safe Aesthetic Finish",
    "Zero Recurring Maintenance Needs",
    "Flexible Custom Height & Mesh Sizes",
    "Open Mesh Airflow & Sight Clearance",
    "High-Impact Tensile Galvanized Core Wire",
  ];

  const faqs = [
    {
      q: "Is PVC chain link fencing rust proof?",
      a: "Yes. The dual-layer protection (hot-dip galvanization + thick extruded PVC outer layer) completely seals the inner steel wire against water, salt, and oxygen rust.",
    },
    {
      q: "Which color is commonly used?",
      a: "Green PVC chain link is the most popular choice because it blends harmoniously into trees, grass, and outdoor landscapes.",
    },
    {
      q: "Is PVC fencing suitable for outdoor use?",
      a: "Yes. It is specifically formulated with UV inhibitors for outdoor exposure in high heat, heavy monsoon rain, and coastal humidity.",
    },
    {
      q: "How long does PVC chain link fencing last?",
      a: "When installed with pre-stressed concrete or stone posts, PVC chain link fencing lasts 20 to 25+ years with zero painting or rust treatment.",
    },
  ];

  const tnDistricts = [
    "Chennai", "Chengalpattu", "Kanchipuram", "Coimbatore", "Salem",
    "Trichy", "Erode", "Madurai", "Vellore", "Tiruppur", "Thanjavur",
    "Dindigul", "Cuddalore", "Villupuram", "Krishnagiri", "Dharmapuri"
  ];

  const searchKeywords = [
    "Price PVC Chain Link Fencing", "PVC Chain Link Fencing Nearby", "White PVC Chain Link Fencing",
    "Black PVC Chain Link Fencing", "Online PVC Chain Link Fencing", "Green PVC Chain Link Fencing",
    "New PVC Chain Link Fencing", "Buy PVC Chain Link Fencing", "Grey PVC Chain Link Fencing",
    "Vinyl PVC Chain Link Fencing", "PVC Chain Link Fencing Rate", "PVC Coated Wire Mesh Price"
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
                <i className="fas fa-layer-group text-brand-orange" />
                PVC Chain Link Fencing Contractors in Chennai
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                PVC Chain Link Fencing in <span className="text-brand-orange">Chennai & Tamil Nadu</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Weather-Resistant PVC Chain Link Fencing Solutions Across Tamil Nadu. Premium Green, Black, Blue & Grey PVC Coated Mesh for Homes, Sports Grounds & Industrial Sites.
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
                <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "PVC Chain Link Fencing" }]} />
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
                  alt="PVC Chain Link Fencing Contractors in Chennai"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    UV Coated Polymer
                  </span>
                  <span className="text-xs font-extrabold text-brand-orange bg-white px-3 py-1.5 rounded-lg shadow-md">
                    100% Rust Proof
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-brand-orange text-white px-4 py-3 rounded-2xl shadow-xl border border-white/20 flex items-center gap-3">
                <i className="fas fa-[#fde8e8] fa-leaf text-2xl text-white" />
                <div>
                  <div className="text-sm font-black leading-none">Green & Black Mesh</div>
                  <div className="text-[10px] font-bold uppercase opacity-90">Weatherproof Guarantee</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. OVERVIEW (COMPACT SPACING) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            WHAT IS PVC CHAIN LINK FENCING?
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Superior Corrosion Shielding & Modern Aesthetic Appeal
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Jayam Fencing provides professional <strong className="text-gray-900">PVC Chain Link Fencing in Chennai</strong> and throughout Tamil Nadu for residential, industrial, commercial, agricultural, and institutional properties. Our PVC-coated fencing solutions offer excellent durability, improved appearance, and long-lasting protection against rust and harsh weather conditions.
            </p>
            <p>
              PVC Chain Link Fencing is manufactured using high-tensile galvanized steel wire mesh that is coated with Polyvinyl Chloride (PVC) to provide an impermeable barrier against atmospheric moisture, salt air, and sun heat degradation.
            </p>
            <p>
              The smooth PVC layer not only extends the operational life of the wire mesh but also delivers a vibrant, clean appearance in green, black, blue, or grey colors. Unlike bare steel fences, PVC-coated mesh will never flake, peel, or rust, making it the premier choice for coastal Chennai and high-humidity areas.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHERE PVC CHAIN LINK FENCING IS USED */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            APPLICATIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Where PVC Chain Link Fencing is Used
          </h2>
          <p className="text-gray-600 text-sm">
            Because of its rust-resistant coating and attractive appearance, PVC chain link fencing is specified across a wide variety of sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {usageDomains.map((domain, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200/90 shadow-sm hover:border-brand-orange/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                  <i className={`fas ${domain.icon}`} />
                </div>
                <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
                  {domain.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  {domain.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TYPES OF PVC CHAIN LINK FENCING */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            FENCING MODELS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Types of PVC Chain Link Fencing We Offer
          </h2>
          <p className="text-gray-600 text-sm">
            Select from our specialized PVC-coated wire mesh grades designed for high visual appeal and weather resistance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {fencingTypes.map((type, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200/90 shadow-sm hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Top Horizontal Light-Red Pill Bar with Centered Red Icon */}
                <div className="w-full bg-[#fde8e8] py-2.5 rounded-full flex items-center justify-center text-brand-orange text-lg shadow-inner">
                  <i className={`fas ${type.icon.split(" ")[0]}`} />
                </div>

                <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
                  {type.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed font-medium">
                  {type.desc}
                </p>

                <div className="pt-2">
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

              <div className="pt-4 mt-4 border-t border-gray-100">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-extrabold text-brand-orange group-hover:text-brand-dark transition-colors"
                >
                  <span>Get Estimate For {type.title}</span>
                  <i className="fas fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. AVAILABLE COLOR OPTIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1 rounded-full uppercase tracking-wider">
              COLOR SELECTION
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-brand-dark">
              Available PVC Color Options
            </h3>
            <p className="text-xs sm:text-sm text-gray-600">
              Customize your wire mesh boundary in 4 durable UV-stabilized polymer colors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {colorOptions.map((color, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border ${color.borderColor} bg-[#fafaf7] space-y-3 text-center hover:shadow-md transition-all`}
              >
                <div className={`w-12 h-12 rounded-full ${color.code} mx-auto shadow-md border-2 border-white`} />
                <div className={`font-black text-sm ${color.textColor}`}>{color.name}</div>
                <p className="text-xs text-gray-600 leading-relaxed font-medium">{color.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. KEY FEATURES & WHY CHOOSE US */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Key Features */}
          <div className="lg:col-span-6 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <h3 className="text-2xl font-black text-brand-dark flex items-center gap-3">
              <i className="fas fa-shield-halved text-brand-orange" />
              Key Features of PVC Chain Link
            </h3>
            <div className="space-y-3">
              {keyFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-[#fafaf7] rounded-xl border border-gray-150 text-xs font-bold text-gray-800">
                  <i className="fas fa-check-circle text-brand-orange text-sm shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Jayam Fencing */}
          <div className="lg:col-span-6 bg-[#111111] text-white p-8 rounded-3xl border border-white/10 shadow-xl space-y-6 flex flex-col justify-between">
            <div>
              <div className="inline-block bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                TRUSTED PVC CONTRACTORS
              </div>
              <h3 className="text-2xl font-black text-white mb-4">Why Choose Jayam Fencing?</h3>
              <div className="space-y-3">
                {[
                  "Professional PVC Chain Link Fencing Installation",
                  "100% Prime Galvanized Steel & UV PVC Coating",
                  "Customized Mesh Heights (4ft to 12ft)",
                  "Residential, Commercial & Industrial Fencing Options",
                  "Agricultural Crop & Livestock Boundary Protection",
                  "Durable Weatherproof Performance for Coastal TN",
                  "Fast Turnkey Execution Across All TN Districts"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs font-bold text-gray-200">
                    <i className="fas fa-star text-brand-orange" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <Link href="/contact" className="btn-pill btn-pill-orange w-full text-center text-xs font-black">
                Request Free Site Inspection & Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PVC FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm">
            Find answers regarding PVC rust resistance, color options, and outdoor lifespan.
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

      {/* 8. DISTRICT COVERAGE & KEYWORDS */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-md shadow-gray-100/80 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                <i className="fas fa-map-location-dot text-sm" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-brand-dark">
                  PVC Chain Link Fencing Services Across Tamil Nadu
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
                  PVC Chain Link Fencing
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-md shadow-gray-100/80 space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-500 border-b border-gray-100 pb-3">
            <i className="fas fa-magnifying-glass text-brand-orange text-xs" />
            <span>Search Keywords & Terms</span>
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

      {/* 9. FINAL CALL TO ACTION */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#161616] via-[#111111] to-[#0a0a0a] border border-white/10 p-8 sm:p-12 lg:p-16 shadow-2xl">
          {/* Ambient Lighting & Mesh Pattern */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-brand-orange/15 text-brand-orange text-xs font-black px-4 py-2 rounded-full uppercase tracking-wider border border-brand-orange/30 shadow-inner">
              <i className="fas fa-layer-group text-brand-orange animate-pulse" />
              <span>WEATHERPROOF PVC COATING</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
              Looking for Weatherproof PVC Chain Link Fencing in <span className="text-brand-orange">Chennai?</span>
            </h2>

            {/* Subtitle */}
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
              Enhance your property aesthetics and boundary security with long-lasting PVC coated mesh fencing from Jayam Fencing. Contact us today for a free site estimate.
            </p>

            {/* Trust Highlights Row */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-2">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 backdrop-blur-sm">
                <i className="fas fa-shield-halved text-brand-orange" />
                <span>100% Rust & Weather Proof</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 backdrop-blur-sm">
                <i className="fas fa-[#fde8e8] fa-palette text-brand-orange" />
                <span>4 UV-Stabilized Color Options</span>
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
