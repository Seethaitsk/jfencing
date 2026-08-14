"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { siteConfig } from "@/config/siteConfig";

export default function ServicesPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const servicesList = [
    {
      id: "01",
      category: "01. Residential",
      icon: "fa-house-user",
      title: "Residential Privacy & Estates",
      image: "/images/residential_fence.png",
      description:
        "High-grade UV-stabilized vinyl and composite fences engineered to deliver 100% backyard privacy without warping, peeling, or insect infestation.",
      features: [
        "Board-on-Board Sound Dampening",
        "UV Color-Lock Protection Technology",
        "Wind-Rated Engineered Up to 110 MPH",
      ],
      btnText: "Request Residential Quote",
      link: "/contact",
    },
    {
      id: "02",
      category: "02. Commercial",
      icon: "fa-building-shield",
      title: "High-Security Commercial",
      image: "/images/commercial_fence.png",
      description:
        "Anti-climb weldmesh, razor wire topping, and hot-dip galvanized structural posts designed for logistics hubs, factories, and corporate campuses.",
      features: [
        "ASTM F2781 Anti-Cut Certified",
        "Heavy Gauge Structural Steel Posts",
        "CCTV & Sensor Wire Trays Ready",
      ],
      btnText: "Request Commercial Bid",
      link: "/contact",
    },
    {
      id: "03",
      category: "03. Timber Craft",
      icon: "fa-tree",
      title: "Western Red Cedar Craft",
      image: "/images/wooden_fence.png",
      description:
        "Authentic horizontal slats, picture-frame fencing, and custom cedar privacy panels sealed with marine-grade weatherproof oil for rot immunity.",
      features: [
        "100% Clear Heart Cedar Timber",
        "Stainless Steel Rust-Proof Fasteners",
        "Custom Marine-Grade Staining",
      ],
      btnText: "Request Wood Estimate",
      link: "/contact",
    },
    {
      id: "04",
      category: "04. Smart Access",
      icon: "fa-microchip",
      title: "Automated Smart Gates",
      image: "/images/ss3.png",
      description:
        "Cantilever sliding mechanisms and heavy-duty swing gate actuators integrated with mobile apps, wireless intercoms, and safety sensor loops.",
      features: [
        "24V DC High Torque Actuators",
        "Solar & Battery Emergency Backup",
        "Smartphone & RFID Access Control",
      ],
      btnText: "Get Gate Automation Bid",
      link: "/contact",
    },
    {
      id: "05",
      category: "05. Agriculture",
      icon: "fa-seedling",
      title: "Farm & RCC Post Boundaries",
      image: "/images/ss2.png",
      description:
        "Pre-cast reinforced RCC concrete posts, high-tensile galvanized wire mesh, and barbed wire setups for acres of agricultural crop protection.",
      features: [
        "Pre-Stressed Reinforced RCC Concrete",
        "Wild Animal & Intrusion-Proof Mesh",
        "Turnkey Acreage Trenching & Post Holes",
      ],
      btnText: "Request Acreage Quote",
      link: "/contact",
    },
    {
      id: "06",
      category: "06. Restoration",
      icon: "fa-paint-roller",
      title: "Pressure Staining & Repairs",
      image: "/images/bn1.jpg",
      description:
        "Restore weathered timber back to its vibrant original glow. We provide high-pressure washing, structural post re-alignments, and deep oil treatments.",
      features: [
        "Deep Conditioning Weatherproof Oil Seal",
        "Structural Post Stabilization & Repair",
        "Extends Timber Life by Up to 15 Years",
      ],
      btnText: "Book Fence Restoration",
      link: "/contact",
    },
  ];

  const faqs = [
    {
      question: "Do you pull building permits on our behalf?",
      answer:
        "Yes. We prepare technical layout drawings and handle HOA clearances and city council permits prior to breaking ground.",
    },
    {
      question: "What is your typical turnaround time?",
      answer:
        "Standard residential projects take 2 to 4 working days. Large commercial boundaries are scheduled with phased milestones to maintain property security.",
    },
    {
      question: "Can automatic gate systems connect with our home automation?",
      answer:
        "Yes. Our automated controllers support Apple HomeKit, Google Home, Alexa, Control4, and standalone iOS/Android control apps.",
    },
  ];

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <>
      <SEOJsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
            { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.domain}/services` },
          ],
        }}
      />

      {/* Inner Hero Section */}
      <section className="inner-hero py-12 md:py-16 px-4 md:px-8 text-white relative">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest mb-4">
            <i className="fas fa-hammer text-brand-orange" />
            Engineered Solutions
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase max-w-4xl leading-tight">
            Our Specialized <span className="text-brand-orange">Fencing Services</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            Precision-engineered for security, longevity, and architectural elegance. Explore our complete spectrum of residential, commercial, and automation services.
          </p>
          <div className="mt-6">
            <Breadcrumb items={[{ label: "Services" }]} />
          </div>
        </div>
      </section>

      {/* Services Detailed Grid Section */}
      <section className="py-10 md:py-14 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group flex flex-col relative before:absolute before:top-0 before:left-0 before:right-0 before:h-1.5 before:bg-brand-orange before:scale-x-0 group-hover:before:scale-x-100 before:transition-transform before:duration-500 before:z-20"
            >
              <div className="h-60 overflow-hidden relative cursor-pointer">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-black/30 to-transparent" />

                {/* Floating Category Pill & Icon Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className="bg-brand-orange text-white text-[11px] font-black px-3.5 py-1 rounded-full uppercase tracking-wider shadow-md">
                    {service.category}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center text-sm group-hover:bg-brand-orange group-hover:border-brand-orange transition-colors">
                    <i className={`fas ${service.icon}`} />
                  </span>
                </div>

                {/* Card Header inside image bottom */}
                <div className="absolute bottom-4 left-5 right-5 z-10">
                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-brand-orange transition-colors leading-snug">
                    {service.title}
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Feature Checklist */}
                  <div className="space-y-2 text-xs font-bold text-gray-700">
                    {service.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2.5 p-2 rounded-xl bg-gray-50 group-hover:bg-brand-orange/5 border border-gray-100 transition-colors"
                      >
                        <span className="w-4 h-4 rounded-full bg-brand-orange/15 text-brand-orange flex items-center justify-center text-[9px] shrink-0 font-black">
                          <i className="fas fa-check" />
                        </span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={service.link}
                  className="btn-pill btn-pill-dark w-full text-center flex items-center justify-between text-xs py-3 px-5 group-hover:bg-brand-orange group-hover:border-brand-orange transition-all duration-300 shadow-md"
                >
                  <span>{service.btnText}</span>
                  <span className="btn-icon-wrapper w-6 h-6 bg-white/20 text-white rounded-full flex items-center justify-center text-xs group-hover:translate-x-1 transition-transform">
                    <i className="fas fa-arrow-right" />
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Material Comparison Matrix Table Section */}
      <section className="py-14 bg-brand-dark text-white px-4 md:px-8 border-y border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-block bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4 border border-brand-orange/30">
              Technical Specifications
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 leading-tight">
              Fencing Materials Comparison
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Compare technical specifications to find the exact structure matching your security level, maintenance appetite, and budget.
            </p>
          </div>

          {/* Responsive Table Container */}
          <div className="overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02] shadow-2xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.05] text-brand-orange uppercase text-xs tracking-wider">
                  <th className="py-5 px-6 font-extrabold">Material Type</th>
                  <th className="py-5 px-6 font-extrabold">Lifespan Expectancy</th>
                  <th className="py-5 px-6 font-extrabold">Wind Load Capacity</th>
                  <th className="py-5 px-6 font-extrabold">Maintenance Needed</th>
                  <th className="py-5 px-6 font-extrabold">Security Level</th>
                  <th className="py-5 px-6 font-extrabold">Cost Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-medium text-gray-300">
                <tr className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-6 font-bold text-white flex items-center gap-2">
                    <i className="fas fa-tree text-brand-orange" /> Western Red Cedar
                  </td>
                  <td className="py-4 px-6">25 - 30 Years</td>
                  <td className="py-4 px-6">Up to 90 MPH</td>
                  <td className="py-4 px-6"><span className="text-amber-400">Low (Stain every 3 yrs)</span></td>
                  <td className="py-4 px-6"><span className="text-emerald-400">High Privacy</span></td>
                  <td className="py-4 px-6 font-bold text-white">$$$</td>
                </tr>
                <tr className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-6 font-bold text-white flex items-center gap-2">
                    <i className="fas fa-shield text-brand-orange" /> Hot-Dip Galvanized Steel
                  </td>
                  <td className="py-4 px-6">40+ Years</td>
                  <td className="py-4 px-6">Up to 130 MPH</td>
                  <td className="py-4 px-6"><span className="text-emerald-400">Zero Maintenance</span></td>
                  <td className="py-4 px-6"><span className="text-brand-orange font-bold">Maximum Industrial</span></td>
                  <td className="py-4 px-6 font-bold text-white">$$$$</td>
                </tr>
                <tr className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-6 font-bold text-white flex items-center gap-2">
                    <i className="fas fa-layer-group text-brand-orange" /> UV-Shield Vinyl / Composite
                  </td>
                  <td className="py-4 px-6">30 - 35 Years</td>
                  <td className="py-4 px-6">Up to 105 MPH</td>
                  <td className="py-4 px-6"><span className="text-emerald-400">Zero (Wash with hose)</span></td>
                  <td className="py-4 px-6"><span className="text-emerald-400">Complete Privacy</span></td>
                  <td className="py-4 px-6 font-bold text-white">$$$</td>
                </tr>
                <tr className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-6 font-bold text-white flex items-center gap-2">
                    <i className="fas fa-cubes text-brand-orange" /> Precast RCC Concrete Posts
                  </td>
                  <td className="py-4 px-6">50+ Years</td>
                  <td className="py-4 px-6">Up to 140 MPH</td>
                  <td className="py-4 px-6"><span className="text-emerald-400">Zero Maintenance</span></td>
                  <td className="py-4 px-6"><span className="text-emerald-400">Heavy Boundary</span></td>
                  <td className="py-4 px-6 font-bold text-white">$$</td>
                </tr>
                <tr className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-6 font-bold text-white flex items-center gap-2">
                    <i className="fas fa-link text-brand-orange" /> Heavy Commercial Chain-Link
                  </td>
                  <td className="py-4 px-6">20 - 25 Years</td>
                  <td className="py-4 px-6">Up to 110 MPH</td>
                  <td className="py-4 px-6"><span className="text-emerald-400">Very Low</span></td>
                  <td className="py-4 px-6"><span className="text-amber-400">Standard Perimeter</span></td>
                  <td className="py-4 px-6 font-bold text-white">$</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4-Step Engineering Workflow Section */}
      <section className="py-14 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4 border border-brand-orange/20">
            Installation Roadmap
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark mb-4 leading-tight">
            Our 4-Step Execution Process
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            From on-site laser boundary measurement to clean handover, here is how we build with zero margin for error.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Step 1 */}
          <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-md relative hover:shadow-xl transition-all duration-300 group">
            <span className="text-5xl font-black text-gray-100 group-hover:text-brand-orange/20 transition-colors absolute top-6 right-6">
              01
            </span>
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl mb-6">
              <i className="fas fa-ruler-combined" />
            </div>
            <h3 className="text-xl font-extrabold text-brand-dark mb-2">On-Site Survey</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Laser-verified linear foot measurements, ground slope checks, and utility line location markings.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-md relative hover:shadow-xl transition-all duration-300 group">
            <span className="text-5xl font-black text-gray-100 group-hover:text-brand-orange/20 transition-colors absolute top-6 right-6">
              02
            </span>
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl mb-6">
              <i className="fas fa-drafting-compass" />
            </div>
            <h3 className="text-xl font-extrabold text-brand-dark mb-2">Custom Fabrication</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Precision cutting, timber oil treatment, and steel welding tailored to your exact property blueprints.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-md relative hover:shadow-xl transition-all duration-300 group">
            <span className="text-5xl font-black text-gray-100 group-hover:text-brand-orange/20 transition-colors absolute top-6 right-6">
              03
            </span>
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl mb-6">
              <i className="fas fa-trowel-bricks" />
            </div>
            <h3 className="text-xl font-extrabold text-brand-dark mb-2">Concrete Anchoring</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Deep structural post holes drilled and anchored with high-strength rapid-cure concrete foundations.
            </p>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-md relative hover:shadow-xl transition-all duration-300 group">
            <span className="text-5xl font-black text-gray-100 group-hover:text-brand-orange/20 transition-colors absolute top-6 right-6">
              04
            </span>
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl mb-6">
              <i className="fas fa-certificate" />
            </div>
            <h3 className="text-xl font-extrabold text-brand-dark mb-2">Warranty Handover</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Comprehensive alignment inspection, site clean-up, and direct lifetime structural certificate delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Services FAQ & CTA Banner */}
      <section id="faq" className="py-14 bg-brand-light px-4 md:px-8 border-t border-gray-200 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-brand-dark mb-3">Service FAQs & Clearances</h2>
            <p className="text-gray-500 text-sm">Common questions regarding property line permits and timelines.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isActive = activeFaq === index;
              return (
                <div
                  key={index}
                  className={`faq-item rounded-2xl p-6 transition-all duration-300 shadow-sm border ${
                    isActive ? "bg-white border-brand-orange accordion-active" : "bg-white border-gray-200"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="faq-btn flex justify-between items-center w-full text-left font-extrabold text-brand-dark text-base focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <span
                      className="faq-icon text-brand-orange transition-transform duration-300"
                      style={{ transform: isActive ? "rotate(180deg)" : "rotate(0deg)" }}
                    >
                      <i className="fas fa-chevron-down" />
                    </span>
                  </button>
                  {isActive && (
                    <div className="accordion-content text-sm text-gray-600 leading-relaxed pt-3 border-t border-gray-100 mt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Fast Action Banner */}
          <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-brand-dark text-white text-center flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-black mb-1">Need a Custom Layout Specification?</h3>
              <p className="text-xs sm:text-sm text-gray-400">Speak directly with an on-site master fencing engineer today.</p>
            </div>
            <Link href="/contact" className="btn-pill btn-pill-orange shrink-0">
              Get Free Estimation
              <span className="btn-icon-wrapper">
                <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
