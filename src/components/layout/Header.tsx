"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "./Navbar";
import MobileMenu from "./MobileMenu";
import { siteConfig } from "@/config/siteConfig";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-brand-darker text-gray-400 text-sm py-2 px-4 md:px-12 border-b border-white/5 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-6 flex-wrap">
          <a
            href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
            className="hover:text-brand-orange transition-colors flex items-center gap-2"
          >
            <i className="fas fa-phone text-brand-orange text-xs" /> {siteConfig.phone}
          </a>
          <span className="hidden md:flex items-center gap-2">
            <i className="far fa-clock text-brand-orange text-xs" /> {siteConfig.workingHours}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a href={siteConfig.socials.facebook} className="hover:text-brand-orange transition-colors" aria-label="Facebook">
            <i className="fab fa-facebook-f text-xs" />
          </a>
          <a href={siteConfig.socials.instagram} className="hover:text-brand-orange transition-colors" aria-label="Instagram">
            <i className="fab fa-instagram text-xs" />
          </a>
          <a href={siteConfig.socials.linkedin} className="hover:text-brand-orange transition-colors" aria-label="LinkedIn">
            <i className="fab fa-linkedin-in text-xs" />
          </a>
          <a href={siteConfig.socials.twitter} className="hover:text-brand-orange transition-colors" aria-label="Twitter">
            <i className="fab fa-twitter text-xs" />
          </a>
        </div>
      </div>

      {/* Sticky Main Navigation Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "shadow-xl bg-brand-dark/95 backdrop-blur-md"
            : "bg-brand-dark text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-brand-orange flex items-center justify-center text-white transition-transform group-hover:scale-110">
              <i className="fas fa-shield-alt text-lg" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-white">Jfencing</span>
          </Link>

          {/* Desktop Navigation Links */}
          <Navbar />

          {/* Action Button */}
          <div className="hidden lg:flex">
            <Link href="/contact" className="btn-pill btn-pill-orange">
              Book Now
              <span className="btn-icon-wrapper">
                <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
              </span>
            </Link>
          </div>

          {/* Hamburger Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden text-white hover:text-brand-orange focus:outline-none transition-colors"
          >
            <i className="fas fa-bars text-2xl" />
          </button>
        </div>
      </header>

      {/* Side Mobile Navigation Panel */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
