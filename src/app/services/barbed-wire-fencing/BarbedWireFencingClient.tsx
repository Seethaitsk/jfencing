"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import { siteConfig } from "@/config/siteConfig";

export default function BarbedWireFencingClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const whyChoosePoints = [
    {
      title: "Experienced Fencing Contractors",
      desc: "Our team has extensive experience in handling barbed wire fencing projects for farms, factories, layouts, warehouses, commercial properties, and open lands across Tamil Nadu.",
      icon: "fa-user-shield",
    },
    {
      title: "Premium Quality Materials",
      desc: "We use high-quality galvanized barbed wire, RCC cement posts, stone posts, and durable support structures to ensure long-lasting performance and maximum security.",
      icon: "fa-award",
    },
    {
      title: "Customized Fencing Solutions",
      desc: "Every property has unique security requirements. We provide customized fencing designs and installation solutions based on land size, terrain conditions, and budget.",
      icon: "fa-sliders",
    },
    {
      title: "Professional Installation Team",
      desc: "Our skilled technicians follow proper installation methods, accurate post alignment, and secure wire tensioning techniques to ensure strong fencing systems.",
      icon: "fa-screwdriver-wrench",
    },
    {
      title: "Affordable Pricing",
      desc: "We offer cost-effective fencing solutions without compromising on material quality or workmanship, ensuring excellent value for your investment.",
      icon: "fa-tags",
    },
    {
      title: "On-Time Project Completion",
      desc: "We understand the importance of project timelines and work efficiently to complete every fencing installation on schedule.",
      icon: "fa-clock",
    },
    {
      title: "Service Across Tamil Nadu",
      desc: "From Chennai to Coimbatore, Madurai, Salem, Trichy, Erode, Vellore, and other districts, our team undertakes fencing projects across Tamil Nadu.",
      icon: "fa-map-location-dot",
    },
    {
      title: "Customer Satisfaction First",
      desc: "Customer satisfaction is our highest priority. We focus on delivering quality workmanship, transparent communication, and dependable service from start to finish.",
      icon: "fa-face-smile",
    },
    {
      title: "Free Site Inspection",
      desc: "Our experts provide free site visits and consultations to understand your requirements, assess the property, and recommend the most suitable barbed wire solution.",
      icon: "fa-clipboard-check",
    },
    {
      title: "Long-Lasting Security",
      desc: "Our fencing systems are designed to provide reliable boundary protection, prevent unauthorized access, and withstand harsh environmental conditions for years.",
      icon: "fa-lock",
    },
  ];

  const fencingWorksCategories = [
    {
      title: "Agricultural Land Fencing",
      icon: "fa-wheat-awn",
      image: "/images/services/ss2.png",
      desc: "Protect crops, prevent animal intrusion, and establish clear boundary lines for farm holdings.",
      items: [
        "Coconut farms",
        "Banana plantations",
        "Paddy fields",
        "Mango orchards",
        "Poultry farms",
        "Dairy farms",
        "Agricultural cultivation lands",
      ],
    },
    {
      title: "Industrial Fencing Projects",
      icon: "fa-industry",
      image: "/images/services/ss3.png",
      desc: "Strong perimeter protection engineered for valuable industrial assets and factory campuses.",
      items: [
        "Manufacturing facilities",
        "Factory compounds",
        "Industrial estates",
        "Warehouses",
        "Logistics parks",
        "Storage yards",
      ],
    },
    {
      title: "Commercial Property Fencing",
      icon: "fa-building",
      image: "/images/services/commercial_fence.png",
      desc: "Reliable fencing works designed for vacant commercial plots, campuses, and institutional boundaries.",
      items: [
        "Commercial layouts",
        "Business parks",
        "Vacant commercial lands",
        "Institutional properties",
        "Office campuses",
      ],
    },
    {
      title: "Residential & Layout Fencing",
      icon: "fa-house-lock",
      image: "/images/services/ss1.png",
      desc: "Tailored fencing solutions ensuring plot security, perimeter demarcation, and anti-encroachment safety.",
      items: [
        "Residential plots",
        "Farmhouses",
        "Layout developments",
        "Villa projects",
        "Gated community boundaries",
      ],
    },
  ];

  const fencingTypes = [
    {
      title: "Standard Barbed Wire Fencing",
      icon: "fa-border-all",
      desc: "Traditional fencing system that uses horizontal barbed wires fixed to RCC or stone posts. An economical and reliable solution for property boundaries.",
      bestFor: [
        "Agricultural lands",
        "Open plots",
        "Farm boundaries",
        "Property demarcation",
        "Budget-friendly fencing projects",
      ],
    },
    {
      title: "U Model Barbed Wire Fencing",
      icon: "fa-shield-cat",
      desc: "Features vertical U-shaped wire support between posts. The U-shaped wire arrangement significantly increases strength, durability, and intrusion protection.",
      bestFor: [
        "Agricultural properties",
        "Farmhouses",
        "Industrial areas",
        "Layout developments",
        "Commercial properties",
      ],
    },
    {
      title: "Square Fence Barbed Wire Fencing",
      icon: "fa-vector-square",
      desc: "Box-style square wire arrangement providing high-tensile support and rigid perimeter resistance against physical heavy-impact trespassing.",
      bestFor: [
        "Industrial properties",
        "Factory premises",
        "Warehouse boundaries",
        "Commercial lands",
        "High-security areas",
      ],
    },
    {
      title: "X Model Barbed Wire Fencing",
      icon: "fa-xmark",
      desc: "Uses diagonal cross-pattern wire support between posts, creating an X-shaped reinforced structure that resists wire sagging and climbing.",
      bestFor: [
        "Large land boundaries",
        "Industrial sites",
        "Open lands",
        "Agricultural properties",
        "Security fencing projects",
      ],
    },
    {
      title: "Box Model Barbed Wire Fencing",
      icon: "fa-cube",
      desc: "Provides maximum protection through a multi-dimensional box-shaped wire matrix, offering the highest level of physical security for critical assets.",
      bestFor: [
        "Industrial facilities",
        "Warehouses",
        "Commercial projects",
        "Restricted areas",
        "High-security fencing applications",
      ],
    },
  ];

  const faqs = [
    {
      q: "Which barbed wire fencing model is best?",
      a: "The best model depends on your property's security requirements. Standard fencing is economical, while U Model, X Model, Square Fence, and Box Model fencing provide higher strength, tensioning, and security.",
    },
    {
      q: "How long does barbed wire fencing last?",
      a: "When installed using quality hot-dip galvanized wire and heavy concrete support posts, barbed wire fencing lasts 20 to 25+ years with minimal maintenance.",
    },
    {
      q: "Is barbed wire fencing suitable for agricultural land?",
      a: "Yes. Barbed wire fencing is one of the most widely used fencing solutions for agricultural lands because it is affordable, durable, animal-deterrent, and highly effective across large acreages.",
    },
    {
      q: "Can I combine chain link fencing with barbed wire fencing?",
      a: "Yes. Many customers combine chain link fencing mesh with top-strand barbed wire to achieve both enhanced privacy security and anti-climb deterrence.",
    },
    {
      q: "Do you provide fencing materials and installation?",
      a: "Yes. JFencing provides complete turnkey solutions including material supply, site measurement, post casting, line alignment, and professional installation.",
    },
    {
      q: "Do you provide free site inspections?",
      a: "Yes. Our team provides free site visits and customized transparent quotations based on your project perimeter length and site terrain.",
    },
    {
      q: "Which post is better for barbed wire fencing?",
      a: "RCC Cement Posts and Stone Posts are recommended because they provide superior structural support, ground stability, and zero rust or termite rot.",
    },
    {
      q: "Do you undertake large-scale fencing projects?",
      a: "Yes. We undertake fencing projects of all sizes including agricultural farms, industrial facilities, warehouses, layouts, and commercial developments throughout Tamil Nadu.",
    },
  ];

  const tnDistricts = [
    "Chennai", "Coimbatore", "Madurai", "Salem", "Tiruchirappalli (Trichy)",
    "Tiruppur", "Erode", "Vellore", "Tirunelveli", "Thoothukudi",
    "Dindigul", "Thanjavur", "Kanchipuram", "Chengalpattu", "Tiruvallur",
    "Cuddalore", "Villupuram", "Kallakurichi", "Krishnagiri", "Dharmapuri",
    "Namakkal", "Karur", "Sivaganga", "Ramanathapuram", "Virudhunagar",
    "Theni", "Tenkasi", "Tiruvarur", "Nagapattinam", "Ariyalur",
    "Perambalur", "Mayiladuthurai", "Nilgiris (Ooty)", "Kanniyakumari", "Ranipet",
    "Tirupathur", "Pudukkottai"
  ];

  const searchKeywords = [
    "Price Barbed Wire Fencing", "Barbed Wire Fencing Nearby", "New Barbed Wire Fencing",
    "GI Barbed Wire Fencing", "Barbed Wire Fencing Cost Per Meter", "Barbed Wire Fencing Price",
    "Types Of Barbed Wire Fencing", "U Model Barbed Wire Fencing", "Square Fence Barbed Wire Fencing",
    "X Model Barbed Wire Fencing", "Box Model Barbed Wire Fencing", "Barbed Wire Fencing Contractors in Chennai",
    "Agricultural Barbed Wire Fencing", "Industrial Barbed Wire Fencing", "Barbed Wire Fencing Installation"
  ];

  return (
    <main className="min-h-screen bg-[#fafaf7] text-brand-dark">
      
      {/* 1. HERO BANNER WITH HIGHLIGHTED TOP IMAGE & COMPACT SPACING */}
      <section className="bg-[#111111] text-white py-10 sm:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
                <i className="fas fa-shield-halved text-brand-orange" />
                Barbed Wire Fencing Contractors in Chennai
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                Barbed Wire Fencing in <span className="text-brand-orange">Chennai & Tamil Nadu</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                Protect Your Property with Trusted Barbed Wire Fencing Contractors Across Tamil Nadu. High-security U Fence, Square Fence & Standard Barbed Wire Installations.
              </p>

              <div className="pt-1">
                <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Barbed Wire Fencing" }]} />
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3 shadow-lg">
                  <span>Get Free Site Inspection</span>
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
                  src="/images/services/ss2.png"
                  alt="Barbed Wire Fencing Contractors in Chennai"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    High Deterrent Wire
                  </span>
                  <span className="text-xs font-extrabold text-brand-orange bg-white px-3 py-1.5 rounded-lg shadow-md">
                    Class 3 Galvanized
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-brand-orange text-white px-4 py-3 rounded-2xl shadow-xl border border-white/20 flex items-center gap-3">
                <i className="fas fa-shield-cat text-2xl text-white" />
                <div>
                  <div className="text-sm font-black leading-none">U & Square Model</div>
                  <div className="text-[10px] font-bold uppercase opacity-90">High Intrusion Protection</div>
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
            LEADING FENCING CONTRACTORS IN CHENNAI
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark leading-tight tracking-tight">
            Reliable Land & Property Boundary Security Across Tamil Nadu
          </h2>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              In today's rapidly developing environment, securing land and property has become more important than ever before. Whether it is agricultural land, industrial premises, commercial properties, warehouses, residential layouts, farmhouses, or vacant plots, property owners face various challenges including unauthorized access, land encroachment, livestock intrusion, theft, and boundary disputes. Installing a strong and reliable fencing system is one of the most effective ways to safeguard valuable assets and establish clear property boundaries. This is why many property owners choose experienced <strong className="text-gray-900">Barbed Wire Fencing Contractors in Chennai</strong> to secure their investments.
            </p>
            <p>
              Chennai and the surrounding regions continue to witness significant growth in infrastructure development, industrial expansion, real estate projects, and agricultural investments. As property values continue to increase, landowners are actively seeking dependable fencing solutions that provide security, durability, and long-term protection. Among the various fencing options available, barbed wire fencing remains one of the most practical and cost-effective choices for protecting large and small properties alike. As trusted Barbed Wire Fencing Contractors in Chennai, <strong className="text-brand-orange">JFencing</strong> delivers customized fencing solutions that meet the evolving security needs of modern property owners.
            </p>
            <p>
              Jayam Fencing provides professional Barbed Wire Fencing in Chennai using high-quality materials and expert installation methods. Our fencing solutions are designed to secure properties, prevent unauthorized access, and provide long-lasting boundary protection across Chennai and all districts of Tamil Nadu.
            </p>
          </div>
        </div>
      </section>

      {/* 3. ABOUT BARBED WIRE FENCING */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-3.5 h-3.5 rounded-full bg-brand-orange shrink-0 shadow-md shadow-brand-orange/40" />
            <h2 className="text-2xl sm:text-3xl font-black text-brand-dark tracking-tight">
              About Barbed Wire Fencing
            </h2>
          </div>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
            <p>
              Barbed wire fencing is one of the most cost-effective and reliable fencing methods for protecting property boundaries. It is widely used to secure agricultural lands, industrial sites, open plots, commercial spaces, layouts, farmhouses, and other properties that require strong and durable perimeter protection. Leading Barbed Wire Fencing Contractors in Chennai recommend this fencing solution because it provides excellent security while remaining affordable for large-scale applications.
            </p>
            <p>
              The sharp-edged wire design acts as a powerful deterrent against trespassing and unauthorized entry while providing a visible property boundary. Barbed wire fencing is highly preferred because it is economical, durable, easy to maintain, and suitable for large land areas. Property owners often consult experienced Barbed Wire Fencing Contractors in Chennai to determine the most suitable fencing design based on their security requirements.
            </p>
            <p>
              Our barbed wire fencing systems are built using premium fencing materials and installed by experienced professionals to ensure maximum durability, safety, and performance. With proper installation and quality materials, barbed wire fencing offers long-term protection with minimal maintenance requirements. As established Barbed Wire Fencing Contractors in Chennai, we ensure every project is completed with precision and attention to detail.
            </p>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE JFENCING (10 FEATURE CARDS GRID) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            OUR ADVANTAGES
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Why Choose JFencing for Barbed Wire Fencing?
          </h2>
          <p className="text-gray-600 text-sm">
            JFencing delivers durable, cost-effective, and professionally installed barbed wire fencing solutions for agricultural, industrial, commercial, and residential properties.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChoosePoints.map((point, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200/90 shadow-sm hover:border-brand-orange/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#fde8e8] text-brand-orange flex items-center justify-center text-xl group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                  <i className={`fas ${point.icon}`} />
                </div>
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

      {/* 5. OUR BARBED WIRE FENCING WORKS (4 CATEGORIES) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            PORTFOLIO HIGHLIGHTS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Our Barbed Wire Fencing Works
          </h2>
          <p className="text-gray-600 text-sm">
            Over the years, JFencing has successfully completed barbed wire fencing projects across Chennai and Tamil Nadu across four major property sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {fencingWorksCategories.map((cat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-gray-200/90 shadow-sm overflow-hidden flex flex-col justify-between hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative h-52 w-full overflow-hidden bg-brand-dark">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center text-lg shadow-md">
                    <i className={`fas ${cat.icon}`} />
                  </div>
                  <h3 className="text-xl font-black text-white">{cat.title}</h3>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                  {cat.desc}
                </p>

                <div className="border-t border-gray-100 pt-4">
                  <div className="text-xs font-black uppercase text-brand-orange mb-2">Scope of Work & Sectors:</div>
                  <div className="grid grid-cols-2 gap-2">
                    {cat.items.map((item, subIdx) => (
                      <div key={subIdx} className="flex items-center gap-2 text-xs font-bold text-gray-800">
                        <i className="fas fa-check-circle text-brand-orange text-[11px]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TYPES OF BARBED WIRE FENCING WE OFFER */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            FENCING MODELS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Types of Barbed Wire Fencing We Offer
          </h2>
          <p className="text-gray-600 text-sm">
            We provide different types of Barbed Wire Fencing in Chennai based on your property's security requirements, budget, and application.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {fencingTypes.map((type, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200/90 shadow-sm hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                
                {/* Top Horizontal Light-Red Pill Bar with Centered Red Icon */}
                <div className="w-full bg-[#fde8e8] py-2.5 rounded-full flex items-center justify-center text-brand-orange text-lg shadow-inner">
                  <i className={`fas ${type.icon}`} />
                </div>

                <h3 className="text-lg sm:text-xl font-black text-brand-dark group-hover:text-brand-orange transition-colors">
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
                  <span>Get Estimate For {type.title}</span>
                  <i className="fas fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            BARBED WIRE FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm">
            Got questions about barbed wire installation, models, or material lifespan? Find clear answers below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">
          {faqs.map((faq, idx) => {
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

      {/* 8. BARBED WIRE FENCING SERVICES ALL OVER TAMIL NADU (38 DISTRICTS) */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            STATEWIDE COVERAGE
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark">
            Barbed Wire Fencing Services All Over Tamil Nadu
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            JFencing provides professional Barbed Wire Fencing services across all districts of Tamil Nadu, delivering strong, durable, and cost-effective fencing solutions.
          </p>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-md shadow-gray-100/80 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                <i className="fas fa-map-location-dot text-sm" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-brand-dark">
                  Barbed Wire Fencing Services Across Tamil Nadu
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
                  Barbed Wire Fencing
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SEARCH KEYWORDS & SEO TAGS */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-md shadow-gray-100/80 space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-500 border-b border-gray-100 pb-3">
            <i className="fas fa-magnifying-glass text-brand-orange text-xs" />
            <span>Related Search Terms & Specifications</span>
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
              <i className="fas fa-shield-cat text-brand-orange animate-pulse" />
              <span>GET SECURE BOUNDARIES TODAY</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
              Looking for Professional Barbed Wire Fencing in <span className="text-brand-orange">Chennai?</span>
            </h2>

            {/* Subtitle */}
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
              Protect your property with durable and affordable fencing solutions from JFencing. Contact our experienced fencing contractors today for a free site inspection and customized quotation.
            </p>

            {/* Trust Highlights Row */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-2">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 backdrop-blur-sm">
                <i className="fas fa-shield-halved text-brand-orange" />
                <span>Heavy Duty GI Barbed Wire</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 backdrop-blur-sm">
                <i className="fas fa-clock text-brand-orange" />
                <span>Fast On-Site Installation</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 backdrop-blur-sm">
                <i className="fas fa-tags text-brand-orange" />
                <span>Direct Factory Wholesale Rates</span>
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
                <span>Request Free Quotation</span>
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
