"use client";

import { useState } from "react";
import Link from "next/link";

export default function LocationCoverage() {
  const [activeTab, setActiveTab] = useState<"tn" | "chennai" | "industrial">("tn");
  const [searchQuery, setSearchQuery] = useState("");

  const tnCities = [
    { name: "Madurai", region: "Southern Hub", highlight: "Residential, Agro & Industrial", slug: "madurai" },
    { name: "Chennai", region: "Capital Zone", highlight: "Metro & Suburbs", slug: "chennai" },
    { name: "Namakkal", region: "Poultry & Agro Zone", highlight: "Farm Perimeters", slug: "namakkal" },
    { name: "Erode", region: "Western Belt", highlight: "Textile & Farms", slug: "erode" },
    { name: "Chengalpattu", region: "Suburban Belt", highlight: "Rapid Mobilization", slug: "chengalpattu" },
    { name: "Kanchipuram", region: "Industrial & Temple City", highlight: "Active Sites", slug: "kancheepuram" },
    { name: "Tiruvallur", region: "North Suburban", highlight: "Agro & Industrial" },
    { name: "Vellore", region: "Northern District", highlight: "Institutions & Plots", slug: "vellore" },
    { name: "Ranipet", region: "Industrial Cluster", highlight: "Factory Fencing" },
    { name: "Tirupattur", region: "Northern Hub", highlight: "Land Boundaries", slug: "tirupathur" },
    { name: "Salem", region: "Central Hub", highlight: "Agro & Mining Lands", slug: "salem" },
    { name: "Coimbatore", region: "Western Industrial Hub", highlight: "Commercial & Estates", slug: "coimbatore" },
    { name: "Tiruppur", region: "Garment Capital", highlight: "Industrial Sheds", slug: "tiruppur" },
    { name: "Trichy", region: "Delta Zone Hub", highlight: "Commercial & Residential", slug: "trichy" },
    { name: "Thanjavur", region: "Delta Agro Belt", highlight: "Farm & Land Fencing", slug: "thanjavur" },
    { name: "Tiruvarur", region: "Delta Paddy Belt", highlight: "Farm & Canal Fencing", slug: "tiruvarur" },
    { name: "Dindigul", region: "Central South", highlight: "Agricultural Security" },
    { name: "Tirunelveli", region: "Deep South Hub", highlight: "Windmill & Solar Farms" },
    { name: "Tuticorin", region: "Port & Industrial City", highlight: "Port & Logistics Yards", slug: "thoothukudi" },
    { name: "Cuddalore", region: "Coastal Agro & Industrial", highlight: "Port & Farmlands", slug: "cuddalore" },
    { name: "Villupuram", region: "Highway & Agro Corridor", highlight: "Farm & Highway Plots", slug: "villupuram" },
    { name: "Dharmapuri", region: "Agricultural & Mango Hub", highlight: "Orchards & Farmlands", slug: "dharmapuri" },
    { name: "Arani", region: "Silk & Agricultural Hub", highlight: "Agro & Residential Plots", slug: "arani" },
    { name: "Tiruvannamalai", region: "Spiritual & Agro Hub", highlight: "Temple & Farm Lands", slug: "tiruvannamalai" },
    { name: "Tenkasi", region: "Western Ghats Agro Belt", highlight: "Plains & Foothill Farms", slug: "tenkasi" },
    { name: "Virudhunagar", region: "Industrial & Agro Hub", highlight: "Firecracker & Textile Security", slug: "virudhunagar" },
    { name: "Kanniyakumari", region: "Coastal & Agro Hub", highlight: "Resorts, Rubber & Farmlands", slug: "kanniyakumari" },
    { name: "Puducherry", region: "Coastal Belt", highlight: "Resort & Villa Fencing", slug: "pondicherry" },
  ];

  const chennaiAreas = [
    { area: "Anna Nagar", zone: "Central Chennai", feature: "Residential & Commercial Fencing" },
    { area: "Adyar", zone: "South Chennai", feature: "Villa & Compound Security" },
    { area: "Velachery", zone: "South Chennai", feature: "Plot Boundary Protection" },
    { area: "Tambaram", zone: "South Suburb", feature: "Layout & Private Land Fencing" },
    { area: "Pallavaram", zone: "Airport Corridor", feature: "Commercial & Storage Plots" },
    { area: "Chromepet", zone: "South Suburb", feature: "Residential Layout Fencing" },
    { area: "Guindy", zone: "Industrial Estate", feature: "Factory & Warehouse Barriers" },
    { area: "T Nagar", zone: "Commercial Core", feature: "Commercial Property Protection" },
    { area: "Ambattur", zone: "Industrial Estate", feature: "Heavy Industrial Security" },
    { area: "Avadi", zone: "West Suburb", feature: "Institutional & Open Plots" },
    { area: "Porur", zone: "West Corridor", feature: "Real Estate Layout Fencing" },
    { area: "Sholinganallur", zone: "IT Corridor", feature: "Tech Park & Villa Compounds" },
    { area: "OMR (Old Mahabalipuram Rd)", zone: "IT Expressway", feature: "High-Rise & Open Plot Fencing" },
    { area: "ECR (East Coast Road)", zone: "Coastal Highway", feature: "Beach House & Farm Security" },
    { area: "Perungudi", zone: "IT Corridor", feature: "Commercial Site Fencing" },
    { area: "Thoraipakkam", zone: "IT Corridor", feature: "Boundary & Plot Fencing" },
    { area: "Madhavaram", zone: "North Metro", feature: "Godown & Transport Hubs" },
    { area: "Red Hills", zone: "North Outer", feature: "Agricultural & Large Lands" },
    { area: "Poonamallee", zone: "West Highway", feature: "Industrial & Storage Yards" },
  ];

  const industrialCorridors = [
    { name: "Sriperumbudur SIPCOT", type: "Auto & Electronics Industrial Hub", highlight: "Factory Perimeter Fencing" },
    { name: "Oragadam Industrial Corridor", type: "Heavy Manufacturing Zone", highlight: "High Deterrent Razor Wire" },
    { name: "Irungattukottai SIPCOT", type: "Industrial Estate", highlight: "Warehouse Security Enclosures" },
    { name: "Maraimalai Nagar", type: "Automotive Industrial Belt", highlight: "Boundary Extension Posts" },
    { name: "Gummidipoondi SIPCOT", type: "Northern Industrial Hub", highlight: "Heavy Chain Link & Barbed Wire" },
    { name: "Perundurai SIPCOT (Erode)", type: "Western Industrial Park", highlight: "Commercial Compound Fencing" },
  ];

  const filteredTnCities = tnCities.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.highlight.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredChennaiAreas = chennaiAreas.filter(
    (item) =>
      item.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.zone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.feature.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredIndustrial = industrialCorridors.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.highlight.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="locations" className="py-20 lg:py-28 bg-[#f8f8f5] text-brand-dark overflow-hidden relative">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            Service Coverage
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-dark leading-tight">
            Fencing Contractors Serving <span className="text-brand-orange">Chennai & Tamil Nadu</span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            JFencing delivers end-to-end fencing solutions across Chennai metropolitan zones, IT corridors, SIPCOT industrial parks, and all major districts in Tamil Nadu.
          </p>
        </div>

        {/* Live Running Location Ticker */}
        <div className="w-full bg-white border border-gray-200/90 rounded-2xl p-3 sm:p-4 shadow-sm overflow-hidden relative">
          <div className="flex items-center gap-4">
            <div className="shrink-0 bg-brand-orange text-white text-[11px] font-black uppercase tracking-wider px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-md shadow-brand-orange/20">
              <i className="fas fa-location-crosshairs text-xs" />
              <span>Active Coverage:</span>
            </div>
            
            <div className="overflow-hidden relative w-full mask-gradient">
              <div className="flex items-center gap-6 animate-marquee whitespace-nowrap text-xs font-bold text-gray-700">
                {tnCities.concat(tnCities).map((c, i) => (
                  <span key={i} className="inline-flex items-center gap-2">
                    <i className="fas fa-circle text-[6px] text-brand-orange" />
                    <span>{c.name}</span>
                    <span className="text-[10px] text-gray-400 font-semibold">({c.region})</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Filter & Tab Navigation */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-3.5 sm:p-5 rounded-3xl border border-gray-200 shadow-lg">
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => setActiveTab("tn")}
              className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === "tn"
                  ? "bg-brand-orange text-white shadow-md shadow-brand-orange/25"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <i className="fas fa-map-marked-alt" />
              <span>Tamil Nadu Districts ({tnCities.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("chennai")}
              className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === "chennai"
                  ? "bg-brand-orange text-white shadow-md shadow-brand-orange/25"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <i className="fas fa-city" />
              <span>Chennai Metro ({chennaiAreas.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("industrial")}
              className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === "industrial"
                  ? "bg-brand-orange text-white shadow-md shadow-brand-orange/25"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <i className="fas fa-industry" />
              <span>SIPCOT & Industrial Belts</span>
            </button>
          </div>

          {/* Live Search Input */}
          <div className="relative w-full md:w-72">
            <i className="fas fa-search absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search city, area, or zone..."
              className="w-full bg-gray-50 border border-gray-200 text-brand-dark text-xs font-bold pl-9 pr-4 py-2.5 rounded-2xl focus:outline-none focus:border-brand-orange transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
              >
                <i className="fas fa-times" />
              </button>
            )}
          </div>
        </div>

        {/* TAB 1: Tamil Nadu Districts & Cities */}
        {activeTab === "tn" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {filteredTnCities.map((c, idx) => (
                <Link
                  key={idx}
                  href={c.slug ? `/locations/${c.slug}` : `/locations`}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/90 shadow-sm hover:shadow-xl hover:border-brand-orange/50 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-sm group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 shadow-xs border border-brand-orange/20">
                        <i className="fas fa-map-location-dot text-brand-orange group-hover:text-white" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-brand-orange bg-brand-orange/10 px-2.5 py-0.5 rounded-full border border-brand-orange/20">
                        {c.slug ? "Dedicated Page" : "Coverage Active"}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-extrabold text-brand-dark group-hover:text-brand-orange transition-colors">
                        {c.name}
                      </h3>
                      <p className="text-xs text-gray-500 font-medium">{c.region}</p>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-bold text-gray-700">
                    <span className="truncate">{c.highlight}</span>
                    <i className="fas fa-arrow-right text-[10px] text-brand-orange group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>

            {filteredTnCities.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
                <p className="text-gray-500 text-sm font-bold">No locations matched "{searchQuery}"</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Chennai Metro & Suburbs */}
        {activeTab === "chennai" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredChennaiAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/90 shadow-sm hover:shadow-xl hover:border-brand-orange/50 hover:-translate-y-1 transition-all duration-300 group flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-sm shrink-0 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 shadow-xs border border-brand-orange/20">
                    <i className="fas fa-map-location-dot text-brand-orange group-hover:text-white" />
                  </div>

                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-black text-brand-dark group-hover:text-brand-orange transition-colors truncate">
                        {area.area}
                      </h3>
                      <span className="text-[10px] font-extrabold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full shrink-0">
                        {area.zone}
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 font-medium leading-relaxed">
                      {area.feature}
                    </p>

                    <div className="pt-1 flex items-center gap-1.5 text-[11px] font-bold text-brand-orange">
                      <i className="fas fa-shield-halved text-[10px]" />
                      <span>Fencing Contractors Available</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredChennaiAreas.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
                <p className="text-gray-500 text-sm font-bold">No Chennai locations matched "{searchQuery}"</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SIPCOT & Industrial Belts */}
        {activeTab === "industrial" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredIndustrial.map((ind, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-gray-200/90 shadow-md hover:shadow-2xl hover:border-brand-orange/50 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase tracking-wider text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
                        Industrial Corridor
                      </span>
                      <div className="w-10 h-10 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-sm group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 shadow-xs border border-brand-orange/20">
                        <i className="fas fa-map-location-dot text-brand-orange group-hover:text-white" />
                      </div>
                    </div>

                    <h3 className="text-lg font-extrabold text-brand-dark group-hover:text-brand-orange transition-colors">
                      {ind.name}
                    </h3>

                    <p className="text-xs text-gray-600 font-medium">
                      {ind.type}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-800 bg-brand-light px-3 py-1 rounded-xl border border-gray-200">
                      <i className="fas fa-check-circle text-brand-orange mr-1.5" />
                      {ind.highlight}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {filteredIndustrial.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
                <p className="text-gray-500 text-sm font-bold">No industrial belts matched "{searchQuery}"</p>
              </div>
            )}
          </div>
        )}

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-4">
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm text-center space-y-1.5 hover:border-brand-orange/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-black text-brand-orange">50+</div>
            <div className="text-xs sm:text-sm font-extrabold text-brand-dark">Districts & Cities</div>
            <div className="text-[11px] text-gray-500">Full Tamil Nadu Coverage</div>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm text-center space-y-1.5 hover:border-brand-orange/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-black text-brand-orange">24 Hrs</div>
            <div className="text-xs sm:text-sm font-extrabold text-brand-dark">Fast Site Survey</div>
            <div className="text-[11px] text-gray-500">Rapid Technician Dispatch</div>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm text-center space-y-1.5 hover:border-brand-orange/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-black text-brand-orange">100%</div>
            <div className="text-xs sm:text-sm font-extrabold text-brand-dark">On-Site Customization</div>
            <div className="text-[11px] text-gray-500">Tailored Post & Mesh Heights</div>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm text-center space-y-1.5 hover:border-brand-orange/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-black text-brand-orange">10+ Yrs</div>
            <div className="text-xs sm:text-sm font-extrabold text-brand-dark">Contractor Expertise</div>
            <div className="text-[11px] text-gray-500">Trusted Industry Quality</div>
          </div>
        </div>

        {/* Bottom Callout Banner */}
        <div className="bg-gradient-to-r from-brand-dark via-[#1e232a] to-brand-dark text-white rounded-3xl p-7 sm:p-10 border border-white/10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border border-brand-orange/30">
              <i className="fas fa-truck-fast text-brand-orange" />
              Doorstep On-Site Survey
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Need Fencing Installation in Your Location?
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-xl">
              Contact Jayam Fencing today to schedule a free site visit anywhere in Chennai and across all districts of Tamil Nadu.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/contact"
              className="btn-pill btn-pill-orange shadow-lg shadow-brand-orange/30 text-xs sm:text-sm"
            >
              Book Site Visit in Your Area
              <span className="btn-icon-wrapper">
                <i className="fas fa-arrow-right text-xs" />
              </span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
