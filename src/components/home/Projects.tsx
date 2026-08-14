"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Swiper from "swiper";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Projects() {
  const swiperRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      title: "Chain Link Boundary Fencing",
      category: "Residential & Plot",
      image: "/images/home/bn4.png",
      location: "Chennai",
    },
    {
      title: "Commercial Perimeter Barrier",
      category: "Industrial",
      image: "/images/home/ss.png",
      location: "Sriperumbudur",
    },
    {
      title: "Agricultural Farm Fencing & RCC Posts",
      category: "Agricultural",
      image: "/images/home/ss2.png",
      location: "Erode",
    },
    {
      title: "High Security Concertina Coil Setup",
      category: "Commercial & Factory",
      image: "/images/home/ss3.png",
      location: "Ambattur, Chennai",
    },
    {
      title: "PVC Chain Link Compound Fencing",
      category: "Villa & Layout",
      image: "/images/home/ss1.png",
      location: "OMR, Chennai",
    },
    {
      title: "Natural Rock Stone Boundary Installation",
      category: "Farmhouse & Estates",
      image: "/images/home/ab.png",
      location: "Coimbatore",
    },
  ];

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiper = new Swiper(swiperRef.current, {
      modules: [Autoplay, Navigation, Pagination],
      slidesPerView: "auto",
      centeredSlides: true,
      centeredSlidesBounds: false,
      observer: true,
      observeParents: true,
      spaceBetween: 16,
      loop: true,
      speed: 850,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      navigation: {
        nextEl: ".projects-next-btn",
        prevEl: ".projects-prev-btn",
      },
      pagination: {
        el: ".projects-pagination",
        clickable: true,
      },
      breakpoints: {
        640: { spaceBetween: 20 },
        768: { spaceBetween: 28 },
        1280: { spaceBetween: 36 },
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
    <section
      id="projects"
      className="py-16 sm:py-20 md:py-24 w-full bg-white text-brand-dark overflow-hidden relative"
    >
      {/* Header & Controls Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 mb-8 sm:mb-10 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-[#FEECEC] text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4 border border-brand-orange/20">
            <i className="fas fa-hammer text-brand-orange" />
            Our Works
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-dark leading-tight mb-3">
            Fencing Work – <span className="text-brand-orange">Trusted Fencing Contractors Delivering Quality Projects Across Tamil Nadu</span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Discover our completed fencing projects for residential, commercial, industrial, and agricultural properties, built with premium materials and expert installation across Chennai and Tamil Nadu.
          </p>
        </div>

        {/* Navigation Controls (Top Right) */}
        <div className="flex items-center gap-3 self-start md:self-end shrink-0">
          <button
            className="projects-prev-btn w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white hover:bg-brand-orange text-brand-dark hover:text-white flex items-center justify-center transition-all duration-300 shadow-md group focus:outline-none cursor-pointer border border-gray-200"
            aria-label="Previous Slide"
          >
            <i className="fas fa-chevron-left text-sm group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <button
            className="projects-next-btn w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white hover:bg-brand-orange text-brand-dark hover:text-white flex items-center justify-center transition-all duration-300 shadow-md group focus:outline-none cursor-pointer border border-gray-200"
            aria-label="Next Slide"
          >
            <i className="fas fa-chevron-right text-sm group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Full-Width Centered Swiper Carousel */}
      <div ref={swiperRef} className="swiper projectsSwiper w-full">
        <div className="swiper-wrapper py-2 sm:py-4 items-center">
          {projects.map((project, index) => (
            <div key={index} className="swiper-slide project-centered-slide">
              <Link href="/gallery" className="block">
                <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl h-[280px] xs:h-[340px] sm:h-[420px] md:h-[480px] lg:h-[520px] w-full bg-brand-dark flex flex-col justify-between border border-gray-200/80 cursor-pointer">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="relative z-10 p-4 sm:p-6 flex justify-between items-center">
                    <span className="bg-brand-orange text-white text-xs font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-lg">
                      {project.category}
                    </span>
                    <span className="bg-brand-dark/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20">
                      <i className="fas fa-location-dot text-brand-orange mr-1" />
                      {project.location}
                    </span>
                  </div>

                  {/* Bottom Title */}
                  <div className="relative z-10 p-5 sm:p-7">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-extrabold text-white group-hover:text-brand-orange transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Swiper Pagination Bullets */}
        <div className="projects-pagination flex justify-center items-center gap-2 mt-6 sm:mt-8" />
      </div>
    </section>
  );
}
