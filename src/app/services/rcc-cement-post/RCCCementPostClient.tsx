"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import { siteConfig } from "@/config/siteConfig";

export default function RCCCementPostClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const heroBadges = [
    "High-Strength RCC",
    "Long Service Life",
    "Weather Resistant",
    "Professional Installation",
    "Custom Sizes Available",
    "Service Across TN",
  ];

  const advantages = [
    {
      title: "High Structural Strength",
      desc: "Reinforced steel core bars embedded in high-density concrete withstand high wire tension, wind pressure, and mechanical impacts.",
      icon: "fa-shield-halved",
    },
    {
      title: "30+ Years Service Life",
      desc: "Impervious to moisture rot, termite attacks, and rust. Ensures permanent boundary stability for decades.",
      icon: "fa-award",
    },
    {
      title: "All-Weather Resistance",
      desc: "Designed for continuous outdoor exposure against severe monsoon rains, coastal humidity, and scorching sun heat.",
      icon: "fa-cloud-sun-rain",
    },
    {
      title: "Zero Maintenance Requirements",
      desc: "Unlike wooden or iron pipes, RCC concrete pillars require no painting, chemical treatment, or replacement.",
      icon: "fa-screwdriver-wrench",
    },
    {
      title: "Cost-Effective Long-Term Value",
      desc: "Delivers maximum return on investment through zero upkeep costs and unbreakable boundary security.",
      icon: "fa-coins",
    },
  ];

  const applications = [
    {
      title: "Agricultural Land Fencing",
      icon: "fa-wheat-awn",
      desc: "Provides immovable structural support for barbed wire and chain link fencing around farms, coconut groves, and plantations.",
    },
    {
      title: "Industrial Property Fencing",
      icon: "fa-industry",
      desc: "Heavy-duty concrete pillars built for factory compounds, logistics warehouses, and high-tension perimeter walls.",
    },
    {
      title: "Open Plot Protection",
      icon: "fa-map",
      desc: "Establishes permanent, legally binding property boundaries for vacant real estate plots to block encroachment.",
    },
    {
      title: "Commercial Boundaries",
      icon: "fa-building",
      desc: "Supports clean chain link or PVC mesh around commercial layouts, business parks, and institutional campuses.",
    },
    {
      title: "Farmhouses & Residences",
      icon: "fa-house",
      desc: "Durable foundation pillars for residential villas, farmhouses, and gated community perimeter enclosures.",
    },
    {
      title: "Security Fencing Projects",
      icon: "fa-shield-cat",
      desc: "Heavy structural anchors engineered to support razor wire, concertina coils, and anti-climb security toppings.",
    },
  ];

  const postTypes = [
    {
      title: "Standard RCC Cement Posts",
      icon: "fa-ruler-vertical",
      desc: "Manufactured using prime grade cement and internal steel rebar. Provides reliable structural support for general fencing needs.",
      bestFor: [
        "Agricultural lands",
        "Open plots",
        "Residential fencing",
        "Farm boundaries",
        "Small commercial properties",
      ],
    },
    {
      title: "Heavy Duty RCC Cement Posts",
      icon: "fa-cubes",
      desc: "Engineered with thicker rebar cages and enlarged cross-sectional dimensions for maximum load-bearing capacity.",
      bestFor: [
        "Industrial properties",
        "Factory compounds",
        "Logistics warehouses",
        "Security razor wire fencing",
        "Large commercial projects",
      ],
    },
    {
      title: "Corner RCC Cement Posts",
      icon: "fa-[#fde8e8] fa-border-all",
      desc: "Reinforced 90-degree turning pillars designed to absorb multi-directional wire tension without leaning or sagging.",
      bestFor: [
        "Boundary corners",
        "Large acreages",
        "Layout developments",
        "Farm boundaries",
        "Security projects",
      ],
    },
    {
      title: "End RCC Cement Posts",
      icon: "fa-flag-checkered",
      desc: "Heavy terminal anchor pillars installed at the start and end of fencing stretches to hold wire tensioners.",
      bestFor: [
        "Fence starting points",
        "Fence ending points",
        "Long perimeter runs",
        "Industrial boundaries",
      ],
    },
    {
      title: "Customized RCC Cement Posts",
      icon: "fa-sliders",
      desc: "Custom manufactured in height (6ft to 12ft), cross-section thickness, and pre-molded wire hole spacing.",
      bestFor: [
        "Chain link fencing",
        "Barbed wire fencing",
        "PVC coated mesh",
        "Concertina coils",
        "Special engineering projects",
      ],
    },
  ];

  const faqs = [
    {
      q: "What is an RCC Cement Pole used for?",
      a: "RCC Cement Poles (Reinforced Cement Concrete) are structural support pillars used to anchor wire mesh, barbed wire, and concertina security fences firmly into the ground.",
    },
    {
      q: "Are RCC Cement Posts suitable for all fencing types?",
      a: "Yes. They are compatible with chain link mesh, barbed wire, PVC-coated fencing, razor concertina coils, and weld mesh panels.",
    },
    {
      q: "How long do RCC Cement Posts last?",
      a: "Quality high-density RCC posts reinforced with internal steel bars last 30 to 40+ years with zero maintenance.",
    },
    {
      q: "Can RCC Cement Posts withstand harsh weather conditions?",
      a: "Yes. Dense concrete matrix protects the internal steel from moisture, acidic soil, coastal air, monsoon rain, and solar heat.",
    },
    {
      q: "Do you provide complete installation services?",
      a: "Yes. JFencing provides end-to-end services including site measurement, post pit excavation, concrete grouting, line alignment, and wire fixing.",
    },
  ];

  const tnDistricts = [
    "Chennai", "Chengalpattu", "Kanchipuram", "Tiruvallur", "Vellore",
    "Salem", "Coimbatore", "Erode", "Trichy", "Madurai", "Tiruppur",
    "Dindigul", "Thanjavur", "Cuddalore", "Villupuram", "Krishnagiri"
  ];

  const searchKeywords = [
    "RCC Cement Pole", "RCC Cement Post", "RCC Cement Pole in Chennai",
    "RCC Cement Post in Chennai", "RCC Cement Pole Contractors", "RCC Cement Post Contractors",
    "RCC Fencing Posts Price", "Concrete Fencing Pole Rate", "RCC Fencing Pillars Tamil Nadu"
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
                <i className="fas fa-ruler-vertical text-brand-orange" />
                RCC Cement Pole & Post Contractors in Chennai
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                RCC Cement Pole & Post in <span className="text-brand-orange">Chennai & Tamil Nadu</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Strong and Durable RCC Cement Posts for Reliable Fencing Solutions Across Tamil Nadu. Heavy-Duty Steel-Reinforced Concrete Pillars for Farms, Industrial & Land Boundaries.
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
                <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "RCC Cement Post" }]} />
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
                  src="/images/home/ss.png"
                  alt="RCC Cement Pole & Post Contractors in Chennai"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    High Density Concrete
                  </span>
                  <span className="text-xs font-extrabold text-brand-orange bg-white px-3 py-1.5 rounded-lg shadow-md">
                    Steel Rebar Core
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-brand-orange text-white px-4 py-3 rounded-2xl shadow-xl border border-white/20 flex items-center gap-3">
                <i className="fas fa-shield-halved text-2xl text-white" />
                <div>
                  <div className="text-sm font-black leading-none">30+ Yrs Guarantee</div>
                  <div className="text-[10px] font-bold uppercase opacity-90">Zero Sagging Support</div>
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
            HIGH STRENGTH STRUCTURAL PILLARS
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Built for Extreme Load-Bearing Strength and Long-Term Performance
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Jayam Fencing provides high-quality <strong className="text-gray-900">RCC Cement Pole and RCC Cement Post</strong> installation services in Chennai and throughout Tamil Nadu. Our RCC posts are manufactured using prime-grade cement, coarse aggregate, and steel rebar cages to provide maximum structural support for all fencing systems.
            </p>
            <p>
              An RCC Cement Pole is one of the most critical structural foundation components in perimeter fencing. It provides the rigid support required to keep fencing wire meshes stretched taut without sagging over long distances.
            </p>
            <p>
              At <strong className="text-brand-orange">JFencing</strong>, our RCC Cement Posts offer high load-bearing capacity, weather resistance, and 30+ year lifespan, making them the ultimate anchor for agricultural, industrial, commercial, and open plot boundary security.
            </p>
          </div>
        </div>
      </section>

      {/* 3. ADVANTAGES OF RCC CEMENT POSTS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            KEY ADVANTAGES
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Advantages of RCC Cement Posts
          </h2>
          <p className="text-gray-600 text-sm">
            Discover why concrete reinforced posts are the superior structural choice over wood or iron pipes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((adv, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200/90 shadow-sm hover:border-brand-orange/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                  <i className={`fas ${adv.icon}`} />
                </div>
                <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
                  {adv.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  {adv.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. APPLICATIONS OF RCC CEMENT POLES */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            SECTOR APPLICATIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Applications of RCC Cement Poles
          </h2>
          <p className="text-gray-600 text-sm">
            RCC cement poles are widely used across multiple sectors for stable boundary protection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {applications.map((app, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200/90 shadow-sm hover:border-brand-orange/50 hover:shadow-lg transition-all duration-300 space-y-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-lg">
                <i className={`fas ${app.icon}`} />
              </div>
              <h3 className="text-lg font-black text-brand-dark group-hover:text-brand-orange transition-colors">
                {app.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                {app.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TYPES OF RCC CEMENT POSTS WE OFFER */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            POST VARIATIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Types of RCC Cement Posts We Offer
          </h2>
          <p className="text-gray-600 text-sm">
            We manufacture specialized RCC post designs engineered for straight runs, corners, and heavy tension lines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {postTypes.map((type, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200/90 shadow-sm hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Top Horizontal Light-Red Pill Bar with Centered Red Icon */}
                <div className="w-full bg-[#fde8e8] py-2.5 rounded-full flex items-center justify-center text-brand-orange text-lg shadow-inner">
                  <i className={`fas ${type.icon.split(" ")[0]}`} />
                </div>

                <h3 className="text-lg sm:text-xl font-black text-brand-dark group-hover:text-brand-orange transition-colors">
                  {type.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  {type.desc}
                </p>

                <div className="pt-3">
                  <div className="text-[11px] font-black uppercase text-brand-orange mb-2">Best Suitable For:</div>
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
                  <span>Inquire For {type.title}</span>
                  <i className="fas fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. WHY CHOOSE JFENCING */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#111111] text-white p-8 sm:p-10 rounded-3xl border border-white/10 shadow-xl space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <div className="inline-block bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
              INSTALLATION EXPERTS
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Why Choose JFencing for RCC Cement Posts?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300">
              We ensure precise concrete pit grouting, vertical line alignment, and durable post installation across Tamil Nadu.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {[
              "Prime High-Density Cement Matrix",
              "Internal High-Tensile Steel Rebar Cages",
              "Custom Heights (6ft to 12ft Available)",
              "Deep Concrete Footing Anchoring",
              "Turnkey Installation Services",
              "Compatible with All Wire Mesh Types",
              "Direct Factory Pricing - No Middlemen",
              "Service Across All 38 Districts of TN"
            ].map((item, idx) => (
              <div key={idx} className="bg-white/10 border border-white/15 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold text-gray-200">
                <i className="fas fa-check-circle text-brand-orange text-sm shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            RCC POST FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm">
            Answers regarding RCC post strength, durability, installation, and custom dimensions.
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
                  RCC Cement Pole & Post Services Across Tamil Nadu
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
                  RCC Cement Posts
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
              <i className="fas fa-ruler-vertical text-brand-orange animate-pulse" />
              <span>HIGH-STRENGTH CONCRETE PILLARS</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
              Need Strong RCC Cement Posts in <span className="text-brand-orange">Chennai?</span>
            </h2>

            {/* Subtitle */}
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
              Build an unbreakable fencing foundation with high-strength RCC cement pillars from Jayam Fencing. Contact us today for a free site assessment and quote.
            </p>

            {/* Trust Highlights Row */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-2">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 backdrop-blur-sm">
                <i className="fas fa-shield-halved text-brand-orange" />
                <span>30+ Years Durability Guarantee</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 backdrop-blur-sm">
                <i className="fas fa-cubes text-brand-orange" />
                <span>Internal Steel Rebar Cage</span>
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
