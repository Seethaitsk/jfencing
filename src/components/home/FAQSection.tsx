"use client";

import { useState } from "react";
import Link from "next/link";

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "1. Why choose JFencing as your fencing contractor in Chennai?",
      answer:
        "JFencing is a trusted fencing contractor in Chennai offering quality workmanship, premium fencing materials, experienced installation teams, and timely project completion across Tamil Nadu.",
    },
    {
      question: "2. What types of fencing services does JFencing provide?",
      answer:
        "We provide Chain Link Fencing, Barbed Wire Fencing, Concertina Coil Fencing, PVC Chain Link Fencing, RCC Cement Posts, Rock Stone Fencing, and customized fencing solutions for various property requirements.",
    },
    {
      question: "3. How much does fencing work cost in Chennai?",
      answer:
        "The cost of fencing work depends on the fencing type, material quality, project size, and installation requirements. Contact JFencing for a free site visit and customized quotation.",
      linkText: "Request Free Site Inspection",
      linkUrl: "/contact",
    },
    {
      question: "4. Do you provide fencing services across Tamil Nadu?",
      answer:
        "Yes, JFencing provides professional fencing services across Chennai and throughout Tamil Nadu, including industrial areas, agricultural lands, commercial properties, and private projects.",
    },
    {
      question: "5. Which fencing material is best for long-lasting protection?",
      answer:
        "The ideal fencing material depends on your requirements. Chain link fencing, barbed wire fencing, concertina fencing, and RCC cement posts are widely used for durability, security, and long-term performance.",
    },
    {
      question: "6. Do you offer free site inspection and quotation?",
      answer:
        "Yes, our team provides free site inspections and detailed quotations to help customers choose the right fencing solution based on their budget and project requirements.",
    },
    {
      question: "7. How long does a fencing installation project take?",
      answer:
        "The project duration depends on the site size, fencing type, and installation requirements. However, our experienced team follows a planned and efficient installation process to ensure every project is completed within the committed timeline without compromising quality and workmanship.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-12 sm:mb-16">
        <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4 border border-brand-orange/20">
          Got Questions?
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-dark leading-tight mb-4">
          Frequently Asked <span className="text-brand-orange">Questions</span>
        </h2>
        <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
          Get expert clarity on our fencing contractor services, installation timelines, materials, and service coverage across Chennai and Tamil Nadu.
        </p>
      </div>

      {/* Responsive 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">
        {faqs.map((faq, index) => {
          const isActive = activeIndex === index;
          return (
            <div
              key={index}
              className={`faq-item rounded-2xl border transition-all duration-300 overflow-hidden ${
                isActive
                  ? "bg-brand-light border-brand-orange shadow-md"
                  : "bg-white border-gray-200 hover:border-brand-orange/40"
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="faq-btn w-full p-4 sm:p-6 text-left flex justify-between items-center gap-4 font-extrabold text-sm sm:text-base text-brand-dark focus:outline-none cursor-pointer"
              >
                <span className="leading-snug">{faq.question}</span>
                <span
                  className="faq-icon w-8 h-8 rounded-full bg-white text-brand-orange flex items-center justify-center shrink-0 border border-gray-200 transition-transform duration-300 shadow-sm"
                  style={{ transform: isActive ? "rotate(180deg)" : "rotate(0deg)" }}
                >
                  <i className="fas fa-chevron-down text-xs" />
                </span>
              </button>

              {isActive && (
                <div className="px-4 sm:px-6 pb-5 pt-1 text-gray-600 text-xs sm:text-sm leading-relaxed border-t border-gray-200/50 space-y-3">
                  <p>{faq.answer}</p>
                  {faq.linkUrl && (
                    <div>
                      <Link
                        href={faq.linkUrl}
                        className="inline-flex items-center gap-2 text-xs font-black text-brand-orange hover:underline uppercase tracking-wider"
                      >
                        {faq.linkText} <i className="fas fa-arrow-right text-[10px]" />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* FAQ Bottom Support Prompt */}
      <div className="mt-12 text-center p-6 bg-white rounded-3xl border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-left">
          <h4 className="font-extrabold text-brand-dark text-base">Have More Questions About Your Site?</h4>
          <p className="text-xs text-gray-500">Our fencing specialists are ready to help you measure and plan.</p>
        </div>
        <Link href="/contact" className="btn-pill btn-pill-orange text-xs whitespace-nowrap">
          Get Instant Assistance
          <span className="btn-icon-wrapper">
            <i className="fas fa-phone-volume text-xs" />
          </span>
        </Link>
      </div>
    </section>
  );
}
