"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { siteConfig } from "@/config/siteConfig";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxItem, setLightboxItem] = useState<{ image: string; title: string } | null>(null);

  const galleryItems = [
    {
      id: 1,
      category: "residential",
      categoryLabel: "Residential",
      title: "Modern Slate Vinyl Perimeter",
      location: "Surrey Estate, UK",
      image: "/images/residential_fence.png",
    },
    {
      id: 2,
      category: "commercial",
      categoryLabel: "Commercial",
      title: "Heavy Steel Anti-Cut Mesh",
      location: "Logistics Hub, Berkshire",
      image: "/images/commercial_fence.png",
    },
    {
      id: 3,
      category: "timber",
      categoryLabel: "Timber Craft",
      title: "Horizontal Red Cedar Louvres",
      location: "Private Villa, Kent",
      image: "/images/wooden_fence.png",
    },
    {
      id: 4,
      category: "gates",
      categoryLabel: "Automated Gates",
      title: "Smart Cantilever Access Gate",
      location: "Corporate HQ, London",
      image: "/images/ss3.png",
    },
    {
      id: 5,
      category: "agriculture",
      categoryLabel: "Agriculture",
      title: "Precast RCC Post Boundary",
      location: "Equestrian Ranch, Essex",
      image: "/images/ss2.png",
    },
    {
      id: 6,
      category: "commercial",
      categoryLabel: "Commercial",
      title: "High-Voltage Security Enclosure",
      location: "Utility Substation, Surrey",
      image: "/images/ss1.png",
    },
    {
      id: 7,
      category: "residential",
      categoryLabel: "Residential",
      title: "Acoustic Road Sound Barrier",
      location: "Suburban Home, Hampshire",
      image: "/images/ss.png",
    },
    {
      id: 8,
      category: "timber",
      categoryLabel: "Timber Craft",
      title: "Custom Architectural Cedar Gate",
      location: "Garden Residence, Oxford",
      image: "/images/bn4.png",
    },
    {
      id: 9,
      category: "gates",
      categoryLabel: "Automated Gates",
      title: "Wrought Iron Motorized Swing Gate",
      location: "Manor House, Sussex",
      image: "/images/bn6.png",
    },
  ];

  const getCount = (cat: string) => {
    if (cat === "all") return galleryItems.length;
    return galleryItems.filter((item) => item.category === cat).length;
  };

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <SEOJsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
            { "@type": "ListItem", position: 2, name: "Gallery", item: `${siteConfig.domain}/gallery` },
          ],
        }}
      />

      {/* Inner Hero Section */}
      <section className="inner-hero py-20 md:py-28 px-4 md:px-8 text-white relative">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest mb-4">
            <i className="fas fa-camera text-brand-orange" />
            Visual Excellence
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase max-w-4xl leading-tight">
            Project Gallery & <span className="text-brand-orange">Craftsmanship</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            Explore real-world installations completed across residential estates, commercial facilities, timber boundaries, and automated gates.
          </p>
          <div className="mt-6">
            <Breadcrumb items={[{ label: "Project Gallery" }]} />
          </div>
        </div>
      </section>

      {/* Gallery & Filter Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Category Filter Buttons Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
          <button
            onClick={() => setActiveCategory("all")}
            className={`gallery-filter-btn ${activeCategory === "all" ? "active" : ""}`}
          >
            All Projects ({getCount("all")})
          </button>
          <button
            onClick={() => setActiveCategory("residential")}
            className={`gallery-filter-btn ${activeCategory === "residential" ? "active" : ""}`}
          >
            Residential ({getCount("residential")})
          </button>
          <button
            onClick={() => setActiveCategory("commercial")}
            className={`gallery-filter-btn ${activeCategory === "commercial" ? "active" : ""}`}
          >
            Commercial ({getCount("commercial")})
          </button>
          <button
            onClick={() => setActiveCategory("timber")}
            className={`gallery-filter-btn ${activeCategory === "timber" ? "active" : ""}`}
          >
            Timber Craft ({getCount("timber")})
          </button>
          <button
            onClick={() => setActiveCategory("gates")}
            className={`gallery-filter-btn ${activeCategory === "gates" ? "active" : ""}`}
          >
            Automated Gates ({getCount("gates")})
          </button>
          <button
            onClick={() => setActiveCategory("agriculture")}
            className={`gallery-filter-btn ${activeCategory === "agriculture" ? "active" : ""}`}
          >
            Agriculture ({getCount("agriculture")})
          </button>
        </div>

        {/* Gallery Grid with Animated Hover Overlays */}
        <div id="galleryGrid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem({ image: item.image, title: item.title })}
              className="gallery-item rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 group relative h-80 sm:h-96 cursor-pointer border border-gray-100"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-6">
                <div className="flex items-center justify-between transform -translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="bg-brand-orange text-white text-[11px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-lg">
                    {item.categoryLabel}
                  </span>
                  <span className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center text-sm group-hover:scale-110 transition-transform">
                    <i className="fas fa-magnifying-glass-plus" />
                  </span>
                </div>
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-xs font-bold text-brand-orange uppercase tracking-wider mb-1">
                    {item.location}
                  </div>
                  <h3 className="text-xl font-black text-white leading-snug">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal Container */}
      {lightboxItem && (
        <div
          id="lightboxModal"
          className="active"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] p-4 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute -top-10 right-2 text-white hover:text-brand-orange text-2xl font-bold transition-colors flex items-center gap-2"
            >
              <i className="fas fa-times" /> Close
            </button>
            <Image
              src={lightboxItem.image}
              alt={lightboxItem.title}
              width={1200}
              height={800}
              className="object-contain max-h-[80vh] w-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      )}

      {/* Highlight Metrics Banner */}
      <section className="py-16 bg-brand-dark text-white px-4 md:px-8 border-y border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div>
            <div className="inline-block bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-3 border border-brand-orange/30">
              Trusted Engineering
            </div>
            <h2 className="text-3xl font-black mb-2">Have a Project with Complex Boundary Specs?</h2>
            <p className="text-sm text-gray-400">
              Our senior structural estimators provide free on-site consultations and CAD blueprints.
            </p>
          </div>
          <Link href="/contact" className="btn-pill btn-pill-orange shrink-0">
            Book On-Site Survey
            <span className="btn-icon-wrapper">
              <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
