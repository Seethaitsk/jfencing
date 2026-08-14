"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const servicesOffer = [
    {
      title: "Chain Link Fencing",
      icon: "fa-border-all",
      desc: "Durable and cost-effective Chain Link Fencing solutions for residential, industrial, commercial, and agricultural properties. Provides excellent visibility, strong boundary protection, and long-lasting performance.",
    },
    {
      title: "Barbed Wire Fencing",
      icon: "fa-shield-halved",
      desc: "High-quality Barbed Wire Fencing designed to secure agricultural lands, farmhouses, open plots, and industrial properties. Prevents unauthorized entry with reliable boundary protection.",
    },
    {
      title: "Concertina Coil Fencing",
      icon: "fa-circle-nodes",
      desc: "Advanced Concertina Coil Fencing systems using razor wire coils for maximum security in factories, warehouses, industrial sites, restricted areas, and high-security properties.",
    },
    {
      title: "PVC Chain Link Fencing",
      icon: "fa-layer-group",
      desc: "PVC Chain Link Fencing offers superior corrosion resistance, attractive appearance, and weather resistance, making it ideal for coastal and high-moisture environments.",
    },
    {
      title: "RCC Cement Posts",
      icon: "fa-cubes",
      desc: "Strong and durable RCC Cement Posts provide rigid foundation support for all types of fencing installations, ensuring structural stability for decades.",
    },
    {
      title: "Rock Stone Fencing",
      icon: "fa-mountain-city",
      desc: "Rock Stone Fencing combines natural strength and durability to create secure property boundaries, ideal for farm plots, rural land, and heavy boundary demarcation.",
    },
  ];

  const whyChoosePoints = [
    "15+ years of trusted fencing installation experience across Tamil Nadu.",
    "High-grade, corrosion-resistant fencing materials for maximum longevity.",
    "Skilled installation team using modern alignment and post-anchoring equipment.",
    "Fast project turnaround with strict adherence to security specifications.",
    "Tailored fencing designs customized for budget, terrain, and property type.",
    "Comprehensive coverage serving Chennai and all 38 districts of Tamil Nadu.",
  ];

  const aboutFaqs = [
    {
      q: "1. Why should I choose JFencing over other contractors in Chennai?",
      a: "JFencing brings 15+ years of specialized experience, high-quality materials, deep post-foundation anchoring, and transparent pricing. We have completed over 1,500+ successful projects across Tamil Nadu.",
    },
    {
      q: "2. How long does a typical fencing installation take?",
      a: "Project duration depends on boundary perimeter length and site terrain. Standard plot fencing (e.g., 500-1000 ft) is typically completed within 2 to 4 days using our specialized installation team.",
    },
    {
      q: "3. Can JFencing customize fencing based on my property type?",
      a: "Yes! We assess your property location, budget, and protection needs to recommend the ideal combination of fencing materials—whether for agriculture, industrial sites, or private open plots.",
    },
    {
      q: "4. What materials do you use for anti-rust protection?",
      a: "We utilize hot-dip galvanized steel wires, PVC-coated mesh, and high-strength RCC posts to ensure high resistance against moisture, weather elements, and corrosion.",
    },
    {
      q: "5. Do you provide site inspection and cost estimates?",
      a: "Absolutely. We offer free initial consultations and detailed site assessments to provide accurate, transparent project quotations with zero hidden fees.",
    },
    {
      q: "6. Which areas in Tamil Nadu do you cover?",
      a: "We provide professional fencing installation services across Chennai, Kanchipuram, Thiruvallur, Chengalpattu, Coimbatore, Madurai, Salem, Trichy, and all 38 districts of Tamil Nadu.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#fafaf7] text-brand-dark">
      
      {/* 1. HERO SECTION */}
      <section className="bg-[#111111] text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-5 relative z-10">
          <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
            <i className="fas fa-shield-halved text-brand-orange" />
            15+ Years of Industry Experience
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white">
            About <span className="text-brand-orange">JayamFencing</span>
          </h1>
          <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mx-auto font-medium">
            Trusted Fencing Contractors in Chennai & Tamil Nadu delivering durable, high-security, and budget-friendly boundary solutions.
          </p>
          <div className="pt-2">
            <Breadcrumb items={[{ label: "About Us" }]} />
          </div>
        </div>
      </section>

      {/* 2. COMPANY STORY SECTION */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Premium Image Card */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden shadow-xl bg-brand-dark relative h-[440px] sm:h-[500px] border border-gray-200 group">
              <Image
                src="/images/about/ab.png"
                alt="JFencing Experienced Fencing Contractor"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -right-4 sm:bottom-6 sm:-right-6 bg-brand-orange text-white p-6 rounded-2xl shadow-xl max-w-[210px] border border-white/20">
              <div className="text-4xl font-black mb-1 leading-none">15+</div>
              <p className="text-xs font-bold uppercase tracking-wider opacity-95">
                Years of Industry Experience
              </p>
            </div>

            {/* Top-Left Pill Badge */}
            <div className="absolute top-6 left-6 bg-brand-dark/90 backdrop-blur-md border border-white/15 text-white py-2 px-4 rounded-full text-xs font-bold flex items-center gap-2 shadow-md">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-orange shrink-0 animate-pulse" />
              <span>Certified Quality Work</span>
            </div>
          </div>

          {/* Right Column: Copy & Details */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-block bg-[#fde8e8] text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-3 border border-brand-orange/20">
                TRUSTED FENCING CONTRACTORS IN CHENNAI & TAMIL NADU
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-brand-dark leading-tight tracking-tight">
                About JayamFencing
              </h2>
            </div>

            <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
              <p className="font-semibold text-gray-900">
                JFencing is a leading fencing contractor providing reliable and durable fencing solutions across Chennai and Tamil Nadu. With <span className="text-brand-orange font-bold">15+ years of industry experience</span>, we specialize in delivering high-quality fencing work for various property protection and boundary requirements.
              </p>
              <p>
                Our expertise includes Chain Link Fencing, Barbed Wire Fencing, Concertina Coil Fencing, PVC Chain Link Fencing, RCC Cement Posts, and Rock Stone Fencing. Every project is executed using quality fencing materials, skilled workmanship, and modern installation methods to ensure long-lasting performance.
              </p>
              <p>
                At JFencing, we believe that every property deserves strong security and dependable boundary protection. Our experienced team carefully understands customer requirements and delivers customized fencing solutions that meet both functional and budget needs.
              </p>
              <p>
                Over the years, we have successfully completed numerous fencing projects throughout Tamil Nadu, earning the trust of our clients through quality work, timely completion, and professional service.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3.5 shadow-md">
                <span>Get Free Project Estimate</span>
                <span className="btn-icon-wrapper">
                  <i className="fas fa-arrow-right text-xs" />
                </span>
              </Link>
              <a
                href="tel:+91264813278786"
                className="btn-pill bg-brand-dark text-white hover:bg-black text-xs sm:text-sm px-6 py-3.5 shadow-md"
              >
                <i className="fas fa-phone-volume text-brand-orange mr-2" />
                <span>Call Fencing Specialist</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DEDICATED WHY CHOOSE SECTION */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-8">
          
          <div className="flex items-center gap-3">
            <span className="w-3.5 h-3.5 rounded-full bg-brand-orange shrink-0 shadow-md shadow-brand-orange/40" />
            <h2 className="text-2xl sm:text-3xl font-black text-brand-dark tracking-tight">
              Why Choose JFencing?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {whyChoosePoints.map((point, idx) => (
              <div
                key={idx}
                className="bg-[#fafaf7] p-4 sm:p-5 rounded-2xl border border-gray-200/80 flex items-center gap-4 hover:border-brand-orange/50 hover:bg-white transition-all duration-300 group"
              >
                <div className="w-7 h-7 rounded-full bg-brand-orange text-white flex items-center justify-center shrink-0 shadow-sm">
                  <i className="fas fa-check text-xs" />
                </div>
                <span className="text-sm sm:text-base font-bold text-gray-900 group-hover:text-brand-dark transition-colors leading-snug">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MISSION & VISION CARDS */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-7 sm:p-9 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/50 transition-all duration-300 group">
            <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-2xl mb-5 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
              <i className="fas fa-bullseye" />
            </div>
            <h3 className="text-xl font-black text-brand-dark mb-3">Our Mission</h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
              To provide secure, durable, and cost-effective fencing solutions that protect valuable properties and deliver long-term peace of mind to our clients across Chennai and Tamil Nadu.
            </p>
          </div>

          <div className="bg-white p-7 sm:p-9 rounded-3xl border border-gray-200 shadow-sm hover:border-brand-orange/50 transition-all duration-300 group">
            <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-2xl mb-5 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
              <i className="fas fa-eye" />
            </div>
            <h3 className="text-xl font-black text-brand-dark mb-3">Our Vision</h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
              To be the standard of excellence in fencing contracting across Tamil Nadu through innovative materials, uncompromising quality, and total client satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* 5. WHAT WE OFFER (HORIZONTAL PILL BAR ICON DESIGN FROM SCREENSHOT) */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="space-y-12">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
              WHAT WE OFFER
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
              Professional Fencing Services Across Chennai & Tamil Nadu
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              We deliver complete boundary solutions engineered with premium materials, skilled craftsmanship, and long-term durability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {servicesOffer.map((srv, idx) => (
              <div
                key={idx}
                className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200/90 shadow-sm hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  
                  {/* Top Horizontal Light-Red Pill Bar with Centered Red Icon */}
                  <div className="w-full bg-[#fde8e8] py-2.5 rounded-full flex items-center justify-center text-brand-orange text-lg shadow-inner">
                    <i className={`fas ${srv.icon}`} />
                  </div>

                  <h3 className="text-lg sm:text-xl font-black text-brand-dark group-hover:text-brand-orange transition-colors">
                    {srv.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                    {srv.desc}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-xs font-extrabold text-brand-orange group-hover:text-brand-dark transition-colors"
                  >
                    <span>Get Estimate For {srv.title}</span>
                    <i className="fas fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLIENT CLARITY (FAQS) */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            CLIENT CLARITY
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Property Owners Choose JFencing
          </h2>
          <p className="text-gray-600 text-sm">
            Answers to common questions about our fencing execution, customization options, and quality standards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {aboutFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen ? "bg-white border-brand-orange shadow-md" : "bg-white border-gray-200"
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
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                      isOpen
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

      {/* 7. STATS RIBBON CONTAINER */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#111111] text-white py-12 px-6 sm:px-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center relative z-10">
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/5">
              <div className="text-3xl sm:text-5xl font-black text-brand-orange mb-1">15+</div>
              <div className="text-[11px] uppercase tracking-widest font-extrabold text-gray-300">Years Experience</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/5">
              <div className="text-3xl sm:text-5xl font-black text-white mb-1">1500+</div>
              <div className="text-[11px] uppercase tracking-widest font-extrabold text-gray-300">Completed Projects</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/5">
              <div className="text-3xl sm:text-5xl font-black text-brand-orange mb-1">38</div>
              <div className="text-[11px] uppercase tracking-widest font-extrabold text-gray-300">Tamil Nadu Districts</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/5">
              <div className="text-3xl sm:text-5xl font-black text-white mb-1">100%</div>
              <div className="text-[11px] uppercase tracking-widest font-extrabold text-gray-300">Durable Installation</div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
