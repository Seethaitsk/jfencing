"use client";

import { useState } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { siteConfig } from "@/config/siteConfig";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    postcode: "",
    fenceType: "",
    linearMetres: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <>
      <SEOJsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
            { "@type": "ListItem", position: 2, name: "Contact", item: `${siteConfig.domain}/contact` },
          ],
        }}
      />

      {/* Inner Hero Section */}
      <section className="inner-hero py-20 md:py-28 px-4 md:px-8 text-white relative">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest mb-4">
            <i className="fas fa-envelope-circle-check text-brand-orange" />
            Rapid Response Support
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase max-w-4xl leading-tight">
            Request Your <span className="text-brand-orange">Free On-Site Estimate</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            Connect with our senior fencing engineers for transparent pricing, blueprint consultations, and guaranteed lifetime warranties.
          </p>
          <div className="mt-6">
            <Breadcrumb items={[{ label: "Contact & Quote" }]} />
          </div>
        </div>
      </section>

      {/* Main Contact & Estimation Builder */}
      <section className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* 4 Quick Direct Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <a
            href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
            className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl mb-4 group-hover:bg-brand-orange group-hover:text-white transition-colors">
              <i className="fas fa-phone-volume" />
            </div>
            <span className="text-xs uppercase font-extrabold text-gray-400 tracking-wider block mb-1">
              Direct Call
            </span>
            <h3 className="text-lg font-black text-brand-dark">{siteConfig.phone}</h3>
            <p className="text-xs text-gray-500 mt-2">Mon - Sat: 8am - 6pm</p>
          </a>

          <a
            href={`https://api.whatsapp.com/send?phone=264813278786&text=Hi%20I%20required%20more%20details`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-xl hover:border-emerald-500/40 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <i className="fab fa-whatsapp" />
            </div>
            <span className="text-xs uppercase font-extrabold text-emerald-600 tracking-wider block mb-1">
              Fast WhatsApp
            </span>
            <h3 className="text-lg font-black text-brand-dark">Instant Quote</h3>
            <p className="text-xs text-gray-500 mt-2">Average response: 15 mins</p>
          </a>

          <a
            href={`mailto:${siteConfig.email}`}
            className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-orange/40 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl mb-4 group-hover:bg-brand-orange group-hover:text-white transition-colors">
              <i className="fas fa-envelope-open-text" />
            </div>
            <span className="text-xs uppercase font-extrabold text-gray-400 tracking-wider block mb-1">
              Email Inquiries
            </span>
            <h3 className="text-lg font-black text-brand-dark">{siteConfig.email}</h3>
            <p className="text-xs text-gray-500 mt-2">Guaranteed 24-hr reply</p>
          </a>

          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xl mb-4">
              <i className="fas fa-building" />
            </div>
            <span className="text-xs uppercase font-extrabold text-gray-400 tracking-wider block mb-1">
              Operational Depot
            </span>
            <h3 className="text-base font-black text-brand-dark">Apex Industrial Park</h3>
            <p className="text-xs text-gray-500 mt-2">Surrey & Greater London</p>
          </div>
        </div>

        {/* 2-Column Section: Interactive Form (7 cols) + Depot & Hours (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form Column (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-gray-200 shadow-xl">
            <div className="mb-8">
              <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider mb-2 border border-brand-orange/20">
                Online Estimator
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-brand-dark">Perimeter Quote & Blueprint Form</h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Fill in your specifications below for a precise estimate breakdown.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xl mx-auto mb-3">
                  <i className="fas fa-check" />
                </div>
                <h4 className="text-lg font-black text-emerald-900 mb-1">Thank You!</h4>
                <p className="text-xs text-emerald-700">
                  Your perimeter estimate request has been dispatched to our engineering desk. A specialist will call you within 2 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Marcus Vance"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="marcus@example.com"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+44 7868 123456"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-1.5">
                      Property Postcode
                    </label>
                    <input
                      type="text"
                      value={formData.postcode}
                      onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
                      placeholder="e.g. GU1 4RB"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-1.5">
                      Fencing Category *
                    </label>
                    <select
                      required
                      value={formData.fenceType}
                      onChange={(e) => setFormData({ ...formData, fenceType: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange font-medium"
                    >
                      <option value="">Select Category...</option>
                      <option value="residential">Residential Vinyl & Composite Privacy</option>
                      <option value="commercial">Commercial Anti-Climb Steel & Wiremesh</option>
                      <option value="timber">Custom Western Red Cedar Timber</option>
                      <option value="gates">Smart Motorized & Cantilever Gates</option>
                      <option value="agriculture">Agricultural RCC Concrete Post Boundaries</option>
                      <option value="restoration">Pressure Staining & Post Structural Repair</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-1.5">
                      Estimated Linear Metres
                    </label>
                    <input
                      type="number"
                      value={formData.linearMetres}
                      onChange={(e) => setFormData({ ...formData, linearMetres: e.target.value })}
                      placeholder="e.g. 150"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-1.5">
                    Project Scope & Ground Conditions
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your property slope, tree root obstacles, or gate automation preferences..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                  />
                </div>

                <button type="submit" className="btn-pill btn-pill-orange w-full justify-center text-sm py-3.5">
                  Submit Estimation Request
                  <span className="btn-icon-wrapper">
                    <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
                  </span>
                </button>
                <p className="text-[11px] text-gray-400 text-center">
                  We respect your privacy. No spam, ever. Rapid response guaranteed.
                </p>
              </form>
            )}
          </div>

          {/* Depot & Coverage Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Working Hours Card */}
            <div className="bg-brand-dark text-white rounded-3xl p-8 border border-white/10 shadow-xl">
              <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                <i className="far fa-clock text-brand-orange" /> Operational Schedule
              </h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-gray-400">Monday – Friday:</span>
                  <span className="font-bold text-white">07:00 AM – 18:30 PM</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-gray-400">Saturday:</span>
                  <span className="font-bold text-white">08:00 AM – 16:00 PM</span>
                </div>
                <div className="flex justify-between py-2 text-brand-orange font-bold">
                  <span>Sunday & Holidays:</span>
                  <span>Emergency Call-Outs</span>
                </div>
              </div>
            </div>

            {/* Coverage Area Card */}
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-md">
              <h3 className="text-lg font-black text-brand-dark mb-3 flex items-center gap-2">
                <i className="fas fa-map-location-dot text-brand-orange" /> Coverage Territories
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                Our fabrication vehicles and laser-equipped crews operate throughout:
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs font-bold text-gray-700">
                <div className="flex items-center gap-1.5">
                  <i className="fas fa-check text-brand-orange text-[10px]" /> Greater London
                </div>
                <div className="flex items-center gap-1.5">
                  <i className="fas fa-check text-brand-orange text-[10px]" /> Surrey
                </div>
                <div className="flex items-center gap-1.5">
                  <i className="fas fa-check text-brand-orange text-[10px]" /> Berkshire
                </div>
                <div className="flex items-center gap-1.5">
                  <i className="fas fa-check text-brand-orange text-[10px]" /> Kent
                </div>
                <div className="flex items-center gap-1.5">
                  <i className="fas fa-check text-brand-orange text-[10px]" /> Essex
                </div>
                <div className="flex items-center gap-1.5">
                  <i className="fas fa-check text-brand-orange text-[10px]" /> Hampshire
                </div>
              </div>
            </div>

            {/* WhatsApp Quick Chat CTA */}
            <div className="bg-gradient-to-r from-brand-orange to-red-600 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between gap-4">
              <div>
                <h4 className="font-black text-lg">Need Immediate On-Site Assessment?</h4>
                <p className="text-xs text-white/80 mt-1">Send photos directly via WhatsApp.</p>
              </div>
              <a
                href="https://api.whatsapp.com/send?phone=264813278786&text=Hi%20I%20required%20more%20details"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-white text-brand-orange flex items-center justify-center text-xl shrink-0 shadow-lg hover:scale-105 transition-transform"
              >
                <i className="fab fa-whatsapp" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
