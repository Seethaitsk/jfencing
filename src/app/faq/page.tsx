"use client";

import { useState } from "react";
import Link from "next/link";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: "contractors" | "pricing" | "types" | "planning";
  categoryLabel: string;
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openIds, setOpenIds] = useState<number[]>([1, 8, 24, 29]);

  const faqData: FAQItem[] = [
    // Category 1: Fencing Contractors (1 to 7)
    {
      id: 1,
      category: "contractors",
      categoryLabel: "Fencing Contractors",
      question: "1. What is a fencing contractor?",
      answer:
        "A fencing contractor is a professional who specializes in designing, supplying, installing, repairing, and maintaining fencing systems for residential, commercial, industrial, and agricultural properties.",
    },
    {
      id: 2,
      category: "contractors",
      categoryLabel: "Fencing Contractors",
      question: "2. What do fencing contractors do?",
      answer:
        "Fencing contractors handle the complete fencing process, including site assessment, fence selection, material supply, measurements, installation, post fixing, finishing, repairs, and maintenance. They can recommend suitable fencing based on your security and property requirements.",
    },
    {
      id: 3,
      category: "contractors",
      categoryLabel: "Fencing Contractors",
      question: "3. How do I choose a fence contractor?",
      answer:
        "Choose a fencing contractor with relevant experience, quality materials, skilled installers, transparent pricing, and a proven track record. It is also important to check their previous projects and ensure they provide professional installation and after-sales support.",
    },
    {
      id: 4,
      category: "contractors",
      categoryLabel: "Fencing Contractors",
      question: "4. What makes a fencing contractor reliable?",
      answer:
        "A reliable fencing contractor provides quality materials, accurate measurements, proper installation, clear communication, transparent quotations, timely completion, and dependable customer support. Experience with different fencing requirements is also an important factor.",
    },
    {
      id: 5,
      category: "contractors",
      categoryLabel: "Fencing Contractors",
      question: "5. What are the advantages of professional fencing installation?",
      answer:
        "Professional fencing installation ensures proper alignment, strong post fixing, secure connections, and better durability. It can also improve property security, appearance, and long-term fencing performance while reducing the need for frequent repairs.",
    },
    {
      id: 6,
      category: "contractors",
      categoryLabel: "Fencing Contractors",
      question: "6. What safety measures are followed during fencing installation?",
      answer:
        "Professional fencing contractors follow appropriate safety practices, including using protective equipment, securing the installation area, handling tools and materials safely, and taking precautions around electrical lines, structures, workers, and nearby property.",
    },
    {
      id: 7,
      category: "contractors",
      categoryLabel: "Fencing Contractors",
      question: "7. How do you ensure long-lasting fencing performance?",
      answer:
        "Long-lasting fencing performance depends on selecting suitable materials, proper site preparation, strong foundations, accurate installation, corrosion-resistant components, and regular maintenance. Professional contractors assess the site and recommend fencing solutions suited to its environmental and security requirements.",
    },

    // Category 2: Fencing Cost & Pricing (8 to 23)
    {
      id: 8,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "8. How much do fencing contractors charge?",
      answer:
        "Fencing contractor charges depend on the fencing material, height, total length, design, site conditions, and installation requirements. Chain link, barbed wire, concertina coil, PVC chain link, RCC cement posts, and rock stone fencing can all have different costs. A site assessment and customized quotation provide the most accurate price.",
    },
    {
      id: 9,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "9. How much do fencers charge per hour?",
      answer:
        "Fencing labour is generally priced based on the project rather than only an hourly rate. The final labour cost depends on the fence type, site preparation, installation complexity, number of workers required, and project duration.",
    },
    {
      id: 10,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "10. How much should I expect to pay for fencing?",
      answer:
        "The total fencing cost depends mainly on the material selected, fence height, length, post requirements, labour, transportation, and site conditions. For an accurate estimate, fencing contractors can calculate the required materials and installation cost based on your property measurements.",
    },
    {
      id: 11,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "11. How do you calculate the cost of fencing?",
      answer:
        "Fencing cost is generally calculated using the total fence length, material cost per unit, number of posts, accessories, labour, transportation, and any additional site preparation. The formula can be broadly estimated as: Total Cost = Material Cost + Posts & Accessories + Labour + Transportation + Additional Work.",
    },
    {
      id: 12,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "12. How much does it cost to fence 100 meters?",
      answer:
        "The cost of fencing 100 meters depends on the type and height of fencing, post spacing, material quality, labour, and site conditions. For example, chain link, barbed wire, PVC chain link, and concertina fencing have different installation costs. A site-specific quotation is recommended for an accurate estimate.",
    },
    {
      id: 13,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "13. How much is 100 feet of fencing?",
      answer:
        "The cost of 100 feet of fencing varies according to the selected material, fence height, number of posts, installation requirements, and site accessibility. A fencing contractor can provide an accurate quotation after assessing the required fencing type and measurements.",
    },
    {
      id: 14,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "14. How much is 200 feet of fencing?",
      answer:
        "The cost of fencing 200 feet depends on the fencing material, height, post requirements, labour, transportation, and ground conditions. Since larger fencing projects may require different quantities of materials and installation work, the total cost should be calculated based on the complete site requirements.",
    },
    {
      id: 15,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "15. How much is 20 feet of fencing?",
      answer:
        "The cost of 20 feet of fencing depends on the fencing type, height, material quality, posts, accessories, and installation requirements. For a small section, minimum labour, transportation, and installation charges may also affect the overall price.",
    },
    {
      id: 16,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "16. How much is 20 feet of privacy fence?",
      answer:
        "The cost of a 20-foot privacy fence depends on the material, height, design, posts, foundation requirements, and installation. Privacy fencing can require additional materials compared with basic boundary fencing, so the final price should be based on the selected design and site conditions.",
    },
    {
      id: 17,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "17. How much does it cost to build a 20 foot fence?",
      answer:
        "Building a 20-foot fence can have different costs depending on the fencing material, height, foundation, posts, labour, and installation requirements. The exact price can be determined after selecting the fence type and assessing the installation location.",
    },
    {
      id: 18,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "18. How much will it cost to fence 1 acre?",
      answer:
        "The cost of fencing one acre depends on the perimeter of the land, not simply the one-acre area. The shape and dimensions of the property determine the required fence length. Material type, fence height, posts, labour, and site conditions also affect the total cost.",
    },
    {
      id: 19,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "19. How much fencing is needed for 1 acre?",
      answer:
        "One acre equals approximately 4,046.86 square metres, but the amount of fencing required depends on the shape and dimensions of the property. For a roughly square one-acre plot, the perimeter would be approximately 254 metres (834 feet). Irregular-shaped plots may require more or less fencing.",
    },
    {
      id: 20,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "20. How many fence posts are needed for 1 acre?",
      answer:
        "The number of fence posts required for one acre depends on the property's perimeter and the selected post spacing. For example, if a roughly square one-acre plot has a perimeter of about 254 metres and posts are installed every 3 metres, approximately 85 posts may be required, excluding additional posts for corners and gates.",
    },
    {
      id: 21,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "21. How do you calculate fencing of land?",
      answer:
        "First, measure the complete perimeter of the land. Add the lengths of all boundary sides to determine the total fencing requirement. Then calculate the number of posts based on the selected spacing and add gates, accessories, labour, and installation requirements to estimate the overall project cost.",
    },
    {
      id: 22,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "22. What is the cheapest fence option for a farm?",
      answer:
        "Barbed wire fencing is generally one of the more economical options for large agricultural and farm boundaries. It requires relatively less material compared with some solid or high-security fencing systems. The best option depends on the required security level, livestock, terrain, and property size.",
    },
    {
      id: 23,
      category: "pricing",
      categoryLabel: "Cost & Pricing",
      question: "23. How much does 1 acre cost in India?",
      answer:
        "If you mean the cost of fencing one acre of land in India, there is no single fixed price. The fencing cost depends on the property's perimeter, fencing type, height, post spacing, material quality, labour, transportation, and location. If you mean the purchase price of one acre of land, that varies significantly based on location and is separate from fencing costs.",
    },

    // Category 3: Fencing Types & Materials (24 to 28)
    {
      id: 24,
      category: "types",
      categoryLabel: "Types & Materials",
      question: "24. Which fencing type provides the highest level of security?",
      answer:
        "Concertina coil fencing provides a high level of security and is commonly used for factories, warehouses, industrial properties, restricted areas, and high-risk sites. Its sharp, closely arranged coils make unauthorized access more difficult. The right security fencing depends on the property's specific requirements.",
    },
    {
      id: 25,
      category: "types",
      categoryLabel: "Types & Materials",
      question: "25. What is the difference between chain link and PVC chain link fencing?",
      answer:
        "Chain link fencing is typically made from galvanized steel wire and provides a strong, practical boundary solution. PVC chain link fencing has a protective PVC coating over the wire, offering improved resistance to corrosion and weather exposure along with a cleaner appearance. The suitable option depends on the property's security, durability, and aesthetic requirements.",
    },
    {
      id: 26,
      category: "types",
      categoryLabel: "Types & Materials",
      question: "26. When should I choose concertina fencing for my property?",
      answer:
        "Concertina fencing is suitable when a property requires enhanced perimeter security and protection against unauthorized entry. It is commonly used for factories, warehouses, industrial sites, government facilities, vacant plots, and other high-security areas. It can also be installed along existing walls or fences for additional security.",
    },
    {
      id: 27,
      category: "types",
      categoryLabel: "Types & Materials",
      question: "27. Why are RCC cement posts preferred for fencing projects?",
      answer:
        "RCC cement posts are preferred because they provide strong structural support, durability, and stability for boundary fencing. They are suitable for different fencing applications and can withstand outdoor conditions when properly installed. RCC posts can also provide a long-lasting foundation for chain link, barbed wire, and other fencing systems.",
    },
    {
      id: 28,
      category: "types",
      categoryLabel: "Types & Materials",
      question: "28. What are the benefits of rock stone fencing?",
      answer:
        "Rock stone fencing provides a strong and durable boundary while offering a natural and attractive appearance. It can provide privacy, improve property aesthetics, and create a robust physical barrier. Rock stone fencing is particularly suitable for properties looking for a combination of durability, visual appeal, and long-term boundary protection.",
    },

    // Category 4: Fencing Planning & Selection (29 to 34)
    {
      id: 29,
      category: "planning",
      categoryLabel: "Planning & Selection",
      question: "29. How do I choose the right fencing solution for my property?",
      answer:
        "Choosing the right fencing depends on your property's specific security, privacy, boundary, and aesthetic requirements. Consider factors like material durability, maintenance, height, local weather conditions, and budget. Consulting experienced fencing contractors can help you select the ideal fencing system.",
    },
    {
      id: 30,
      category: "planning",
      categoryLabel: "Planning & Selection",
      question: "30. What factors should I consider before installing fencing?",
      answer:
        "Before installing fencing, consider the property boundary lines, primary purpose (security, boundary, privacy, or livestock), fence height, material type, ground condition, weather exposure, budget, and local installation requirements.",
    },
    {
      id: 31,
      category: "planning",
      categoryLabel: "Planning & Selection",
      question: "31. How does proper fencing improve property value and protection?",
      answer:
        "Proper fencing provides a clear property boundary, deters unauthorized access, enhances security, improves overall property appearance, and protects assets. Well-installed, high-quality fencing adds long-term value and peace of mind.",
    },
    {
      id: 32,
      category: "planning",
      categoryLabel: "Planning & Selection",
      question: "32. How can quality fencing reduce maintenance costs?",
      answer:
        "Quality fencing uses durable, weather-resistant, and corrosion-resistant materials installed with proper foundations and fittings. This reduces the risk of sagging, rusting, damage, and frequent repairs, leading to lower long-term maintenance costs.",
    },
    {
      id: 33,
      category: "planning",
      categoryLabel: "Planning & Selection",
      question: "33. How can I plan a fencing project within my budget?",
      answer:
        "Plan your fencing project by measuring the property perimeter, selecting cost-effective materials suited to your security needs, choosing standard heights and post spacings, and requesting a detailed quotation from a professional fencing contractor.",
    },
    {
      id: 34,
      category: "planning",
      categoryLabel: "Planning & Selection",
      question: "34. How do weather conditions affect fencing durability?",
      answer:
        "Weather conditions such as heavy rainfall, high humidity, coastal air, and intense sunlight can cause rust, corrosion, or wear over time. Choosing weather-resistant materials like PVC-coated chain link, GI wire, and RCC cement posts helps maintain fence strength and durability.",
    },
  ];

  const categories = [
    { id: "all", label: "All Questions", icon: "fa-list-check", count: faqData.length },
    {
      id: "contractors",
      label: "Fencing Contractors",
      icon: "fa-user-gear",
      count: faqData.filter((i) => i.category === "contractors").length,
    },
    {
      id: "pricing",
      label: "Cost & Pricing",
      icon: "fa-calculator",
      count: faqData.filter((i) => i.category === "pricing").length,
    },
    {
      id: "types",
      label: "Types & Materials",
      icon: "fa-cubes",
      count: faqData.filter((i) => i.category === "types").length,
    },
    {
      id: "planning",
      label: "Planning & Selection",
      icon: "fa-compass-drafting",
      count: faqData.filter((i) => i.category === "planning").length,
    },
  ];

  const filteredFaqs = faqData.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (id: number) => {
    if (openIds.includes(id)) {
      setOpenIds(openIds.filter((item) => item !== id));
    } else {
      setOpenIds([...openIds, id]);
    }
  };

  const expandAll = () => {
    setOpenIds(filteredFaqs.map((f) => f.id));
  };

  const collapseAll = () => {
    setOpenIds([]);
  };

  return (
    <main className="min-h-screen bg-[#fafaf7] text-brand-dark  pb-20">
      {/* HERO BANNER */}
      <section className="bg-[#111111] text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Decorative Crimson Glows */}
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
            <i className="fas fa-clipboard-question text-brand-orange" />
            Knowledge Base & Frequently Asked Questions
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white">
            Fencing FAQs & <span className="text-brand-orange">Expert Guidance</span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            Find answers on choosing fencing contractors, understanding cost factors, selecting durable materials, and planning land boundary projects across Chennai and Tamil Nadu.
          </p>

          {/* Search Box */}
          <div className="max-w-2xl mx-auto pt-4">
            <div className="relative">
              <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g. contractor, 1 acre, chain link, post spacing)..."
                className="w-full bg-white text-brand-dark text-sm sm:text-base font-bold pl-11 pr-10 py-3.5 sm:py-4 rounded-2xl shadow-xl border-2 border-transparent focus:border-brand-orange focus:outline-none placeholder-gray-400 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <i className="fas fa-times text-sm" />
                </button>
              )}
            </div>
            {searchQuery && (
              <p className="text-xs text-gray-400 mt-2 text-left px-2">
                Showing results for <span className="text-brand-orange font-bold">"{searchQuery}"</span> ({filteredFaqs.length} FAQs found)
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-10">
        {/* CATEGORY TABS & CONTROLS */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 bg-white p-3 sm:p-4 rounded-3xl border border-gray-200 shadow-sm">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    active
                      ? "bg-brand-orange text-white shadow-md shadow-brand-orange/25"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <i className={`fas ${cat.icon} text-xs`} />
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                      active ? "bg-white/20 text-white" : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Expand/Collapse Toggle */}
          <div className="flex items-center gap-3 text-xs font-bold text-gray-500 self-end lg:self-center">
            <button
              onClick={expandAll}
              className="hover:text-brand-orange flex items-center gap-1 transition-colors"
            >
              <i className="fas fa-folder-open text-xs text-brand-orange" />
              <span>Expand All</span>
            </button>
            <span>|</span>
            <button
              onClick={collapseAll}
              className="hover:text-brand-orange flex items-center gap-1 transition-colors"
            >
              <i className="fas fa-folder text-xs text-gray-400" />
              <span>Collapse All</span>
            </button>
          </div>
        </div>

        {/* FAQ ACCORDION GRID (2 COLUMNS) */}
        {filteredFaqs.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start">
            {filteredFaqs.map((faq) => {
              const isOpen = openIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "bg-white border-brand-orange shadow-md"
                      : "bg-white border-gray-200/90 hover:border-brand-orange/40"
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full p-4 sm:p-5 text-left flex justify-between items-start gap-3.5 focus:outline-none cursor-pointer group"
                  >
                    <div className="space-y-1 flex-1">
                      <span className="text-[10px] font-black uppercase tracking-wider text-brand-orange bg-brand-orange/10 px-2.5 py-0.5 rounded-full border border-brand-orange/20 inline-block mb-1">
                        {faq.categoryLabel}
                      </span>
                      <h3 className="font-extrabold text-sm sm:text-base text-brand-dark group-hover:text-brand-orange transition-colors leading-snug">
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 mt-1 ${
                        isOpen
                          ? "bg-brand-orange text-white border-brand-orange"
                          : "bg-gray-100 text-gray-500 border-gray-200 group-hover:border-brand-orange/40"
                      }`}
                    >
                      <i
                        className={`fas fa-chevron-down text-xs transition-transform duration-300 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 text-gray-600 text-xs sm:text-sm leading-relaxed border-t border-gray-100 space-y-3">
                      <p className="font-medium">{faq.answer}</p>

                      <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                        <span className="text-gray-400 font-medium">Need a project quotation?</span>
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-1.5 font-bold text-brand-orange hover:underline text-xs"
                        >
                          <span>Get Free Estimate</span>
                          <i className="fas fa-arrow-right text-[10px]" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 space-y-4">
            <div className="w-16 h-16 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center text-2xl mx-auto">
              <i className="fas fa-magnifying-glass-location" />
            </div>
            <h3 className="text-lg font-black text-brand-dark">
              No questions found matching "{searchQuery}"
            </h3>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              Try searching with keywords like "chain link", "1 acre", "barbed wire", or "RCC post".
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
              className="btn-pill btn-pill-orange text-xs px-5 py-2"
            >
              Reset Search Filter
            </button>
          </div>
        )}

        {/* BOTTOM CALLOUT BANNER */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-black text-brand-dark">
              Have Specific Questions About Your Land Boundary?
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 max-w-xl">
              Our technical engineers are available for phone consultations or free doorstep site measurements in Chennai and all districts of Tamil Nadu.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:+91264813278786"
              className="btn-pill bg-brand-dark text-white hover:bg-black text-xs px-5 py-3"
            >
              <i className="fas fa-phone-volume text-brand-orange mr-2" />
              Call Specialist
            </a>
            <Link href="/contact" className="btn-pill btn-pill-orange text-xs px-5 py-3">
              Book Free Site Visit
              <span className="btn-icon-wrapper">
                <i className="fas fa-arrow-right text-xs" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
