"use client";

import { useState } from "react";
import Image from "next/image";

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-[#0d0d0d] text-white relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 space-y-8 sm:space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 bg-brand-orange/15 text-brand-orange text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/30">
            <i className="fab fa-youtube text-brand-orange" />
            Watch Our Workmanship
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Field Workmanship & <span className="text-brand-orange">Project Showcase</span>
          </h2>

          <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            With years of experience, skilled workmanship, and modern installation methods, JFencing delivers reliable fencing work using quality materials across Chennai and Tamil Nadu.
          </p>
        </div>

        {/* Video Card Container */}
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-black group">
            {isPlaying ? (
              <div className="relative w-full aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed?listType=user_uploads&list=JAYAMFENCING&autoplay=1"
                  title="Jayam Fencing YouTube Channel"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="relative w-full aspect-video min-h-[220px] sm:min-h-[380px] lg:min-h-[460px] flex items-center justify-center p-4 sm:p-8 lg:p-10">
                {/* Background Image with Hover Scale */}
                <Image
                  src="/images/home/ss3.png"
                  alt="Jayam Fencing Field Project Workmanship"
                  fill
                  className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />

                {/* Overlay Content */}
                <div className="relative z-10 text-center space-y-3 sm:space-y-5 max-w-2xl mx-auto">
                  
                  {/* Glowing Play Button */}
                  <div className="relative inline-block">
                    <span className="absolute -inset-2 rounded-full bg-brand-orange/40 animate-ping pointer-events-none" />
                    <button
                      onClick={() => setIsPlaying(true)}
                      className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-2xl shadow-brand-orange/60 hover:scale-110 transition-transform duration-300 group/btn cursor-pointer relative z-10 mx-auto"
                      aria-label="Play Jayam Fencing Video"
                    >
                      <i className="fas fa-play text-lg sm:text-2xl ml-1 group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>

                  <div className="space-y-1 sm:space-y-2">
                    <span className="inline-flex items-center gap-1.5 bg-red-600/90 text-white text-[10px] sm:text-xs font-black uppercase px-2.5 py-0.5 sm:py-1 rounded-full border border-white/20 shadow-md">
                      <i className="fab fa-youtube text-xs" /> Official Channel @JAYAMFENCING
                    </span>
                    <h3 className="hidden sm:block text-base sm:text-2xl md:text-3xl font-extrabold text-white leading-snug">
                      Real Site Installations Across Tamil Nadu
                    </h3>
                  </div>

                
                </div>
              </div>
            )}
          </div>

          {/* Clean 3-Column Highlights Grid Below Video */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 backdrop-blur-md hover:bg-white/10 transition-colors">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-orange/20 text-brand-orange flex items-center justify-center text-sm sm:text-base shrink-0 border border-brand-orange/30">
                <i className="fas fa-shield-check" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black text-white">High Quality Fencing</h4>
                <p className="text-[10px] sm:text-[11px] text-gray-400">Tested Materials & Posts</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 backdrop-blur-md hover:bg-white/10 transition-colors">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-orange/20 text-brand-orange flex items-center justify-center text-sm sm:text-base shrink-0 border border-brand-orange/30">
                <i className="fas fa-map-location-dot" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black text-white">All Over Tamil Nadu</h4>
                <p className="text-[10px] sm:text-[11px] text-gray-400">Chennai & District Coverage</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 backdrop-blur-md hover:bg-white/10 transition-colors">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-orange/20 text-brand-orange flex items-center justify-center text-sm sm:text-base shrink-0 border border-brand-orange/30">
                <i className="fas fa-screwdriver-wrench" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black text-white">Custom Fabrication</h4>
                <p className="text-[10px] sm:text-[11px] text-gray-400">Tailored Height & Spacing</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
