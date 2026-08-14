"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { siteConfig } from "@/config/siteConfig";
import { blogsData } from "@/data/blogs";

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  // Additional static posts to fill out the grid nicely as in blog.html
  const allArticles = [
    ...blogsData.map((b, idx) => ({
      id: `data-${idx}`,
      slug: b.slug,
      title: b.title,
      location: "Surrey & Greater London, UK",
      category: b.category,
      categorySlug: b.category.toLowerCase().includes("industrial") ? "commercial" : "residential",
      description: b.description,
      image: b.image || "/images/residential_fence.png",
      readTime: b.readTime || "5 Min Read",
    })),
    {
      id: "art-3",
      slug: "fencing-for-industrial-properties",
      title: "Modern Slate Vinyl Perimeter",
      location: "Surrey Estate, UK",
      category: "Residential",
      categorySlug: "residential",
      description:
        "How 24V solar backup systems keep driveway sliding gates working even during complete winter grid outages.",
      image: "/images/residential_fence.png",
      readTime: "3 Days Turnaround",
    },
    {
      id: "art-4",
      slug: "how-to-choose-the-right-fencing",
      title: "Heavy Steel Anti-Cut Mesh Systems",
      location: "Logistics Hub, Berkshire",
      category: "Commercial Security",
      categorySlug: "commercial",
      description:
        "Evaluating ASTM F2781 anti-cut standards and high-voltage perimeter integration for industrial sites.",
      image: "/images/commercial_fence.png",
      readTime: "4 Days Turnaround",
    },
    {
      id: "art-5",
      slug: "how-to-choose-the-right-fencing",
      title: "Western Red Cedar Louvres & Privacy",
      location: "Private Villa, Kent",
      category: "Timber Craft",
      categorySlug: "timber",
      description:
        "Horizontal cedar slats treated with marine oil seals to guarantee 30-year resistance to humidity and rot.",
      image: "/images/wooden_fence.png",
      readTime: "2 Days Turnaround",
    },
    {
      id: "art-6",
      slug: "fencing-for-industrial-properties",
      title: "Smart Gate Automation & App Control",
      location: "Corporate HQ, London",
      category: "Automated Gates",
      categorySlug: "gates",
      description:
        "Integrating Apple HomeKit, RFID cards, and high-torque 24V actuators for seamless property access control.",
      image: "/images/ss3.png",
      readTime: "5 Days Turnaround",
    },
  ];

  const filteredArticles = allArticles.filter((art) => {
    const matchesCategory =
      selectedCategory === "all" ||
      art.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      art.categorySlug.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEOJsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.domain}/blog` },
          ],
        }}
      />

      {/* Inner Hero Section */}
      <section className="inner-hero py-20 md:py-28 px-4 md:px-8 text-white relative">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest mb-4">
            <i className="fas fa-newspaper text-brand-orange" />
            Knowledge Hub
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase max-w-4xl leading-tight">
            Fencing Guides & <span className="text-brand-orange">Industry Insights</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            Expert blueprints, material comparisons, council planning advice, and maintenance tips written by certified fencing engineers.
          </p>
          <div className="mt-6">
            <Breadcrumb items={[{ label: "Blog & Articles" }]} />
          </div>
        </div>
      </section>

      {/* Main Blog Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* 2-Column Layout: Main Posts Grid (8 cols) + Sidebar (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Articles List (8 cols) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              {filteredArticles.map((article, index) => (
                <div
                  key={`${article.id}-${index}`}
                  className="blog-item bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-md hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="h-72 overflow-hidden relative">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button
                        onClick={() => setLightboxImg(article.image)}
                        className="lightbox-trigger w-12 h-12 rounded-full bg-brand-orange text-white flex items-center justify-center text-lg shadow-xl hover:scale-110 transition-transform"
                      >
                        <i className="fas fa-magnifying-glass-plus" />
                      </button>
                    </div>
                    <span className="absolute top-4 left-4 bg-brand-dark/90 text-white text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-bold text-brand-orange uppercase tracking-wider mb-1">
                      {article.location}
                    </div>
                    <h3 className="text-xl font-black text-brand-dark mb-2 leading-snug">
                      <Link href={`/blog/${article.slug}`} className="hover:text-brand-orange transition-colors">
                        {article.title}
                      </Link>
                    </h3>

                    <p className="text-xs text-gray-500 leading-relaxed mb-4">
                      {article.description}
                    </p>

                    <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
                      <span>
                        <Link
                          href={`/blog/${article.slug}`}
                          className="text-xs font-extrabold text-brand-orange flex items-center gap-2 group-hover:translate-x-1 transition-transform"
                        >
                          Read Full Guide <i className="fas fa-arrow-right text-[10px]" />
                        </Link>
                      </span>
                      <span>
                        <i className="fas fa-clock text-brand-orange mr-1" /> {article.readTime}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Component */}
            <div className="flex items-center justify-center gap-2">
              <button className="w-10 h-10 rounded-full bg-brand-orange text-white font-black text-sm flex items-center justify-center shadow-lg">
                1
              </button>
              <button className="w-10 h-10 rounded-full bg-white hover:bg-brand-orange/10 text-brand-dark font-bold text-sm flex items-center justify-center border border-gray-200 transition-colors">
                2
              </button>
              <button className="w-10 h-10 rounded-full bg-white hover:bg-brand-orange/10 text-brand-dark font-bold text-sm flex items-center justify-center border border-gray-200 transition-colors">
                3
              </button>
              <button className="w-10 h-10 rounded-full bg-white hover:bg-brand-orange/10 text-brand-dark font-bold text-sm flex items-center justify-center border border-gray-200 transition-colors">
                <i className="fas fa-chevron-right text-xs" />
              </button>
            </div>
          </div>

          {/* Sidebar Column (4 cols) */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Search Box Widget */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-black text-brand-dark mb-4">Search Guides</h3>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. Cedar, permits, gate motors..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3 pl-4 pr-12 text-xs text-brand-dark focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-brand-orange text-white flex items-center justify-center text-xs">
                  <i className="fas fa-magnifying-glass" />
                </button>
              </div>
            </div>

            {/* Categories Widget */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-black text-brand-dark mb-4">Categories</h3>
              <div className="space-y-2.5 text-xs font-bold">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`w-full flex justify-between items-center p-2.5 rounded-xl transition-colors text-left ${
                    selectedCategory === "all"
                      ? "bg-brand-orange/10 text-brand-orange"
                      : "hover:bg-brand-light text-gray-700 hover:text-brand-orange"
                  }`}
                >
                  <span>All Categories</span>
                  <span className="bg-brand-orange/10 text-brand-orange px-2.5 py-0.5 rounded-full">
                    {allArticles.length}
                  </span>
                </button>
                <button
                  onClick={() => setSelectedCategory("residential")}
                  className={`w-full flex justify-between items-center p-2.5 rounded-xl transition-colors text-left ${
                    selectedCategory === "residential"
                      ? "bg-brand-orange/10 text-brand-orange"
                      : "hover:bg-brand-light text-gray-700 hover:text-brand-orange"
                  }`}
                >
                  <span>Residential Privacy</span>
                  <span className="bg-brand-orange/10 text-brand-orange px-2.5 py-0.5 rounded-full">14</span>
                </button>
                <button
                  onClick={() => setSelectedCategory("commercial")}
                  className={`w-full flex justify-between items-center p-2.5 rounded-xl transition-colors text-left ${
                    selectedCategory === "commercial"
                      ? "bg-brand-orange/10 text-brand-orange"
                      : "hover:bg-brand-light text-gray-700 hover:text-brand-orange"
                  }`}
                >
                  <span>Commercial Security</span>
                  <span className="bg-brand-orange/10 text-brand-orange px-2.5 py-0.5 rounded-full">9</span>
                </button>
                <button
                  onClick={() => setSelectedCategory("timber")}
                  className={`w-full flex justify-between items-center p-2.5 rounded-xl transition-colors text-left ${
                    selectedCategory === "timber"
                      ? "bg-brand-orange/10 text-brand-orange"
                      : "hover:bg-brand-light text-gray-700 hover:text-brand-orange"
                  }`}
                >
                  <span>Timber Craft & Cedar</span>
                  <span className="bg-brand-orange/10 text-brand-orange px-2.5 py-0.5 rounded-full">12</span>
                </button>
                <button
                  onClick={() => setSelectedCategory("gates")}
                  className={`w-full flex justify-between items-center p-2.5 rounded-xl transition-colors text-left ${
                    selectedCategory === "gates"
                      ? "bg-brand-orange/10 text-brand-orange"
                      : "hover:bg-brand-light text-gray-700 hover:text-brand-orange"
                  }`}
                >
                  <span>Automated Gates</span>
                  <span className="bg-brand-orange/10 text-brand-orange px-2.5 py-0.5 rounded-full">7</span>
                </button>
                <button
                  onClick={() => setSelectedCategory("permits")}
                  className={`w-full flex justify-between items-center p-2.5 rounded-xl transition-colors text-left ${
                    selectedCategory === "permits"
                      ? "bg-brand-orange/10 text-brand-orange"
                      : "hover:bg-brand-light text-gray-700 hover:text-brand-orange"
                  }`}
                >
                  <span>Building Permits & HOA</span>
                  <span className="bg-brand-orange/10 text-brand-orange px-2.5 py-0.5 rounded-full">5</span>
                </button>
              </div>
            </div>

            {/* Instant Estimate Card Banner */}
            <div className="bg-brand-dark text-white rounded-3xl p-8 border border-white/10 relative overflow-hidden text-center shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-brand-orange/20 text-brand-orange flex items-center justify-center text-2xl mx-auto mb-4">
                <i className="fas fa-calculator" />
              </div>
              <h4 className="text-xl font-black mb-2">Need an Accurate Perimeter Estimate?</h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Calculate exact linear footage costs based on materials, posts, and gate automation.
              </p>
              <Link href="/contact" className="btn-pill btn-pill-orange w-full justify-center text-xs">
                Start Online Estimate
                <span className="btn-icon-wrapper w-6 h-6">
                  <i className="fas fa-arrow-up-right-from-square text-[10px] text-white" />
                </span>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightboxImg(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute -top-10 right-0 text-white hover:text-brand-orange text-xl font-bold flex items-center gap-2"
            >
              <i className="fas fa-times" /> Close
            </button>
            <Image
              src={lightboxImg}
              alt="Enlarged blog preview"
              width={1200}
              height={800}
              className="object-contain max-h-[80vh] w-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}
