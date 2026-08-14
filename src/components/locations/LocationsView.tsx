"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/common/Breadcrumb";
import { LocationItem } from "@/types/location";

interface LocationsViewProps {
  locations: LocationItem[];
}

export default function LocationsView({ locations }: LocationsViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("all");

  // Region categorizations
  const regionMap: Record<string, string[]> = {
    metro_north: ["chennai", "kancheepuram", "chengalpattu", "vellore", "tirupathur", "tiruvannamalai", "arani"],
    west_industrial: ["coimbatore", "erode", "tiruppur", "salem", "namakkal", "dharmapuri"],
    delta_central: ["trichy", "thanjavur", "tiruvarur", "cuddalore", "villupuram"],
    south_coastal: ["madurai", "tenkasi", "virudhunagar", "thoothukudi", "kanniyakumari", "pondicherry"],
  };

  const filteredLocations = useMemo(() => {
    return locations.filter((loc) => {
      // Search filter
      const matchesSearch =
        searchQuery.trim() === "" ||
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.keyAreas.some((area) => area.toLowerCase().includes(searchQuery.toLowerCase()));

      // Region filter
      let matchesRegion = true;
      if (selectedRegion !== "all") {
        const allowedSlugs = regionMap[selectedRegion] || [];
        matchesRegion = allowedSlugs.includes(loc.slug);
      }

      return matchesSearch && matchesRegion;
    });
  }, [locations, searchQuery, selectedRegion]);

  return (
    <>
      {/* 1. HERO & SEARCH HEADER */}
      <section className="bg-[#111111] text-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest">
            <i className="fas fa-map-location-dot text-brand-orange" />
            Statewide Service Network
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase max-w-4xl leading-tight">
            Locations We <span className="text-brand-orange">Serve</span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed font-medium">
            Find Jayam Fencing installation teams, depot coverage, and site services in your city or district across Tamil Nadu and Puducherry.
          </p>

          <Breadcrumb items={[{ label: "Locations" }]} />

          {/* Quick Search Bar */}
          <div className="w-full max-w-2xl pt-4">
            <div className="relative">
              <i className="fas fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-base" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type your city, district, or area (e.g. Pondicherry, Madurai, Oragadam)..."
                className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-400 text-sm sm:text-base font-medium pl-12 pr-10 py-4 rounded-2xl focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30 transition-all shadow-xl"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-sm"
                  aria-label="Clear search"
                >
                  <i className="fas fa-xmark text-lg" />
                </button>
              )}
            </div>
            <div className="flex items-center justify-between mt-2 px-2 text-xs text-gray-400 font-medium">
              <span>Quick Search Across 25+ Districts</span>
              <span className="text-brand-orange font-bold">
                Showing {filteredLocations.length} of {locations.length} Locations
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REGION FILTER TABS */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-white p-3 rounded-2xl border border-gray-200 shadow-sm">
          <button
            onClick={() => setSelectedRegion("all")}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              selectedRegion === "all"
                ? "bg-brand-orange text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All Locations ({locations.length})
          </button>
          <button
            onClick={() => setSelectedRegion("metro_north")}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              selectedRegion === "metro_north"
                ? "bg-brand-orange text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Chennai & North
          </button>
          <button
            onClick={() => setSelectedRegion("west_industrial")}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              selectedRegion === "west_industrial"
                ? "bg-brand-orange text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Western & Industrial
          </button>
          <button
            onClick={() => setSelectedRegion("delta_central")}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              selectedRegion === "delta_central"
                ? "bg-brand-orange text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Delta & Central
          </button>
          <button
            onClick={() => setSelectedRegion("south_coastal")}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              selectedRegion === "south_coastal"
                ? "bg-brand-orange text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            South & Coastal UT
          </button>
        </div>
      </section>

      {/* 3. LOCATION CARDS GRID */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {filteredLocations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredLocations.map((loc) => (
              <div
                key={loc.slug}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-200 flex flex-col justify-between group hover:border-brand-orange/50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div>
                  {/* Card Banner Image */}
                  <div className="relative h-52 w-full overflow-hidden bg-brand-dark">
                    <Image
                      src={loc.heroImage}
                      alt={`Fencing Contractors in ${loc.name}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    <div className="absolute top-4 left-4 bg-brand-orange text-white px-3 py-1 rounded-full text-xs font-extrabold shadow-md flex items-center gap-1.5">
                      <i className="fas fa-location-dot text-[10px]" />
                      {loc.state}
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                      <span className="text-white text-lg font-black tracking-tight drop-shadow-md">
                        {loc.name}
                      </span>
                      <span className="text-brand-orange text-xs font-black bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                        Active Depot
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-4">
                    <h3 className="text-sm font-bold text-gray-700 leading-snug line-clamp-2">
                      {loc.tagline}
                    </h3>

                    {/* Key Coverage Areas Pills */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-black uppercase text-brand-dark tracking-wider block">
                        Major Service Areas:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {loc.keyAreas.slice(0, 3).map((area, idx) => (
                          <span
                            key={idx}
                            className="bg-brand-light text-brand-dark border border-gray-200 text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1"
                          >
                            <i className="fas fa-check text-brand-orange text-[9px]" />
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer Button */}
                <div className="p-6 pt-0 mt-auto">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="btn-pill btn-pill-dark text-xs py-3 px-5 w-full text-center flex items-center justify-between shadow-md group-hover:bg-brand-orange group-hover:text-white transition-colors"
                  >
                    <span>View {loc.name} Fencing Solutions</span>
                    <span className="btn-icon-wrapper w-6 h-6 bg-white/20 text-current">
                      <i className="fas fa-arrow-right text-[10px]" />
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Search Results State */
          <div className="bg-white rounded-3xl p-10 text-center border border-gray-200 shadow-md space-y-4 max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center text-2xl mx-auto">
              <i className="fas fa-location-crosshairs" />
            </div>
            <h3 className="text-xl font-extrabold text-brand-dark">No Locations Found</h3>
            <p className="text-sm text-gray-600 font-medium">
              We couldn't find a dedicated location page matching &ldquo;{searchQuery}&rdquo;. However, Jayam Fencing serves all regions across Tamil Nadu and Puducherry!
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedRegion("all");
                }}
                className="btn-pill bg-gray-100 text-brand-dark hover:bg-gray-200 text-xs px-5 py-2.5"
              >
                Reset Filters
              </button>
              <a href="tel:9790418440" className="btn-pill btn-pill-orange text-xs px-5 py-2.5">
                <i className="fas fa-phone-volume mr-1.5" />
                Call Supervisor: 97904 18440
              </a>
            </div>
          </div>
        )}
      </section>

      {/* 4. DIRECTORY GRID FOR QUICK SCANNING */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-gray-200">
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-black uppercase text-brand-orange tracking-wider">Quick Directory</span>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-dark">All Covered Districts & Cities</h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium">
              Click on any location below for custom fencing specifications and localized service details.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 pt-2">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="p-3 bg-[#fafaf7] hover:bg-brand-orange/10 rounded-2xl border border-gray-200 hover:border-brand-orange/50 transition-all flex items-center gap-2.5 group"
              >
                <div className="w-7 h-7 rounded-lg bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xs group-hover:bg-brand-orange group-hover:text-white transition-colors shrink-0">
                  <i className="fas fa-location-dot" />
                </div>
                <span className="text-xs font-extrabold text-brand-dark group-hover:text-brand-orange transition-colors truncate">
                  {loc.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CALLOUT BANNER */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-brand-dark text-white p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-3 text-center md:text-left relative z-10">
            <span className="inline-block bg-brand-orange/20 text-brand-orange text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider border border-brand-orange/30">
              STATEWIDE DOORSTEP SURVEY
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Need Fencing in Your Specific Location?
            </h2>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-xl font-medium">
              We dispatch mobile site engineers to all towns and rural areas across Tamil Nadu & Puducherry within 24–48 hours.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 relative z-10">
            <a href="tel:9790418440" className="btn-pill btn-pill-orange text-xs sm:text-sm px-6 py-3.5 shadow-lg">
              <i className="fas fa-phone-volume mr-2" />
              <span>Call 97904 18440</span>
            </a>
            <Link href="/contact" className="btn-pill bg-white text-brand-dark hover:bg-gray-100 text-xs sm:text-sm px-6 py-3.5">
              <span>Book On-Site Survey</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
