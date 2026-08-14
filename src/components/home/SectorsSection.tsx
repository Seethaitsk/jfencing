"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Swiper from "swiper";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function SectorsSection() {
  const swiperRef = useRef<HTMLDivElement>(null);

  const sectors = [
    {
      id: "residential",
      number: "01",
      name: "Residential",
      icon: "fa-house-chimney",
      image: "/images/home/bn4.png",
      title: "Looking for a reliable fencing contractor in Chennai for your home?",
      description:
        "JFencing provides durable fencing solutions for houses, villas, residential layouts, and private properties. Our fencing helps secure your property boundary while maintaining a clean and attractive appearance.",
      tag: "Houses • Villas • Private Layouts",
    },
    {
      id: "agriculture",
      number: "02",
      name: "Agriculture",
      icon: "fa-wheat-awn",
      image: "/images/home/ss2.png",
      title: "Need reliable fencing for your farm or agricultural land?",
      description:
        "JFencing provides practical and durable agricultural fencing for farms, plantations, livestock areas, and open lands. Our fencing contractor services in Chennai are suitable for large boundaries and different agricultural site conditions.",
      tag: "Farms • Plantations • Livestock",
    },
    {
      id: "industrial",
      number: "03",
      name: "Industrial",
      icon: "fa-industry",
      image: "/images/home/ss.png",
      title: "Protecting a factory, warehouse, or industrial facility?",
      description:
        "JFencing provides strong industrial fencing solutions designed for better perimeter security and controlled access. As an experienced fencing contractor in Chennai, we use suitable fencing materials and professional installation methods for industrial properties.",
      tag: "Factories • Warehouses • Logistics",
    },
    {
      id: "educational",
      number: "04",
      name: "Educational Institutions",
      icon: "fa-graduation-cap",
      image: "/images/home/ss1.png",
      title: "Need to secure your school, college, or educational campus?",
      description:
        "JFencing provides professionally installed fencing solutions that help protect students, staff, buildings, and campus boundaries. Our fencing contractor services in Chennai can be customized according to the security and layout requirements of educational institutions.",
      tag: "Schools • Colleges • Campuses",
    },
    {
      id: "realestate",
      number: "05",
      name: "Real Estate",
      icon: "fa-city",
      image: "/images/home/bn1.jpg",
      title: "Developing a residential layout, villa project, or property development?",
      description:
        "JFencing provides boundary fencing solutions that help clearly define property limits and improve site security. As a fencing contractor in Chennai, we provide practical fencing options for real estate projects, construction sites, layouts, and newly developed properties.",
      tag: "Layouts • Sites • Villa Developments",
    },
    {
      id: "godown",
      number: "06",
      name: "Godown",
      icon: "fa-warehouse",
      image: "/images/home/ss3.png",
      title: "Need to secure your godown, warehouse, or storage area?",
      description:
        "JFencing provides durable fencing solutions for godowns, storage facilities, yards, and logistics properties. Our fencing contractor services in Chennai help define property boundaries, improve perimeter security, and reduce unauthorized access.",
      tag: "Storage Yards • Depots • Godowns",
    },
  ];

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiper = new Swiper(swiperRef.current, {
      modules: [Autoplay, Navigation, Pagination],
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      speed: 800,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      navigation: {
        nextEl: ".sectors-next-btn",
        prevEl: ".sectors-prev-btn",
      },
      pagination: {
        el: ".sectors-pagination",
        clickable: true,
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 24,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },
    });

    const timer = setTimeout(() => {
      swiper.update();
    }, 150);

    return () => {
      clearTimeout(timer);
      swiper.destroy();
    };
  }, []);

  return (
    <section id="sectors" className="py-20 lg:py-28 bg-[#fdfdfb] text-brand-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        
        {/* Section Header & Slider Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4 border border-brand-orange/20">
              <i className="fas fa-layer-group text-brand-orange" />
              Sectors We Work In
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-dark leading-tight mb-4">
              Fencing Solutions for Residential, <span className="text-brand-orange">Commercial & Industrial Properties</span>
            </h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              As a trusted fencing contractor in Chennai, Jayam Fencing provides professional fencing solutions for different sectors, including residential properties, agricultural lands, industrial facilities, educational institutions, real estate projects, and godowns.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3 self-start md:self-end shrink-0">
            <button
              className="sectors-prev-btn w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white hover:bg-brand-orange text-brand-dark hover:text-white flex items-center justify-center transition-all duration-300 shadow-md group focus:outline-none cursor-pointer border border-gray-200"
              aria-label="Previous Sector"
            >
              <i className="fas fa-chevron-left text-sm group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button
              className="sectors-next-btn w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white hover:bg-brand-orange text-brand-dark hover:text-white flex items-center justify-center transition-all duration-300 shadow-md group focus:outline-none cursor-pointer border border-gray-200"
              aria-label="Next Sector"
            >
              <i className="fas fa-chevron-right text-sm group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Sectors Swiper Carousel */}
        <div ref={swiperRef} className="swiper sectorsSwiper w-full !py-4">
          <div className="swiper-wrapper items-stretch">
            {sectors.map((sec) => (
              <div key={sec.id} className="swiper-slide !h-auto">
                <div className="bg-white rounded-3xl overflow-hidden border border-gray-200/90 shadow-md hover:shadow-2xl hover:border-brand-orange/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full relative group">
                  <div>
                    {/* Sector Image Banner */}
                    <div className="relative h-52 w-full overflow-hidden bg-brand-dark">
                      <Image
                        src={sec.image}
                        alt={sec.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/30 to-transparent" />
                      
                      {/* Floating Number Badge */}
                      <div className="absolute top-4 left-4 bg-brand-orange text-white text-[11px] font-black px-3.5 py-1 rounded-full shadow-lg border border-white/20 tracking-wider">
                        Sector {sec.number}
                      </div>
                      
                      {/* Tag on bottom left */}
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white text-[11px] font-extrabold">
                        <span className="bg-brand-dark/85 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 shadow-md text-gray-200">
                          {sec.tag}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-7 space-y-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-orange/15 to-brand-orange/5 text-brand-orange flex items-center justify-center text-xl shrink-0 group-hover:from-brand-orange group-hover:to-red-600 group-hover:text-white transition-all duration-300 shadow-sm border border-brand-orange/20">
                          <i className={`fas ${sec.icon}`} />
                        </div>
                        <h3 className="text-xl font-black text-brand-dark tracking-tight group-hover:text-brand-orange transition-colors">
                          {sec.name}
                        </h3>
                      </div>

                      <h4 className="text-xs sm:text-sm font-extrabold text-gray-800 leading-snug">
                        {sec.title}
                      </h4>

                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-normal">
                        {sec.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Button */}
                  <div className="p-6 pt-0">
                    <Link
                      href="/contact"
                      className="w-full inline-flex items-center justify-between bg-[#f8f8f5] hover:bg-brand-orange hover:text-white text-brand-dark font-black text-xs px-5 py-3.5 rounded-2xl transition-all duration-300 border border-gray-200 group/btn shadow-sm"
                    >
                      <span>Get {sec.name} Quote</span>
                      <div className="w-6 h-6 rounded-full bg-white text-brand-orange group-hover/btn:bg-white group-hover/btn:text-brand-orange flex items-center justify-center transition-all shadow-xs">
                        <i className="fas fa-arrow-right text-[10px] group-hover/btn:translate-x-0.5 transition-transform" />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Swiper Pagination */}
          <div className="sectors-pagination flex justify-center items-center gap-2 mt-8" />
        </div>

        {/* Bottom CTA Box */}
        <div className="bg-gradient-to-br from-brand-dark via-[#1d2229] to-brand-dark text-white rounded-3xl p-8 sm:p-12 border border-white/15 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -right-6 -bottom-6 opacity-10 pointer-events-none">
            <i className="fas fa-shield-halved text-9xl text-white" />
          </div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider border border-brand-orange/30">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                Free On-Site Inspection & Quote
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight">
                Need the Right Fencing for Your Site Boundary?
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Connect with Jayam Fencing experts today for a free on-site survey and transparent cost estimate tailored to your exact property dimensions.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="btn-pill btn-pill-orange shadow-lg shadow-brand-orange/30 justify-center text-sm"
              >
                Request Free Site Visit
                <span className="btn-icon-wrapper">
                  <i className="fas fa-arrow-up-right-from-square text-xs" />
                </span>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
