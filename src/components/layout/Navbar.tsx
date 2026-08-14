"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [isServicesHovered, setIsServicesHovered] = useState(false);

  const serviceSubItems = [
    { name: "Chain Link Fencing", href: "/services/chain-link-fencing", icon: "fa-border-all" },
    { name: "Barbed Wire Fencing", href: "/services/barbed-wire-fencing", icon: "fa-shield-halved" },
    { name: "Concertina Coil Fencing", href: "/services/concertina-coil-fencing", icon: "fa-circle-nodes" },
    // { name: "Fencing Contractor", href: "/services/fencing-contractor", icon: "fa-user-gear" },
    { name: "PVC Chain Link Fencing", href: "/services/pvc-chain-link-fencing", icon: "fa-layer-group" },
    { name: "RCC Cement Post", href: "/services/rcc-cement-post", icon: "fa-cubes" },
    { name: "Rock Stone Fencing", href: "/services/rock-stone-fencing", icon: "fa-mountain-city" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav className="hidden lg:flex items-center gap-8 font-medium">
      {/* Home */}
      <Link
        href="/"
        className={`transition-colors hover:text-brand-orange ${
          isActive("/") ? "text-brand-orange font-bold nav-link-active" : "text-white"
        }`}
      >
        Home
      </Link>

      {/* About Us */}
      <Link
        href="/about"
        className={`transition-colors hover:text-brand-orange ${
          isActive("/about") ? "text-brand-orange font-bold nav-link-active" : "text-white"
        }`}
      >
        About Us
      </Link>

      {/* Services Dropdown */}
      <div
        className="relative group py-2"
        onMouseEnter={() => setIsServicesHovered(true)}
        onMouseLeave={() => setIsServicesHovered(false)}
      >
        <Link
          href="/services"
          className={`flex items-center gap-1.5 transition-colors hover:text-brand-orange ${
            isActive("/services") ? "text-brand-orange font-bold nav-link-active" : "text-white"
          }`}
        >
          <span>Services</span>
          <i
            className={`fas fa-chevron-down text-[11px] transition-transform duration-200 ${
              isServicesHovered ? "rotate-180 text-brand-orange" : "text-gray-400"
            }`}
          />
        </Link>

        {/* Crisp User-Friendly White Dropdown Menu */}
        <div
          className={`absolute top-full left-0 w-80 bg-white border border-gray-200/90 rounded-2xl p-3.5 shadow-2xl ring-1 ring-black/5 transition-all duration-300 transform ${
            isServicesHovered
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible translate-y-2 pointer-events-none"
          }`}
        >
          {/* Header */}
          <div className="text-[10px] font-black uppercase tracking-widest text-brand-orange px-3 py-1.5 mb-1.5 border-b border-gray-100 flex items-center justify-between">
            <span>FENCING SERVICES</span>
            <span className="w-2 h-2 rounded-full bg-brand-orange" />
          </div>

          {/* 7 Services Links */}
          <div className="space-y-1">
            {serviceSubItems.map((sub) => {
              const isSubActive = pathname === sub.href;
              return (
                <Link
                  key={sub.href}
                  href={sub.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isSubActive
                      ? "bg-brand-orange text-white shadow-md shadow-brand-orange/20"
                      : "text-brand-dark hover:bg-[#fde8e8]/70 hover:text-brand-orange"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs shrink-0 transition-colors ${
                      isSubActive ? "bg-white/20 text-white" : "bg-[#fde8e8] text-brand-orange"
                    }`}
                  >
                    <i className={`fas ${sub.icon}`} />
                  </span>
                  <span>{sub.name}</span>
                </Link>
              );
            })}
          </div>

          {/* View All Services Footer CTA */}
          <div className="mt-2.5 pt-2.5 border-t border-gray-100">
            <Link
              href="/services"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-brand-orange text-white hover:bg-black transition-all text-xs font-black shadow-sm group/btn"
            >
              <span>Explore All 7 Services</span>
              <i className="fas fa-arrow-right text-[10px] group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <Link
        href="/faq"
        className={`transition-colors hover:text-brand-orange ${
          isActive("/faq") ? "text-brand-orange font-bold nav-link-active" : "text-white"
        }`}
      >
        FAQ
      </Link>

      {/* Gallery */}
      <Link
        href="/gallery"
        className={`transition-colors hover:text-brand-orange ${
          isActive("/gallery") ? "text-brand-orange font-bold nav-link-active" : "text-white"
        }`}
      >
        Gallery
      </Link>

      {/* Blog */}
      <Link
        href="/blog"
        className={`transition-colors hover:text-brand-orange ${
          isActive("/blog") ? "text-brand-orange font-bold nav-link-active" : "text-white"
        }`}
      >
        Blog
      </Link>

      {/* Contact */}
      <Link
        href="/contact"
        className={`transition-colors hover:text-brand-orange ${
          isActive("/contact") ? "text-brand-orange font-bold nav-link-active" : "text-white"
        }`}
      >
        Contact
      </Link>
    </nav>
  );
}
