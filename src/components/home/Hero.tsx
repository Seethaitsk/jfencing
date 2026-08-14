"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Swiper from "swiper";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { siteConfig } from "@/config/siteConfig";

export default function Hero() {
  const swiperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiper = new Swiper(swiperRef.current, {
      modules: [Autoplay, EffectFade, Navigation, Pagination],
      loop: true,
      effect: "fade",
      fadeEffect: { crossFade: true },
      speed: 1000,
      autoplay: {
        delay: 6000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      navigation: {
        nextEl: ".hero-next-btn",
        prevEl: ".hero-prev-btn",
      },
      pagination: {
        el: ".hero-pagination",
        clickable: true,
      },
    });

    return () => {
      swiper.destroy();
    };
  }, []);

  return (
    <section className="relative bg-[#f8f8f5] text-brand-dark overflow-hidden w-full">
      <div ref={swiperRef} className="swiper heroSwiper w-full">
        <div className="swiper-wrapper">
          {/* Slide 1: Main Home Banner */}
          <div className="swiper-slide relative">
            <div className="relative w-full min-h-[600px] lg:min-h-[680px] flex flex-col lg:flex-row items-stretch">
              <div className="w-full lg:w-[55%] px-5 sm:px-8 md:px-12 lg:px-16 pt-10 sm:pt-12 pb-14 sm:pb-16 lg:pb-20 flex flex-col justify-center relative z-20 bg-[#f8f8f5]">
                <div className="mb-4">
                  <div className="inline-flex items-center gap-2 bg-brand-orange/10 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                    Fencing Contractors in Chennai & All Over Tamil Nadu
                  </div>
                </div>

                <div className="mb-5">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-dark tracking-tight leading-[1.08] uppercase">
                    STRONG BOUNDARIES
                  </h1>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-orange tracking-tight leading-[1.08] uppercase mt-1">
                    SECURE SPACES
                  </h2>
                  <p className="text-sm sm:text-base font-bold text-gray-700 mt-2">
                    Secure Boundaries. Strong Protection. Trusted Fencing Solutions Across Tamil Nadu.
                  </p>
                  <p className="text-gray-600 font-normal text-xs sm:text-sm md:text-base mt-3 max-w-2xl leading-relaxed">
                    Jayam Fencing is one of the trusted fencing contractors in Chennai, delivering durable and customized boundary solutions for residential, agricultural, commercial, and industrial properties. We provide professional installation, quality materials, and reliable protection tailored to different property requirements across Chennai and all over Tamil Nadu.
                  </p>
                </div>

                {/* Solutions Tag Grid */}
                <div className="mb-6">
                  <span className="text-[11px] font-black uppercase tracking-wider text-brand-orange block mb-2">
                    Fencing Solutions We Offer:
                  </span>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {[
                      "Chain Link Fencing",
                      "Barbed Wire Fencing",
                      "Concertina Coil & Wire",
                      "PVC Chain Link Fencing",
                      "RCC Cement Posts",
                      "Rock Stone Fencing",
                    ].map((item, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-bold bg-white text-brand-dark px-3 py-1 rounded-full border border-gray-200 shadow-sm flex items-center gap-1.5"
                      >
                        <i className="fas fa-check text-brand-orange text-[10px]" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
                  <Link
                    href="/contact"
                    className="btn-pill btn-pill-orange justify-center sm:justify-between shadow-lg shadow-brand-orange/25"
                  >
                    Get a Free Quote
                    <span className="btn-icon-wrapper">
                      <i className="fas fa-arrow-up-right-from-square text-xs" />
                    </span>
                  </Link>
                  <Link
                    href="/services"
                    className="btn-pill btn-pill-black justify-center sm:justify-between"
                  >
                    Explore Our Services
                    <span className="btn-icon-wrapper">
                      <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
                    </span>
                  </Link>
                </div>

                {/* Highlights */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-gray-200/80 max-w-3xl">
                  <div className="flex items-center gap-2">
                    <i className="fas fa-shield-alt text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Quality Materials</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-user-gear text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Expert Installation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-sliders text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Custom Solutions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-map-location-dot text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Tamil Nadu Wide</span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-[45%] min-h-[320px] sm:min-h-[400px] lg:min-h-full relative overflow-hidden flex items-center">
                <Image
                  src="/images/home/ss3.png"
                  alt="Trusted Fencing Contractors in Chennai & Tamil Nadu"
                  fill
                  priority
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent lg:hidden" />
              </div>
            </div>
          </div>

          {/* Slide 2: Banner 1 – Residential & Plot Fencing */}
          <div className="swiper-slide relative">
            <div className="relative w-full min-h-[600px] lg:min-h-[680px] flex flex-col lg:flex-row items-stretch">
              <div className="w-full lg:w-[55%] px-5 sm:px-8 md:px-12 lg:px-16 pt-10 sm:pt-12 pb-14 sm:pb-16 lg:pb-20 flex flex-col justify-center relative z-20 bg-[#f8f8f5]">
                <div className="mb-4">
                  <div className="inline-flex items-center gap-2 bg-brand-orange/10 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                    FENCING CONTRACTORS IN CHENNAI & TAMIL NADU
                  </div>
                </div>

                <div className="mb-6">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-dark tracking-tight leading-[1.08] uppercase">
                    PREMIUM PLOT &
                  </h2>
                  <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-orange tracking-tight leading-[1.08] uppercase mt-1">
                    PROPERTY SECURITY
                  </h3>
                  <p className="text-sm sm:text-base font-bold text-gray-700 mt-2">
                    Residential & Plot Fencing ACROSS TAMIL NADU
                  </p>
                  <p className="text-gray-600 font-normal text-xs sm:text-sm md:text-base mt-3 max-w-2xl leading-relaxed">
                    Jayam Fencing is a trusted fencing contractor in Chennai and Tamil Nadu, specializing in Residential & Plot Fencing for homes, residential plots, gated layouts, villas, and open properties. We provide durable, customized boundary protection with professional installation across Chennai and all over Tamil Nadu.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
                  <Link
                    href="/contact"
                    className="btn-pill btn-pill-orange justify-center sm:justify-between shadow-lg shadow-brand-orange/25"
                  >
                    Request a Quote
                    <span className="btn-icon-wrapper">
                      <i className="fas fa-arrow-up-right-from-square text-xs" />
                    </span>
                  </Link>
                  <Link
                    href="/gallery"
                    className="btn-pill btn-pill-black justify-center sm:justify-between"
                  >
                    View Our Projects
                    <span className="btn-icon-wrapper">
                      <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
                    </span>
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-gray-200/80 max-w-3xl">
                  <div className="flex items-center gap-2">
                    <i className="fas fa-cube text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Durable Materials</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-screwdriver-wrench text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Expert Installation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-vector-square text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Customized Boundaries</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-location-dot text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Tamil Nadu Wide Service</span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-[45%] min-h-[320px] sm:min-h-[400px] lg:min-h-full relative overflow-hidden flex items-center">
                <Image
                  src="/images/home/bn4.png"
                  alt="Residential & Plot Fencing Across Tamil Nadu"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent lg:hidden" />
              </div>
            </div>
          </div>

          {/* Slide 3: Banner 2 – Commercial & Industrial Fencing */}
          <div className="swiper-slide relative">
            <div className="relative w-full min-h-[600px] lg:min-h-[680px] flex flex-col lg:flex-row items-stretch">
              <div className="w-full lg:w-[55%] px-5 sm:px-8 md:px-12 lg:px-16 pt-10 sm:pt-12 pb-14 sm:pb-16 lg:pb-20 flex flex-col justify-center relative z-20 bg-[#f8f8f5]">
                <div className="mb-4">
                  <div className="inline-flex items-center gap-2 bg-brand-orange/10 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                    COMMERCIAL & INDUSTRIAL FENCING ACROSS TAMIL NADU
                  </div>
                </div>

                <div className="mb-6">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-dark tracking-tight leading-[1.08] uppercase">
                    HIGH-PERFORMANCE
                  </h2>
                  <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-orange tracking-tight leading-[1.08] uppercase mt-1">
                    PERIMETER SECURITY
                  </h3>
                  <p className="text-gray-600 font-normal text-xs sm:text-sm md:text-base mt-3 max-w-2xl leading-relaxed">
                    As experienced fencing contractors in Chennai and Tamil Nadu, Jayam Fencing specializes in Commercial & Industrial Fencing for factories, warehouses, commercial buildings, logistics hubs, and industrial sites. We provide strong, durable, and professionally installed perimeter solutions designed for reliable security and long-term performance across Tamil Nadu.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
                  <Link
                    href="/contact"
                    className="btn-pill btn-pill-orange justify-center sm:justify-between shadow-lg shadow-brand-orange/25"
                  >
                    Request Industrial Quote
                    <span className="btn-icon-wrapper">
                      <i className="fas fa-arrow-up-right-from-square text-xs" />
                    </span>
                  </Link>
                  <Link
                    href="/services"
                    className="btn-pill btn-pill-black justify-center sm:justify-between"
                  >
                    Explore Commercial Services
                    <span className="btn-icon-wrapper">
                      <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
                    </span>
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-gray-200/80 max-w-3xl">
                  <div className="flex items-center gap-2">
                    <i className="fas fa-building-shield text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Industrial Grade</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-lock text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Anti-Cut Wire Mesh</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-industry text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Warehouse & Factory</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-map text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">All Over Tamil Nadu</span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-[45%] min-h-[320px] sm:min-h-[400px] lg:min-h-full relative overflow-hidden flex items-center">
                <Image
                  src="/images/home/ss.png"
                  alt="Commercial & Industrial Fencing Across Tamil Nadu"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent lg:hidden" />
              </div>
            </div>
          </div>

          {/* Slide 4: Banner 3 – Agricultural Fencing */}
          <div className="swiper-slide relative">
            <div className="relative w-full min-h-[600px] lg:min-h-[680px] flex flex-col lg:flex-row items-stretch">
              <div className="w-full lg:w-[55%] px-5 sm:px-8 md:px-12 lg:px-16 pt-10 sm:pt-12 pb-14 sm:pb-16 lg:pb-20 flex flex-col justify-center relative z-20 bg-[#f8f8f5]">
                <div className="mb-4">
                  <div className="inline-flex items-center gap-2 bg-brand-orange/10 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                    AGRICULTURAL FENCING ACROSS TAMIL NADU
                  </div>
                </div>

                <div className="mb-6">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-dark tracking-tight leading-[1.08] uppercase">
                    STRONG FENCING FOR
                  </h2>
                  <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-orange tracking-tight leading-[1.08] uppercase mt-1">
                    FARMS & OPEN LAND
                  </h3>
                  <p className="text-gray-600 font-normal text-xs sm:text-sm md:text-base mt-3 max-w-2xl leading-relaxed">
                    Jayam Fencing offers reliable agricultural fencing solutions for farms, plantations, crop fields, and large land properties. As professional fencing contractors in Chennai and Tamil Nadu, we provide chain link, barbed wire, RCC posts, and complete fencing installation for secure land and crop protection.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
                  <Link
                    href="/contact"
                    className="btn-pill btn-pill-orange justify-center sm:justify-between shadow-lg shadow-brand-orange/25"
                  >
                    Request Farm Quote
                    <span className="btn-icon-wrapper">
                      <i className="fas fa-arrow-up-right-from-square text-xs" />
                    </span>
                  </Link>
                  <Link
                    href="/services"
                    className="btn-pill btn-pill-black justify-center sm:justify-between"
                  >
                    Explore Agriculture
                    <span className="btn-icon-wrapper">
                      <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
                    </span>
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-gray-200/80 max-w-3xl">
                  <div className="flex items-center gap-2">
                    <i className="fas fa-wheat-awn text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Crop Protection</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-cubes text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">RCC Cement Posts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-shield-cat text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Animal Deterrent</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-map-marked-alt text-brand-orange text-base shrink-0" />
                    <span className="text-xs font-bold text-brand-dark leading-tight">Farmland Solutions</span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-[45%] min-h-[320px] sm:min-h-[400px] lg:min-h-full relative overflow-hidden flex items-center">
                <Image
                  src="/images/home/ss2.png"
                  alt="Agricultural Fencing Solutions Across Tamil Nadu"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent lg:hidden" />
              </div>
            </div>
          </div>
        </div>

        {/* Right-Side Navigation Controls */}
        <div className="absolute right-4 sm:right-6 md:right-10 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-1.5">
          <button
            className="hero-prev-btn w-10 h-10 sm:w-12 sm:h-12 bg-[#212121]/90 hover:bg-brand-orange text-gray-300 hover:text-white backdrop-blur-md flex items-center justify-center transition-all duration-300 border border-white/10 group cursor-pointer focus:outline-none rounded-none shadow-2xl"
            aria-label="Previous Slide"
          >
            <i className="fas fa-chevron-left text-xs sm:text-sm group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <button
            className="hero-next-btn w-10 h-10 sm:w-12 sm:h-12 bg-[#212121]/90 hover:bg-brand-orange text-gray-300 hover:text-white backdrop-blur-md flex items-center justify-center transition-all duration-300 border border-white/10 group cursor-pointer focus:outline-none rounded-none shadow-2xl"
            aria-label="Next Slide"
          >
            <i className="fas fa-chevron-right text-xs sm:text-sm group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Fluid Wave Divider */}
      <div className="horizontal-wave-divider w-full leading-none pointer-events-none relative z-20 -mt-6 sm:-mt-8 lg:-mt-10">
        <svg className="w-full h-6 sm:h-8 lg:h-10 block text-brand-orange" viewBox="0 0 1440 120" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,120 L1440,120 L1440,70 C1050,110 650,60 0,95 Z" fill="#0F0F0F" opacity="0.15" />
          <path d="M0,120 L1440,120 L1440,78 C1050,115 650,68 0,100 Z" fill="currentColor" />
        </svg>
      </div>

      {/* Bottom Orange Info Bar */}
      <div className="bg-brand-orange text-white py-3.5 px-4 md:px-8 border-t border-brand-orange/30 shadow-lg relative z-30">
        <div className="max-w-7xl mx-auto flex flex-wrap xl:flex-nowrap justify-between items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-dark text-brand-orange flex items-center justify-center text-sm shrink-0 shadow-md">
              <i className="fas fa-phone-volume" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-white/80 block leading-tight">Call Us Today</span>
              <a href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`} className="text-xs sm:text-sm font-black text-white hover:underline">
                {siteConfig.phone}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-dark text-brand-orange flex items-center justify-center text-sm shrink-0 shadow-md">
              <i className="fas fa-envelope-open-text" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-white/80 block leading-tight">Send Us A Message</span>
              <a href={`mailto:${siteConfig.email}`} className="text-xs sm:text-sm font-black text-white hover:underline">
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-dark text-brand-orange flex items-center justify-center text-sm shrink-0 shadow-md">
              <i className="fas fa-map-location-dot" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-white/80 block leading-tight">Location</span>
              <span className="text-xs sm:text-sm font-black text-white">{siteConfig.address}</span>
            </div>
          </div>

          <div className="hidden 2xl:flex items-center gap-3 bg-brand-dark text-white px-4 py-2 rounded-xl border border-white/10 shadow-xl skew-x-[-8deg] transform">
            <div className="skew-x-[8deg] flex items-center gap-2">
              <i className="fas fa-shield-halved text-brand-orange text-base" />
              <span className="text-[11px] font-black uppercase tracking-wider leading-tight">
                Built Strong.<br /><span className="text-brand-orange">Built To Last.</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
