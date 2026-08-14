"use client";

import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function Testimonials() {
  const swiperRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      name: "S. K. Ramanathan",
      role: "Industrial Logistics Manager",
      location: "Chennai",
      content: "Jfencing installed over 1,200 linear feet of heavy anti-cut wire mesh and razor coils around our Sriperumbudur warehouse. Outstanding speed, precision concrete alignment, and top-tier professionalism.",
      rating: 5,
    },
    {
      name: "P. Shanmugam",
      role: "Poultry Farm Owner",
      location: "Namakkal",
      content: "Protecting our poultry sheds from wild animals was our biggest challenge until Jfencing installed pre-stressed RCC posts with high-tensile chain link fencing. Exceptional durability!",
      rating: 5,
    },
    {
      name: "K. Venkatesh",
      role: "Agricultural Estate Developer",
      location: "Erode",
      content: "We hired Jfencing for our 20-acre farmland layout in Gobichettipalayam. Their heavy barbed wire and RCC post setup completely stopped wild boar intrusion.",
      rating: 5,
    },
  ];

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiper = new Swiper(swiperRef.current, {
      modules: [Autoplay, Pagination],
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      speed: 800,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".testimonial-pagination",
        clickable: true,
      },
      breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 28 },
        1024: { slidesPerView: 3, spaceBetween: 32 },
      },
    });

    return () => {
      swiper.destroy();
    };
  }, []);

  return (
    <section className="py-24 bg-brand-dark text-white px-4 md:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4 border border-brand-orange/20">
            Client Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            Trusted by Property Owners Across <span className="text-brand-orange">South India</span>
          </h2>
        </div>

        <div ref={swiperRef} className="swiper testimonialSwiper pb-12">
          <div className="swiper-wrapper">
            {testimonials.map((t, index) => (
              <div key={index} className="swiper-slide h-auto flex">
                <div className="bg-white text-brand-dark p-8 rounded-3xl border border-gray-200 shadow-xl w-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-amber-400 mb-4">
                      {[...Array(t.rating)].map((_, i) => (
                        <i key={i} className="fas fa-star text-sm" />
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium italic">
                      &quot;{t.content}&quot;
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <h4 className="font-extrabold text-brand-dark text-base">{t.name}</h4>
                      <span className="text-xs text-brand-orange font-semibold block">{t.role}</span>
                    </div>
                    <span className="text-xs bg-brand-light px-2.5 py-1 rounded-full font-bold text-gray-500">
                      {t.location}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="testimonial-pagination flex justify-center mt-8" />
        </div>
      </div>
    </section>
  );
}
